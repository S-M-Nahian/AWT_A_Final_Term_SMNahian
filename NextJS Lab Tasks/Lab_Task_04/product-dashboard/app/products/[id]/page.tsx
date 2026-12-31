"use client";

import axios from "axios";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import PriceStockForm from "../../custom_components/PriceStockForm";
import ToggleActive from "../../custom_components/ToggleActive";
import ProductSkeleton from "../../custom_components/ProductSkeleton";
import type { Product } from "../../types/product";

export default function ProductDetailsPage()
{
    return (
        <Suspense fallback={<ProductSkeleton count={1} />}>
            <ProductDetails />
        </Suspense>
    );
}

function ProductDetails()
{
    const { id } = useParams<{ id: string }>();

    const [product, setProduct] = useState<Product | null>(null);
    const [error, setError] = useState("");

    useEffect(() => {
        const controller = new AbortController();

        async function getProduct()
        {
            try
            {
                const response = await axios.get<Product>(
                    `http://localhost:4000/products/${id}`,
                    { signal: controller.signal }
                );

                setProduct(response.data);
            }
            catch (error)
            {
                if (controller.signal.aborted) return;

                if (axios.isAxiosError(error))
                {
                    const message = error.response?.data?.message;

                    const fallback = error.response?.status === 404
                        ? "Product not found"
                        : "Failed to load product";

                    setError(
                        Array.isArray(message)
                            ? message.join(", ")
                            : message || fallback
                    );
                }
                else
                {
                    setError("Something went wrong");
                }
            }
        }

        getProduct();

        return () => controller.abort();

    }, [id]);

    const backLink = (
        <Link
            href="/products"
            className="text-brand hover:underline dark:text-blue-300"
        >
            ← Back to Products
        </Link>
    );

    if (error)
    {
        return (
            <div className="space-y-4">

                {backLink}

                <p
                    role="alert"
                    className="rounded-lg bg-red-100 p-4 text-red-800 dark:bg-red-950 dark:text-red-200"
                >
                    {error}
                </p>

            </div>
        );
    }

    if (!product)
    {
        return <ProductSkeleton count={1} />;
    }

    return (
        <div className="mx-auto max-w-2xl space-y-6 dark:text-white">

            {backLink}

            <article className="space-y-4 rounded-xl bg-white p-5 shadow-md dark:bg-slate-800">

                <div className={
                    product.isActive
                        ? "space-y-3"
                        : "space-y-3 opacity-70"
                }>

                    <div className="flex flex-wrap items-center gap-3">

                        <h1 className="wrap-anywhere text-2xl font-bold sm:text-3xl">
                            {product.name}
                        </h1>

                        <span className={`rounded-full px-3 py-1 text-sm font-medium ${
                            product.isActive
                                ? "bg-green-100 text-green-800"
                                : "bg-gray-200 text-gray-800"
                        }`}>
                            {product.isActive ? "Active" : "Inactive"}
                        </span>

                    </div>

                    <p>Product ID: {product.id}</p>

                    <p className="wrap-anywhere">
                        Category: {product.category}
                    </p>

                    <p>Price: {Number(product.price).toFixed(2)}</p>

                    <div className="flex items-center gap-3">

                        <p>Stock: {product.stock}</p>

                        {product.stock < 10 && (
                            <span className="rounded-full bg-red-100 px-3 py-1 text-sm text-red-800">
                                Low Stock
                            </span>
                        )}

                    </div>

                    <p className="wrap-anywhere">
                        Description: {product.description ?? "No description"}
                    </p>

                    <p>
                        Created At: {new Date(product.createdAt).toLocaleString()}
                    </p>

                    <p>
                        Updated At: {new Date(product.updatedAt).toLocaleString()}
                    </p>

                </div>

                <div className="flex flex-wrap items-start gap-3">

                    <Link
                        href={`/products/${product.id}/edit`}
                        className="rounded-lg bg-brand px-4 py-2 text-white hover:bg-brand-dark hover:text-white"
                    >
                        Edit Product
                    </Link>

                    <ToggleActive
                        product={product}
                        onUpdated={setProduct}
                    />

                </div>

            </article>

            <PriceStockForm
                product={product}
                onUpdated={setProduct}
            />

        </div>
    );
}
