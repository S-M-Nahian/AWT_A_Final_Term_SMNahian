"use client";

import axios from "axios";
import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import type { Product } from "../../../types/product";
import ProductForm, { type ProductFormData } from "../../../custom_components/ProductForm";

export default function EditProduct()
{
    const { id } = useParams<{ id: string }>();

    const router = useRouter();

    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [errors, setErrors] = useState<string[]>([]);

    useEffect(() => {

        async function getProduct()
        {
            try
            {
                const response = await axios.get<Product>(
                    `http://localhost:4000/products/${id}`
                );

                setProduct(response.data);
            }
            catch (error)
            {
                if (axios.isAxiosError(error) && error.response?.status === 404)
                {
                    setErrors([error.response.data.message]);
                }
                else
                {
                    setErrors(["Failed to load product"]);
                }
            }
            finally
            {
                setLoading(false);
            }
        }

        getProduct();

    }, [id]);

    async function updateProduct(data: ProductFormData)
    {
        try
        {
            setErrors([]);

            await axios.put(
                `http://localhost:4000/products/${id}`,
                data
            );

            router.push(`/products/${id}`);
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
                    setErrors([message || "Failed to update product"]);
                }
            }
            else
            {
                setErrors(["Something went wrong"]);
            }
        }
    }

    if (loading)
    {
        return <h2>Loading...</h2>;
    }

    return (
        <div>
            <h1>Edit Product</h1>

            {errors.map((error, index) => (
                <p key={index} className="text-red-500">
                    {error}
                </p>
            ))}

            {product &&
                <ProductForm
                    initialData={product}
                    onSubmit={updateProduct}
                />
            }

            <br /><br />

            <Link
                href={`/products/${id}`}
                className="text-blue-600 underline"
            >
                Back to Details
            </Link>
        </div>
    );
}