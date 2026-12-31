import axios from "axios";
import { connection } from "next/server";
import RenderInfo from "../../custom_components/RenderInfo";
import type { Product } from "../../types/product";

export const instant = false;

export default async function SSRPage()
{
    await connection();

    let products: Product[];

    try
    {
        const response = await axios.get<Product[]>(
            "http://localhost:4000/products"
        );

        products = response.data;
    }
    catch
    {
        return <h2>Failed to load products</h2>;
    }

    return (
        <div>
            <h1>Server Side Rendering (SSR)</h1>

            <RenderInfo label="SSR" />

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
