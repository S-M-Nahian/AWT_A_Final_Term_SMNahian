"use client";

import axios from "axios";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import ProductCard from "../../../custom_components/ProductCard";
import ProductSkeleton from "../../../custom_components/ProductSkeleton";
import type { Product } from "../../../types/product";

export default function CategoryPage()
{
    return (
        <Suspense fallback={<ProductSkeleton />}>
            <CategoryProducts />
        </Suspense>
    );
}

function CategoryProducts()
{
    const { category } = useParams<{ category: string }>();

    const categoryName = decodeURIComponent(category);

    const [products, setProducts] = useState<Product[] | null>(null);
    const [error, setError] = useState("");

    useEffect(() => {
        const controller = new AbortController();

        async function getProducts()
        {
            try
            {
                const url = "http://localhost:4000/products/category";

                const response = await axios.get<Product[]>(
                    `${url}/${encodeURIComponent(categoryName)}`,
                    {
                        signal: controller.signal
                    }
                );

                setProducts(response.data);
            }
            catch (error)
            {
                if (controller.signal.aborted) return;

                const message = axios.isAxiosError(error)
                    ? error.response?.data?.message
                    : null;

                setError(
                    Array.isArray(message)
                        ? message.join(", ")
                        : message || "Failed to load products"
                );
            }
        }

        getProducts();

        return () => controller.abort();

    }, [categoryName]);

    return (
        <div className="space-y-6 dark:text-white">

            <Link
                href="/products"
                className="text-brand hover:underline dark:text-blue-300"
            >
                ← Back to Products
            </Link>

            <h1 className="text-2xl font-bold text-brand-dark sm:text-3xl dark:text-white">
                Category: {categoryName}
            </h1>

            {error && (
                <p
                    role="alert"
                    className="rounded-lg bg-red-100 p-4 text-red-800 dark:bg-red-950 dark:text-red-200"
                >
                    {error}
                </p>
            )}

            {!error && products === null && (
                <ProductSkeleton />
            )}

            {products?.length === 0 && (
                <p className="py-8 text-center">
                    No products in this category
                </p>
            )}

            {products && products.length > 0 && (

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">

                    {products.map((product) => (

                        <ProductCard
                            key={product.id}
                            product={product}
                        />

                    ))}

                </div>
            )}

        </div>
    );
}
