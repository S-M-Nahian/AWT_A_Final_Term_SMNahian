import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import Navbar from "./custom_components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
    title: "Product Inventory Dashboard",
    description: "Manage products and inventory",
};

const themeScript = `
    (() => {
        let isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

        try {
            const theme = localStorage.getItem("theme");

            if (theme === "dark" || theme === "light") {
                isDark = theme === "dark";
            }
        } catch {
            // Keep the system preference if storage is blocked.
        }

        document.documentElement.classList.toggle("dark", isDark);
    })();
`;

export default function RootLayout({
    children
}: {
    children: ReactNode;
})
{
    return (
        <html lang="en" suppressHydrationWarning>

            <head>
                <script dangerouslySetInnerHTML={{ __html: themeScript }} />
            </head>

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
