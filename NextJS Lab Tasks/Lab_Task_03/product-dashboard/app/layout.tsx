import type { Metadata } from "next";
import Navbar from "./custom_components/Navbar";
import "./globals.css";
import { Suspense } from "react";

export const metadata: Metadata = {
    title: "Product Inventory",
    description: "Product Inventory Management System"
};

export default function RootLayout({ children }: {
    children: React.ReactNode;
}) {

    return (
        <html lang="en">
            <body>

              <Suspense fallback={null}>
                <Navbar />
              </Suspense>

{children}

            </body>
        </html>
    );
}