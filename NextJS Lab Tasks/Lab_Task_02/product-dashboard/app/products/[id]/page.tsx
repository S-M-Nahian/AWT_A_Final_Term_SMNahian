"use client";

import axios from "axios";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import type { Product } from "../../types/product";
import PriceStockForm from "../../custom_components/PriceStockForm";
import ToggleActive from "../../custom_components/ToggleActive";

export default function ProductDetails()
{
    const { id } = useParams<{ id: string }>();

    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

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
                    setError(error.response.data.message);
                }
                else
                {
                    setError("Failed to load product");
                }
            }
            finally
            {
                setLoading(false);
            }
        }

        getProduct();

    }, [id]);

    if (loading)
    {
        return <h2>Loading...</h2>;
    }

    if (error)
    {
        return <h2>{error}</h2>;
    }

    if (!product)
    {
        return <h2>Product not found</h2>;
    }

    return (
        <div>
            <h1>Product Details</h1>

            <p>ID: {product.id}</p>
            <p>Name: {product.name}</p>
            <p>Description: {product.description ?? "No description"}</p>
            <p>Price: {product.price}</p>
            <p>Stock: {product.stock}</p>
            <p>Category: {product.category}</p>
            <p>Status: {product.isActive ? "Active" : "Inactive"}</p>
            <p>Created At: {product.createdAt}</p>
            <p>Updated At: {product.updatedAt}</p>

            <br /><br />

            <Link
                href={`/products/${product.id}/edit`}
                className="text-blue-600 underline"
            >
                Edit Product
            </Link>

            <br /><br />

            <ToggleActive
                product={product}
                onUpdated={setProduct}
            />

            <br /><br />

            <PriceStockForm
                product={product}
                onUpdated={setProduct}
            />

            <br /><br />

            <Link href="/products" className="text-blue-600 underline">
                Back to products
            </Link>
        </div>
    );
}