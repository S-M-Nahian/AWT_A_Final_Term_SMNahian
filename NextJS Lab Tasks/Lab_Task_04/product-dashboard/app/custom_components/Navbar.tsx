"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Button from "./Button";
import ThemeToggle from "./ThemeToggle";

export default function Navbar()
{
    const pathname = usePathname();

    const [menuOpen, setMenuOpen] = useState(false);

    const links = [
        { name: "Home", href: "/" },
        { name: "Products", href: "/products" },
        { name: "Rendering", href: "/rendering" },
        { name: "About", href: "/about" },
        { name: "Help", href: "/help" }
    ];

    function toggleMenu()
    {
        setMenuOpen(!menuOpen);
    }

    return (
        <nav className="bg-white dark:bg-slate-800 shadow-md">

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="flex flex-wrap justify-between items-center py-4">

                    <Link
                        href="/"
                        onClick={() => setMenuOpen(false)}
                        className="text-xl font-bold text-brand-dark dark:text-white"
                    >
                        Product Inventory
                    </Link>

                    <Button
                        variant="secondary"
                        onClick={toggleMenu}
                        className="md:hidden"
                        aria-expanded={menuOpen}
                        aria-controls="navbar-links"
                    >
                        {menuOpen ? "✕ Close" : "☰ Menu"}
                    </Button>

                    <div
                        id="navbar-links"
                        className={`
                            ${menuOpen ? "flex" : "hidden"}
                            flex-col md:flex md:flex-row
                            w-full md:w-auto
                            gap-3 md:gap-1 lg:gap-3
                            mt-4 md:mt-0
                            md:items-center
                        `}
                    >

                        {links.map((link) => {

                            const isActive =
                                pathname === link.href ||
                                (link.href !== "/" &&
                                pathname.startsWith(link.href + "/"));

                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setMenuOpen(false)}
                                    className={`
                                        px-4 py-2 md:px-2 lg:px-4
                                        rounded-lg
                                        font-medium
                                        transition-colors
                                        duration-200
                                        ${isActive
                                            ? "bg-brand text-white hover:bg-brand-dark"
                                            : "text-gray-700 hover:bg-blue-100 dark:text-gray-200 dark:hover:bg-slate-700"
                                        }
                                    `}
                                >
                                    {link.name}
                                </Link>
                            );
                        })}

                        <ThemeToggle />

                    </div>

                </div>

            </div>

        </nav>
    );
}
