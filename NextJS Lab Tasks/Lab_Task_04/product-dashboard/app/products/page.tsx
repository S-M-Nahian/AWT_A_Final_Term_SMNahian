"use client";

import axios from "axios";
import { useEffect, useState, type SyntheticEvent } from "react";
import ProductCard from "../custom_components/ProductCard";
import ToggleActive from "../custom_components/ToggleActive";
import Button from "../custom_components/Button";
import ProductSkeleton from "../custom_components/ProductSkeleton";
import { Product } from "../types/product";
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
        new Set(
            allProducts.map((product) => product.category)
        )
    );

    const errorStyle = `
        bg-red-100 text-red-700 border border-red-400
        rounded-lg p-4
        dark:bg-red-950 dark:text-red-200
    `;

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
            catch (error)
            {
                if (signal.aborted) return;

                if (axios.isAxiosError(error))
                {
                    const message = error.response?.data?.message;

                    if (Array.isArray(message))
                    {
                        setError(message.join(", "));
                    }
                    else
                    {
                        setError(message || "Failed to load products");
                    }
                }
                else
                {
                    setError("Something went wrong");
                }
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

    function searchProducts(e: SyntheticEvent<HTMLFormElement>)
    {
        e.preventDefault();

        setLoading(true);
        setError("");
        setDeleteError("");

        // A new query lets the same search run again after a failed request.
        setQuery({ keyword: keyword.trim() });
    }

    function updateProduct(updatedProduct: Product)
    {
        setProducts((previous) =>
            previous.map((product) =>
                product.id === updatedProduct.id
                    ? updatedProduct
                    : product
            )
        );

        setAllProducts((previous) =>
            previous.map((product) =>
                product.id === updatedProduct.id
                    ? updatedProduct
                    : product
            )
        );
    }

    async function deleteProduct(id: number)
    {
        const confirmed = window.confirm(
            "Are you sure you want to delete this product?"
        );

        if (!confirmed)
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

            setProducts((previous) =>
                previous.filter((product) => product.id !== id)
            );

            setAllProducts((previous) =>
                previous.filter((product) => product.id !== id)
            );
        }
        catch (error)
        {
            if (axios.isAxiosError(error))
            {
                const message = error.response?.data?.message;

                if (Array.isArray(message))
                {
                    setDeleteError(message.join(", "));
                }
                else
                {
                    setDeleteError(message || "Failed to delete product");
                }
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
        <div className="space-y-6 dark:text-white">

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">

                <h1 className="text-3xl font-bold text-brand-dark dark:text-white">
                    All Products
                </h1>

                <Link
                    href="/products/new"
                    className="bg-brand text-white px-5 py-2 rounded-lg text-center font-medium hover:bg-brand-dark hover:text-white transition-colors"
                >
                    + Add Product
                </Link>

            </div>

            <form
                onSubmit={searchProducts}
                className="flex flex-col sm:flex-row gap-3"
            >
                <div className="flex-1">

                    <label htmlFor="search" className="sr-only">
                        Search Product
                    </label>

                    <input
                        id="search"
                        type="search"
                        placeholder="Search Product"
                        value={keyword}
                        onChange={(e) => setKeyword(e.target.value)}
                        className="w-full border border-gray-400 rounded-lg p-3 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-brand"
                    />

                </div>

                <Button
                    variant="primary"
                    type="submit"
                    disabled={loading || deletingId !== null}
                >
                    {loading ? "Searching..." : "Search"}
                </Button>

            </form>

            <div>

                <h2 className="text-xl font-semibold mb-3">
                    Categories
                </h2>

                <div className="flex flex-wrap gap-3">

                    {categories.map((category) => (

                        <Link
                            key={category}
                            href={`/products/category/${encodeURIComponent(category)}`}
                            className="bg-blue-100 text-brand-dark px-4 py-2 rounded-full font-medium hover:bg-brand hover:text-white transition-colors dark:bg-slate-700 dark:text-white dark:hover:bg-brand"
                        >
                            {category}
                        </Link>

                    ))}

                </div>

            </div>

            {loading && <ProductSkeleton />}

            {error && (
                <div role="alert" className={errorStyle}>
                    {error}
                </div>
            )}

            {deleteError && (
                <div role="alert" className={errorStyle}>
                    {deleteError}
                </div>
            )}

            {!loading && !error && products.length === 0 && (
                <div className="text-center py-10 text-gray-500 dark:text-gray-300">
                    <h2 className="text-xl font-medium">
                        No products found
                    </h2>
                </div>
            )}

            {!loading && !error && (

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                    {products.map((product) => (

                        <div
                            key={product.id}
                            className="flex flex-col gap-3 min-w-0"
                        >

                            <ProductCard product={product} />

                            <div className="flex flex-wrap items-start gap-3 mt-auto">

                                <ToggleActive
                                    product={product}
                                    onUpdated={updateProduct}
                                />

                                <Button
                                    variant="danger"
                                    onClick={() => deleteProduct(product.id)}
                                    disabled={deletingId !== null}
                                >
                                    {deletingId === product.id
                                        ? "Deleting..."
                                        : "Delete"
                                    }
                                </Button>

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </div>
    );
}
