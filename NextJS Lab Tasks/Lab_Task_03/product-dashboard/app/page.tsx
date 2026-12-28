"use client";

import axios from "axios";
import { useEffect, useState } from "react";
import { Product } from "./types/product";

export default function Home()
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

    const totalProducts = products.length;

    const activeProducts = products.filter(
        (product) => product.isActive
    ).length;

    const totalStock = products.reduce(
        (total, product) => total + product.stock, 0
    );

    return (
        <div>
            <h1>Product Inventory Dashboard</h1>
            <p>Manage your products and inventory.</p>

            <br />

            <h2>Total Products: {totalProducts}</h2>
            <h2>Active Products: {activeProducts}</h2>
            <h2>Total Stock: {totalStock}</h2>
        </div>
    );
}