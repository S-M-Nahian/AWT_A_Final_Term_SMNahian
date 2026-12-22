"use client";

import axios from "axios";
import { useEffect, useState } from "react";
import ProductCard from "../custom_components/ProductCard";
import { Product } from "../types/product";

export default function ProductsPage()
{
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        async function getProducts()
        {
            try
            {
                const response = await axios.get<Product[]>(
                    "http://localhost:4000/products"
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

    }, []);

    if (loading)
    {
        return <h2>Loading...</h2>;
    }

    if (error)
    {
        return <h2>{error}</h2>;
    }

    if (products.length === 0)
    {
        return <h2>No products yet</h2>;
    }

    return (
        <div>
            <h1>All Products</h1>

            <div className="grid grid-cols-3 gap-4">
                {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
}