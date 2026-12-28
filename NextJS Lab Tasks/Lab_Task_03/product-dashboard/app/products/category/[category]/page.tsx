"use client";

import axios from "axios";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import ProductCard from "../../../custom_components/ProductCard";
import { Product } from "../../../types/product";

export default function CategoryProducts()
{
    const { category } = useParams<{ category: string }>();

    const categoryName = decodeURIComponent(category);

    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        async function getProducts()
        {
            try
            {
                const response = await axios.get<Product[]>(
                    `http://localhost:4000/products/category/${encodeURIComponent(categoryName)}`
                );

                setProducts(response.data);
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

        getProducts();

    }, [categoryName]);

    if (loading)
    {
        return <h2>Loading...</h2>;
    }

    if (error)
    {
        return <h2>{error}</h2>;
    }

    return (
        <div>
            <h1>Category: {categoryName}</h1>

            {products.length === 0 && <h2>No products found</h2>}

            <div className="grid grid-cols-3 gap-4">
                {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>

            <br />

            <Link href="/products" className="text-blue-600 underline">
                Back to products
            </Link>
        </div>
    );
}