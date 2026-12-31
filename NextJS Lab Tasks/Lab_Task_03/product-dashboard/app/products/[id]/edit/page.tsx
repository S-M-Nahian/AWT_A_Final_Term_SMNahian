"use client";

import axios from "axios";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import ProductForm, { type ProductFormData } from "../../../custom_components/ProductForm";
import ProductSkeleton from "../../../custom_components/ProductSkeleton";
import type { Product } from "../../../types/product";

function getMessages(error: unknown, fallback: string): string[]
{
    const message = axios.isAxiosError(error)
        ? error.response?.data?.message
        : null;

    return Array.isArray(message)
        ? message
        : [message || fallback];
}

export default function EditProductPage()
{
    return (
        <Suspense fallback={<ProductSkeleton count={1} />}>
            <EditProduct />
        </Suspense>
    );
}

function EditProduct()
{
    const { id } = useParams<{ id: string }>();

    const router = useRouter();

    const [product, setProduct] = useState<Product | null>(null);
    const [errors, setErrors] = useState<string[]>([]);

    const url = `http://localhost:4000/products/${id}`;

    useEffect(() => {
        const controller = new AbortController();

        async function getProduct()
        {
            try
            {
                const response = await axios.get<Product>(
                    url,
                    {
                        signal: controller.signal
                    }
                );

                setProduct(response.data);
            }
            catch (error)
            {
                if (controller.signal.aborted) return;

                setErrors(
                    getMessages(error, "Failed to load product")
                );
            }
        }

        getProduct();

        return () => controller.abort();

    }, [url]);

    async function updateProduct(data: ProductFormData)
    {
        setErrors([]);

        try
        {
            await axios.put(url, data);

            router.push(`/products/${id}`);
        }
        catch (error)
        {
            setErrors(
                getMessages(error, "Failed to update product")
            );
        }
    }

    return (
        <div className="mx-auto max-w-2xl space-y-5 dark:text-white">

            <Link
                href={`/products/${id}`}
                className="text-brand hover:underline dark:text-blue-300"
            >
                ← Back to Details
            </Link>

            <h1 className="text-2xl font-bold text-brand-dark sm:text-3xl dark:text-white">
                Edit Product
            </h1>

            {errors.length > 0 && (
                <div
                    role="alert"
                    className="rounded-lg bg-red-100 p-4 text-red-800 dark:bg-red-950 dark:text-red-200"
                >
                    {errors.map((message, index) => (
                        <p key={index}>{message}</p>
                    ))}
                </div>
            )}

            {!product && errors.length === 0 && (
                <ProductSkeleton count={1} />
            )}

            {product && (
                <ProductForm
                    key={product.id}
                    initialData={product}
                    onSubmit={updateProduct}
                />
            )}

        </div>
    );
}
