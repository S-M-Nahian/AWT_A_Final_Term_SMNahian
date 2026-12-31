"use client";

import axios from "axios";
import { useEffect, useState } from "react";
import ProductCard from "../custom_components/ProductCard";
import ToggleActive from "../custom_components/ToggleActive";
import type { Product } from "../types/product";
import Link from "next/link";

export default function ProductsPage()
{
    const [products, setProducts] = useState<Product[]>([]);
    const [allProducts, setAllProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [keyword, setKeyword] = useState("");
    const [query, setQuery] = useState({ keyword: "" });
    const [deleteError, setDeleteError] = useState("");
    const [deletingId, setDeletingId] = useState<number | null>(null);

    const categories = Array.from(
        new Set(allProducts.map((product) => product.category))
    );

    useEffect(() => {
        const controller = new AbortController();
        const { signal } = controller;
        const hasKeyword = query.keyword !== "";

        async function getProducts()
        {
            try
            {
                const url = "http://localhost:4000/products";

                const response = await axios.get<Product[]>(
                    hasKeyword ? `${url}/search` : url,
                    {
                        signal,
                        params: hasKeyword ? query : undefined
                    }
                );

                if (signal.aborted) return;

                setProducts(response.data);

                if (!hasKeyword)
                {
                    setAllProducts(response.data);
                }
            }
            catch
            {
                if (signal.aborted) return;
                setError("Failed to load products");
            }
            finally
            {
                if (!signal.aborted)
                {
                    setLoading(false);
                }
            }
        }

        getProducts();

        return () => controller.abort();
    }, [query]);

    function searchProducts()
    {
        setLoading(true);
        setError("");
        setDeleteError("");
        // A new query lets the same search run again after a failed request.
        setQuery({ keyword: keyword.trim() });
    }

    function updateProduct(updatedProduct: Product)
    {
        setProducts((previousProducts) =>
            previousProducts.map((product) =>
                product.id === updatedProduct.id
                    ? updatedProduct
                    : product
            )
        );
    }

    async function deleteProduct(id: number)
    {
        const confirmation = window.confirm(
            "Are you sure you want to delete this product?"
        );

        if (!confirmation)
        {
            return;
        }

        try
        {
            setDeleteError("");
            setDeletingId(id);

            await axios.delete(
                `http://localhost:4000/products/${id}`
            );

            setProducts((previousProducts) =>
                previousProducts.filter((product) => product.id !== id)
            );

            setAllProducts((previousProducts) =>
                previousProducts.filter((product) => product.id !== id)
            );
        }
        catch (error)
        {
            if (axios.isAxiosError(error))
            {
                setDeleteError(
                    error.response?.data?.message ||
                    "Failed to delete product"
                );
            }
            else
            {
                setDeleteError("Something went wrong");
            }
        }
        finally
        {
            setDeletingId(null);
        }
    }

    return (
        <div>
            <h1>All Products</h1>

            <Link href="/products/new" className="text-blue-600 underline">
                Add Product
            </Link>

            <br /><br />

            <input
                type="text"
                placeholder="Search Product"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                className="border p-2"
            />

            <button
                onClick={searchProducts}
                disabled={loading || deletingId !== null}
                className="border p-2"
            >
                Search
            </button>

            <br /><br />

            <h2>Categories</h2>

            <div className="flex gap-5">
                {categories.map((category) => (
                    <Link
                        key={category}
                        href={`/products/category/${encodeURIComponent(category)}`}
                        className="text-blue-600 underline"
                    >
                        {category}
                    </Link>
                ))}
            </div>

            <br />

            {loading && <h2>Loading...</h2>}

            {error && <h2>{error}</h2>}

            {deleteError && <p className="text-red-500">{deleteError}</p>}

            {!loading && !error && products.length === 0 &&
                <h2>No products yet</h2>
            }

            {!loading && !error &&
                <div className="grid grid-cols-3 gap-4">

                    {products.map((product) => (
                        <div key={product.id}>

                            <ProductCard product={product} />

                            <ToggleActive
                                product={product}
                                onUpdated={updateProduct}
                            />

                            <br />

                            <button
                                type="button"
                                onClick={() => deleteProduct(product.id)}
                                disabled={deletingId !== null}
                                className="border p-2 text-red-600"
                            >
                                {deletingId === product.id
                                    ? "Deleting..."
                                    : "Delete"}
                            </button>

                        </div>
                    ))}

                </div>
            }
        </div>
    );
}