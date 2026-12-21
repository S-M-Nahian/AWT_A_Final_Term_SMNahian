import type { Metadata } from "next";
import Navbar from "./custom_components/Navbar";
import "./globals.css";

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

                <Navbar />

                {children}

            </body>
        </html>
    );
}