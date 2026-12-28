"use client";

import axios from "axios";
import { useState } from "react";
import { Product } from "../types/product";
import Button from "./Button";

type ToggleActiveProps = {
    product: Product;
    onUpdated: (product: Product) => void;
};

export default function ToggleActive({
    product,
    onUpdated
}: ToggleActiveProps)
{
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function toggleProduct()
    {
        try
        {
            setLoading(true);
            setError("");

            const url = `http://localhost:4000/products/${product.id}`;

            await axios.patch(`${url}/toggle`);

            const response = await axios.get<Product>(url);

            onUpdated(response.data);
        }
        catch (error)
        {
            if (axios.isAxiosError(error))
            {
                const message = error.response?.data?.message;

                if (Array.isArray(message))
                {
                    setError(message.join(", "));
                }
                else
                {
                    setError(message || "Failed to toggle product");
                }
            }
            else
            {
                setError("Something went wrong");
            }
        }
        finally
        {
            setLoading(false);
        }
    }

    return (
        <div>
            <Button
                variant="secondary"
                onClick={toggleProduct}
                disabled={loading}
            >
                {loading ? "Updating..." : "Toggle Active"}
            </Button>

            {error && (
                <div
                    role="alert"
                    className="bg-red-100 text-red-700 border border-red-400 rounded-lg p-3 mt-3 dark:bg-red-950 dark:text-red-200"
                >
                    {error}
                </div>
            )}
        </div>
    );
}