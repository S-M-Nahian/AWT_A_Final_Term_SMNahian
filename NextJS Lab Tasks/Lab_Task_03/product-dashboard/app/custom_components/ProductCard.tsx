import Link from "next/link";
import type { Product } from "../types/product";
import styles from "./ProductCard.module.css";

type ProductCardProps = {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {

    return (
        <div className={styles.card}>

            <h2>{product.name}</h2>

            <p>Category: {product.category}</p>

            <p>Price: {product.price}</p>

            <p>Stock: {product.stock}</p>

            <p>Description: {product.description ?? "No description"}</p>

            <p>Status: {product.isActive ? "Active" : "Inactive"}</p>

            <Link href={`/products/${product.id}`}>
                View Details
            </Link>

        </div>
    );
}