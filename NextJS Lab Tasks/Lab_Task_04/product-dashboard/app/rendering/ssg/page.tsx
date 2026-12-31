import axios from "axios";
import { cacheLife } from "next/cache";
import RenderInfo from "../../custom_components/RenderInfo";
import type { Product } from "../../types/product";

export default async function SSGPage()
{
    "use cache";

    cacheLife("max");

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
            <h1>Static Site Generation (SSG)</h1>

            <RenderInfo label="SSG" />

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
