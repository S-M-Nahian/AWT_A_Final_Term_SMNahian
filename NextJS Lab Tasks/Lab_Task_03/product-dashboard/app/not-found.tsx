import Link from "next/link";

export default function NotFound()
{
    return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center text-center space-y-5">

            <h1 className="text-8xl font-bold text-brand dark:text-blue-400">
                404
            </h1>

            <h2 className="text-2xl sm:text-3xl font-bold">
                Page Not Found
            </h2>

            <p className="text-gray-600 dark:text-gray-300">
                The page you are looking for does not exist.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">

                <Link
                    href="/"
                    className="bg-brand text-white px-5 py-3 rounded-lg font-medium hover:bg-brand-dark hover:text-white transition-colors"
                >
                    Back to Home
                </Link>

                <Link
                    href="/products"
                    className="border border-brand text-brand px-5 py-3 rounded-lg font-medium hover:bg-blue-100 dark:text-blue-300 dark:hover:bg-slate-700 transition-colors"
                >
                    View Products
                </Link>

            </div>

        </div>
    );
}