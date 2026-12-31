"use client";

import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import ProductForm, { type ProductFormData } from "../../custom_components/ProductForm";

export default function NewProductPage()
{
    const router = useRouter();

    const [errors, setErrors] = useState<string[]>([]);

    async function createProduct(data: ProductFormData)
    {
        setErrors([]);

        try
        {
            await axios.post(
                "http://localhost:4000/products",
                data
            );

            router.push("/products");
        }
        catch (error)
        {
            const message = axios.isAxiosError(error)
                ? error.response?.data?.message
                : null;

            setErrors(
                Array.isArray(message)
                    ? message
                    : [message || "Failed to create product"]
            );
        }
    }

    return (
        <div className="mx-auto max-w-2xl space-y-5 dark:text-white">

            <Link
                href="/products"
                className="text-brand hover:underline dark:text-blue-300"
            >
                ← Back to Products
            </Link>

            <h1 className="text-2xl font-bold text-brand-dark sm:text-3xl dark:text-white">
                Add Product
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

            <ProductForm onSubmit={createProduct} />

        </div>
    );
}