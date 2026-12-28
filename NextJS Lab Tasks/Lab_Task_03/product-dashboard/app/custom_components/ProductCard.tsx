import Link from "next/link";
import type { Product } from "../types/product";

type ProductCardProps = {
    product: Product;
};

export default function ProductCard({ product }: ProductCardProps)
{
    return (
        <div
            className={`
                bg-white dark:bg-slate-800
                border border-gray-200 dark:border-slate-700
                rounded-xl
                shadow-sm hover:shadow-lg
                transition-shadow duration-300
                p-5
                ${product.isActive ? "opacity-100" : "opacity-70"}
            `}
        >

            <div className="flex justify-between items-center gap-2">

                <h2 className="text-xl font-bold text-brand-dark dark:text-white">
                    {product.name}
                </h2>

                <span
                    className={`px-3 py-1 rounded-full text-xs font-medium
                        ${product.isActive
                            ? "bg-green-100 text-green-800"
                            : "bg-gray-200 text-gray-700"
                        }`}
                >
                    {product.isActive ? "Active" : "Inactive"}
                </span>

            </div>

            <p className="text-sm text-gray-500 dark:text-gray-300 mt-2">
                {product.category}
            </p>

            <p className="text-sm text-gray-600 dark:text-gray-300 mt-3">
                {product.description ?? "No description"}
            </p>

            <p className="text-xl font-bold text-brand dark:text-blue-400 mt-4">
                Price: {Number(product.price).toFixed(2)}
            </p>

            <div className="flex items-center gap-3 mt-3">

                <p className="text-gray-700 dark:text-gray-200">
                    Stock: {product.stock}
                </p>

                {product.stock < 10 && (
                    <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-xs font-medium">
                        Low Stock
                    </span>
                )}

            </div>

            <div className="mt-5 border-t border-gray-200 dark:border-slate-700 pt-3">

                <Link
                    href={`/products/${product.id}`}
                    className="text-brand dark:text-blue-400 font-medium hover:underline"
                >
                    View Details
                </Link>

            </div>

        </div>
    );
}