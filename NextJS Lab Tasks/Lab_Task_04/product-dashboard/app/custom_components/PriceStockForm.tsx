"use client";

import axios from "axios";
import { useState, type SyntheticEvent } from "react";
import { Product } from "../types/product";
import Button from "./Button";

type PriceStockFormProps = {
    product: Product;
    onUpdated: (product: Product) => void;
};

export default function PriceStockForm({
    product,
    onUpdated
}: PriceStockFormProps)
{
    const [price, setPrice] = useState(product.price.toString());
    const [stock, setStock] = useState(product.stock.toString());
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const inputStyle = `
        w-full border border-gray-400 rounded-lg p-3
        bg-white dark:bg-slate-700 dark:text-white
        focus:outline-none focus:ring-2 focus:ring-brand
        user-invalid:border-red-500
        aria-[invalid=true]:border-red-500
    `;

    async function updateProduct(e: SyntheticEvent<HTMLFormElement>)
    {
        e.preventDefault();

        try
        {
            setLoading(true);
            setError("");

            const url = `http://localhost:4000/products/${product.id}`;

            await axios.patch(url, {
                price: Number(price),
                stock: Number(stock)
            });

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
                    setError(message || "Failed to update product");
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
        <form
            onSubmit={updateProduct}
            className="max-w-2xl mx-auto bg-white dark:bg-slate-800 dark:text-white p-6 rounded-xl shadow-md space-y-5"
        >
            <h2 className="text-xl font-bold text-brand-dark dark:text-white">
                Update Price and Stock
            </h2>

            {error && (
                <div
                    role="alert"
                    className="bg-red-100 text-red-700 border border-red-400 rounded-lg p-3 dark:bg-red-950 dark:text-red-200"
                >
                    {error}
                </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <div>
                    <label
                        htmlFor="updatePrice"
                        className="block font-medium mb-2"
                    >
                        Price
                    </label>

                    <input
                        id="updatePrice"
                        type="number"
                        step="0.01"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        className={inputStyle}
                        aria-invalid={price !== "" && Number(price) <= 0}
                        required
                    />
                </div>

                <div>
                    <label
                        htmlFor="updateStock"
                        className="block font-medium mb-2"
                    >
                        Stock
                    </label>

                    <input
                        id="updateStock"
                        type="number"
                        value={stock}
                        onChange={(e) => setStock(e.target.value)}
                        className={inputStyle}
                        aria-invalid={stock !== "" && Number(stock) < 0}
                        required
                    />
                </div>

            </div>

            <Button
                variant="primary"
                type="submit"
                disabled={loading}
                className="w-full"
            >
                {loading ? "Updating..." : "Update Price and Stock"}
            </Button>

        </form>
    );
}