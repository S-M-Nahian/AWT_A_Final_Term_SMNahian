"use client";

import axios from "axios";
import { useEffect, useState } from "react";
import { Product } from "./types/product";
import Link from "next/link";

export default function Home()
{
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const controller = new AbortController();

        async function getProducts()
        {
            try
            {
                const response = await axios.get<Product[]>(
                    "http://localhost:4000/products",
                    {
                        signal: controller.signal
                    }
                );

                setProducts(response.data);
            }
            catch (error)
            {
                if (controller.signal.aborted)
                {
                    return;
                }

                if (axios.isAxiosError(error))
                {
                    const message = error.response?.data?.message;

                    if (Array.isArray(message))
                    {
                        setError(message.join(", "));
                    }
                    else
                    {
                        setError(message || "Failed to load dashboard");
                    }
                }
                else
                {
                    setError("Something went wrong");
                }
            }
            finally
            {
                if (!controller.signal.aborted)
                {
                    setLoading(false);
                }
            }
        }

        getProducts();

        return () => controller.abort();

    }, []);

    const totalProducts = products.length;

    const activeProducts = products.filter(
        (product) => product.isActive
    ).length;

    const totalStock = products.reduce(
        (sum, product) => sum + Number(product.stock),
        0
    );

    const cardStyle = `
        bg-white dark:bg-slate-800
        rounded-xl shadow-md p-6
        hover:shadow-lg transition-shadow
    `;

    return (
        <div className="space-y-8">

            <div>
                <h1 className="text-3xl sm:text-4xl font-bold text-brand dark:text-blue-400">
                    Product Inventory Dashboard
                </h1>

                <p className="text-gray-600 dark:text-gray-300 mt-2">
                    Manage your products and inventory.
                </p>
            </div>

            {loading && (

                <div
                    role="status"
                    aria-label="Loading dashboard"
                    className="grid grid-cols-1 md:grid-cols-3 gap-6"
                >
                    {[1, 2, 3].map((item) => (

                        <div
                            key={item}
                            className="h-32 bg-gray-200 dark:bg-slate-700 rounded-xl animate-pulse"
                        />

                    ))}
                </div>

            )}

            {error && (

                <div
                    role="alert"
                    className="bg-red-100 text-red-700 border border-red-400 rounded-lg p-4 dark:bg-red-950 dark:text-red-200"
                >
                    {error}
                </div>

            )}

            {!loading && !error && (

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    <div className={`${cardStyle} border-l-4 border-brand`}>

                        <h2 className="text-lg font-medium text-gray-600 dark:text-gray-300">
                            Total Products
                        </h2>

                        <p className="text-4xl font-bold text-brand mt-3 dark:text-blue-400">
                            {totalProducts}
                        </p>

                    </div>

                    <div className={`${cardStyle} border-l-4 border-green-500`}>

                        <h2 className="text-lg font-medium text-gray-600 dark:text-gray-300">
                            Active Products
                        </h2>

                        <p className="text-4xl font-bold text-green-600 mt-3 dark:text-green-400">
                            {activeProducts}
                        </p>

                    </div>

                    <div className={`${cardStyle} border-l-4 border-orange-500`}>

                        <h2 className="text-lg font-medium text-gray-600 dark:text-gray-300">
                            Total Stock
                        </h2>

                        <p className="text-4xl font-bold text-orange-600 mt-3 dark:text-orange-400">
                            {totalStock}
                        </p>

                    </div>

                </div>

            )}

            <div>

                <Link
                    href="/products"
                    className="inline-block bg-brand text-white px-5 py-3 rounded-lg font-medium hover:bg-brand-dark hover:text-white transition-colors"
                >
                    View All Products →
                </Link>

            </div>

        </div>
    );
}