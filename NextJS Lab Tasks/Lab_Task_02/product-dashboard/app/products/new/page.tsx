"use client";

import axios from "axios";
import { useState } from "react";
import { useRouter } from "next/navigation";
import ProductForm, { ProductFormData } from "../../custom_components/ProductForm";

export default function AddProduct()
{
    const router = useRouter();

    const [errors, setErrors] = useState<string[]>([]);

    async function createProduct(data: ProductFormData)
    {
        try
        {
            setErrors([]);

            await axios.post(
                "http://localhost:4000/products",
                data
            );

            router.push("/products");
        }
        catch (error)
        {
            if (axios.isAxiosError(error))
            {
                const message = error.response?.data?.message;

                if (Array.isArray(message))
                {
                    setErrors(message);
                }
                else
                {
                    setErrors([message || "Failed to create product"]);
                }
            }
            else
            {
                setErrors(["Something went wrong"]);
            }
        }
    }

    return (
        <div>
            <h1>Add Product</h1>

            {errors.map((error, index) => (
                <p key={index} className="text-red-500">
                    {error}
                </p>
            ))}

            <ProductForm onSubmit={createProduct} />

        </div>
    );
}