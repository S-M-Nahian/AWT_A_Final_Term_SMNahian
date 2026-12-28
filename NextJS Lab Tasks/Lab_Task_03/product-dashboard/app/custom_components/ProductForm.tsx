"use client";

import { useState, type SyntheticEvent } from "react";
import { Product } from "../types/product";
import Button from "./Button";

export type ProductFormData = {
    name: string;
    description?: string | null;
    price: number;
    stock?: number;
    category: string;
    isActive?: boolean;
};

type ProductFormProps = {
    initialData?: Product;
    onSubmit: (data: ProductFormData) => Promise<void>;
};

export default function ProductForm({
    initialData,
    onSubmit
}: ProductFormProps)
{
    const [name, setName] = useState(initialData?.name ?? "");
    const [description, setDescription] = useState(initialData?.description ?? "");
    const [price, setPrice] = useState(initialData?.price.toString() ?? "");
    const [stock, setStock] = useState(initialData?.stock.toString() ?? "");
    const [category, setCategory] = useState(initialData?.category ?? "");
    const [isActive, setIsActive] = useState(initialData?.isActive);
    const [loading, setLoading] = useState(false);

    const inputStyle = `
        w-full border border-gray-400 rounded-lg p-3
        bg-white dark:bg-slate-700 dark:text-white
        focus:outline-none focus:ring-2 focus:ring-brand
        user-invalid:border-red-500
        aria-[invalid=true]:border-red-500
    `;

    const labelStyle = "block font-medium mb-2";

    async function handleSubmit(e: SyntheticEvent<HTMLFormElement>)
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

        try
        {
            setLoading(true);
            await onSubmit(data);
        }
        finally
        {
            setLoading(false);
        }
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="max-w-2xl mx-auto bg-white dark:bg-slate-800 dark:text-white p-6 rounded-xl shadow-md space-y-5"
        >
            <div>
                <label htmlFor="name" className={labelStyle}>
                    Product Name
                </label>

                <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter product name"
                    className={inputStyle}
                    aria-invalid={name !== "" && name.trim() === ""}
                    required
                />
            </div>

            <div>
                <label htmlFor="description" className={labelStyle}>
                    Description
                </label>

                <textarea
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Enter product description"
                    className={inputStyle}
                    rows={3}
                />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <div>
                    <label htmlFor="price" className={labelStyle}>
                        Price
                    </label>

                    <input
                        id="price"
                        type="number"
                        step="0.01"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        placeholder="Enter price"
                        className={inputStyle}
                        aria-invalid={price !== "" && Number(price) <= 0}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="stock" className={labelStyle}>
                        Stock
                    </label>

                    <input
                        id="stock"
                        type="number"
                        value={stock}
                        onChange={(e) => setStock(e.target.value)}
                        placeholder="Enter stock"
                        className={inputStyle}
                        aria-invalid={stock !== "" && Number(stock) < 0}
                        required={!!initialData}
                    />
                </div>

            </div>

            <div>
                <label htmlFor="category" className={labelStyle}>
                    Category
                </label>

                <input
                    id="category"
                    type="text"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    placeholder="Enter category"
                    className={inputStyle}
                    aria-invalid={category !== "" && category.trim() === ""}
                    required
                />
            </div>

            <div className="flex items-center gap-3">

                <input
                    id="isActive"
                    type="checkbox"
                    checked={isActive ?? true}
                    onChange={(e) => setIsActive(e.target.checked)}
                    className="w-5 h-5 accent-brand focus:ring-2 focus:ring-brand"
                />

                <label htmlFor="isActive" className="font-medium">
                    Active
                </label>

            </div>

            <Button
                variant="primary"
                type="submit"
                disabled={loading}
                className="w-full"
            >
                {loading
                    ? "Saving..."
                    : initialData
                        ? "Update Product"
                        : "Add Product"
                }
            </Button>

        </form>
    );
}