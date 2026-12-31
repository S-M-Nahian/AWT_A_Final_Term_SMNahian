"use client";

import Button from "./Button";

export default function ThemeToggle()
{
    function toggleTheme()
    {
        const isDark = document.documentElement.classList.toggle("dark");

        try
        {
            localStorage.setItem("theme", isDark ? "dark" : "light");
        }
        catch
        {
            // The theme still works on this page if storage is blocked.
        }
    }

    return (
        <Button variant="secondary" onClick={toggleTheme}>

            <span className="inline-flex items-center gap-2 align-middle dark:hidden">
                <svg aria-hidden="true" className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 13a9 9 0 1 1-10-10 7 7 0 0 0 10 10Z" />
                </svg>
                <span className="sr-only">Switch to</span>
                Dark mode
            </span>

            <span className="hidden items-center gap-2 align-middle dark:inline-flex">
                <svg aria-hidden="true" className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
                </svg>
                <span className="sr-only">Switch to</span>
                Light mode
            </span>

        </Button>
    );
}
