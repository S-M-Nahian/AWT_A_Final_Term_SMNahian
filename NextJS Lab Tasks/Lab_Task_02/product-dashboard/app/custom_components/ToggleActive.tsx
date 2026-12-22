import axios from "axios";
import { useState } from "react";
import type { Product } from "../types/product";

type ToggleActiveProps = {
    product: Product;
    onUpdated: (product: Product) => void;
}

export default function ToggleActive({ product, onUpdated }: ToggleActiveProps)
{
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function toggleProduct()
    {
        try
        {
            setError("");
            setLoading(true);

            const url = `http://localhost:4000/products/${product.id}`;

            await axios.patch(`${url}/toggle`);

            const response = await axios.get<Product>(url);

            onUpdated(response.data);
        }
        catch (error)
        {
            if (axios.isAxiosError(error))
            {
                setError(
                    error.response?.data?.message ||
                    "Failed to update product status"
                );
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

            {error && <p className="text-red-500">{error}</p>}

            <button
                type="button"
                onClick={toggleProduct}
                disabled={loading}
                className="border p-2"
            >
                {loading ? "Updating..." : "Toggle Active"}
            </button>

        </div>
    );
}