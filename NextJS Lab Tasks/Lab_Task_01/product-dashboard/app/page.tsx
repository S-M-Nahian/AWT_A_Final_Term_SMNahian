import { products } from "./data/products";

export default function Home() {

    const totalProducts = products.length;

    let activeProducts = 0;
    let totalStock = 0;

    for (const product of products) {

        if (product.isActive) {
            activeProducts++;
        }

        totalStock = totalStock + product.stock;
    }

    return (
        <div>
            <h1>Product Inventory Management System</h1>

            <p>Manage your products easily.</p>

            <p>Total Products: {totalProducts}</p>

            <p>Active Products: {activeProducts}</p>

            <p>Total Stock: {totalStock}</p>
        </div>
    );
}