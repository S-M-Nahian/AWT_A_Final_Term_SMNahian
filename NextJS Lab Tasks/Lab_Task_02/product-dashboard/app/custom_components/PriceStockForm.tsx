import axios from "axios";
import { useState } from "react";
import type { Product } from "../types/product";

type PriceStockFormProps = {
    product: Product;
    onUpdated: (product: Product) => void;
}

export default function PriceStockForm({ product, onUpdated }: PriceStockFormProps)
{
    const [price, setPrice] = useState(product.price.toString());
    const [stock, setStock] = useState(product.stock.toString());
    const [error, setError] = useState("");

    async function updateProduct(e: React.FormEvent<HTMLFormElement>)
    {
        e.preventDefault();

        try
        {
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
    }

    return (
        <form onSubmit={updateProduct}>

            <h2>Update Price and Stock</h2>

            {error && <p className="text-red-500">{error}</p>}

            <label>Price:</label>
            <input
                type="number"
                step="0.01"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="border"
                required
            />

            <br /><br />

            <label>Stock:</label>
            <input
                type="number"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                className="border"
                required
            />

            <br /><br />

            <button type="submit" className="border p-2">
                Update
            </button>

        </form>
    );
}