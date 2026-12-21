import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "../../data/products";
export const instant = false;

type ProductDetailsProps = {
    params: Promise<{ id: string }>;
}

export function generateStaticParams() {
    return products.map((product) => ({
        id: product.id.toString()
    }));
}

export default async function ProductDetails({ params }: ProductDetailsProps) {

    const { id } = await params;

    const product = products.find((item) => item.id === Number(id));

    if (!product) {
        notFound();
    }

    return (
        <div>
            <h1>Product Details</h1>

            <p>ID: {product.id}</p>
            <p>Name: {product.name}</p>
            <p>Description: {product.description ?? "No description"}</p>
            <p>Price: {product.price}</p>
            <p>Stock: {product.stock}</p>
            <p>Category: {product.category}</p>
            <p>Status: {product.isActive ? "Active" : "Inactive"}</p>
            <p>Created At: {product.createdAt}</p>
            <p>Updated At: {product.updatedAt}</p>

            <br />

            <Link href="/products" className="text-blue-600 underline">
                Back to products
            </Link>
        </div>
    );
}