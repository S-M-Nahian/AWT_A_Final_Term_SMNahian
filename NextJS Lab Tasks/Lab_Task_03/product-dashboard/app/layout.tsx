import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import Navbar from "./custom_components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
    title: "Product Inventory Dashboard",
    description: "Manage products and inventory",
};

export default function RootLayout({
    children
}: {
    children: ReactNode;
})
{
    return (
        <html lang="en">

            <body className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-white">

                <Suspense fallback={null}>
                    <Navbar />
                </Suspense>

                <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

                    {children}

                </main>

            </body>

        </html>
    );
}