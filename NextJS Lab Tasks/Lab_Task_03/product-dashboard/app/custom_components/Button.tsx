import type { ComponentPropsWithoutRef } from "react";

type ButtonProps = ComponentPropsWithoutRef<"button"> & {
    variant?: "primary" | "secondary" | "danger";
};

export default function Button({
    children,
    variant = "primary",
    type = "button",
    disabled = false,
    className = "",
    ...props
}: ButtonProps)
{
    const styles = {
        primary: "bg-brand text-white enabled:hover:bg-brand-dark",

        secondary: "bg-white text-brand-dark border border-brand enabled:hover:bg-blue-50 dark:bg-slate-800 dark:text-white dark:enabled:hover:bg-slate-700",

        danger: "bg-red-600 text-white enabled:hover:bg-red-700"
    };

