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
    const [deleteError, setDeleteError] = useState("");
    const [deletingId, setDeletingId] = useState<number | null>(null);

    const categories = Array.from(
        new Set(allProducts.map((product) => product.category))
    );

    async function getProducts(search: string = "")
    {
        try
        {
            const url = "http://localhost:4000/products";

            if (search === "")
            {
                const response = await axios.get<Product[]>(url);

                setProducts(response.data);
                setAllProducts(response.data);
            }
            else
            {
                const response = await axios.get<Product[]>(
                    `${url}/search`,
                    {
                        params: { keyword: search }
                    }
                );

                setProducts(response.data);
            }
        }
        catch
        {
            setError("Failed to load products");
        }
        finally
        {
            setLoading(false);
        }
    }

    useEffect(() => {
        getProducts();
    }, []);

    function searchProducts()
    {
        setLoading(true);
        setError("");
        setDeleteError("");
        getProducts(keyword.trim());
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