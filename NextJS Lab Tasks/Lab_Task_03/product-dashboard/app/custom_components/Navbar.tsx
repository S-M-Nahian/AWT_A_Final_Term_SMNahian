"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {

    const pathname = usePathname();

    return (
        <nav className="flex gap-5 p-4">

            <Link href="/"
                className={pathname === "/" ? "font-bold underline" : ""}>
                Home
            </Link>

            <Link href="/products"
                className={pathname === "/products" ? "font-bold underline" : ""}>
                Products
            </Link>

            <Link href="/about"
                className={pathname === "/about" ? "font-bold underline" : ""}>
                About
            </Link>

            <Link href="/help"
                className={pathname === "/help" ? "font-bold underline" : ""}>
                Help
            </Link>

        </nav>
    );
}