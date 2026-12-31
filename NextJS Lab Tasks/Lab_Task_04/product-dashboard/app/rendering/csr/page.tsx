"use client";

import axios from "axios";
import { useState, useEffect } from "react";
import type { Product } from "../../types/product";

export default function CSRPage()
{
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [time, setTime] = useState("");

    useEffect(() => {

        async function getProducts()
        {
            try
            {
                const response = await axios.get<Product[]>(
                    "http://localhost:4000/products"
                );

                setProducts(response.data);

                setTime(new Date().toLocaleString("en-GB", {
                    timeZone: "Asia/Dhaka"
                }));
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

    return (
        <div>
            <h1>Client Side Rendering (CSR)</h1>

            <p>Data Received Time: {time}</p>

            <br />

            <h2>Product List</h2>

            <ul>
                {products.map((product) => (
                    <li key={product.id}>
                        {product.name}
                    </li>
                ))}
            </ul>
        </div>
    );
}
