"use client";

import { useState } from "react";
import { Product } from "../types/product";

export type ProductFormData = {
    name: string;
    description?: string | null;
    price: number;
    stock?: number;
    category: string;
    isActive?: boolean;
}

type ProductFormProps = {
    initialData?: Product;
    onSubmit: (data: ProductFormData) => Promise<void>;
}

export default function ProductForm({ initialData, onSubmit }: ProductFormProps)
{
    const [name, setName] = useState(initialData?.name ?? "");
    const [description, setDescription] = useState(initialData?.description ?? "");
    const [price, setPrice] = useState(initialData?.price.toString() ?? "");
    const [stock, setStock] = useState(initialData?.stock.toString() ?? "");
    const [category, setCategory] = useState(initialData?.category ?? "");
    const [isActive, setIsActive] = useState(initialData?.isActive);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>)
    {
        e.preventDefault();

        const data: ProductFormData = {
            name: name.trim(),
            price: Number(price),
            category: category.trim()
        };

        if (description.trim() !== "")
        {
            data.description = description.trim();
        }
        else if (initialData)
        {
            data.description = null;
        }

        if (stock !== "")
        {
            data.stock = Number(stock);
        }

        if (isActive !== undefined)
        {
            data.isActive = isActive;
        }

        await onSubmit(data);
    }

    return (
        <form onSubmit={handleSubmit}>

            <label>Name:</label>
            <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="border"
            />

            <br /><br />

            <label>Description:</label>
            <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="border"
            />

            <br /><br />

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
                required={!!initialData}
            />

            <br /><br />

            <label>Category:</label>
            <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="border"
            />

            <br /><br />

            <label>Active:</label>
            <input
                type="checkbox"
                checked={isActive ?? true}
                onChange={(e) => setIsActive(e.target.checked)}
            />

            <br /><br />

            <button type="submit" className="border p-2">
                {initialData ? "Update Product" : "Add Product"}
            </button>

        </form>
    );
}