"use client";

import axios from "axios";
import { useEffect, useState } from "react";
import ProductCard from "../custom_components/ProductCard";
import ToggleActive from "../custom_components/ToggleActive";
import type { Product } from "../types/product";
import Link from "next/link";

export default function ProductsPage()
{
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [keyword, setKeyword] = useState("");
    const [categories, setCategories] = useState<string[]>([]);

    async function getProducts(search: string = "")
    {
        try
        {
            const url = "http://localhost:4000/products";

            if (search === "")
            {
                const response = await axios.get<Product[]>(url);

                setProducts(response.data);

                const categoryNames = response.data.map(
                    (product) => product.category
                );

                setCategories(Array.from(new Set(categoryNames)));
            }
            else
            {
                const response = await axios.get<Product[]>(
                    `${url}/search`,
                    {
                        params: { keyword: search }
                    }
                );

                setProducts(response.data);
            }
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

    useEffect(() => {
        getProducts();
    }, []);

    function searchProducts()
    {
        setLoading(true);
        setError("");
        getProducts(keyword.trim());
    }

    function updateProduct(updatedProduct: Product)
    {
        setProducts((previousProducts) =>
            previousProducts.map((product) =>
                product.id === updatedProduct.id
                    ? updatedProduct
                    : product
            )
        );
    }

    return (
        <div>
            <h1>All Products</h1>

            <Link href="/products/new" className="text-blue-600 underline">
                Add Product
            </Link>

            <br /><br />

            <input
                type="text"
                placeholder="Search Product"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                className="border p-2"
            />

            <button
                onClick={searchProducts}
                disabled={loading}
                className="border p-2"
            >
                Search
            </button>

            <br /><br />

            <h2>Categories</h2>

            <div className="flex gap-5">
                {categories.map((category) => (
                    <Link
                        key={category}
                        href={`/products/category/${encodeURIComponent(category)}`}
                        className="text-blue-600 underline"
                    >
                        {category}
                    </Link>
                ))}
            </div>

            <br />

            {loading && <h2>Loading...</h2>}

            {error && <h2>{error}</h2>}

            {!loading && !error && products.length === 0 &&
                <h2>No products yet</h2>
            }

            {!loading && !error &&
                <div className="grid grid-cols-3 gap-4">

                    {products.map((product) => (
                        <div key={product.id}>

                            <ProductCard product={product} />

                            <ToggleActive
                                product={product}
                                onUpdated={updateProduct}
                            />

                        </div>
                    ))}

                </div>
            }
        </div>
    );
}