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

    return (
        <button
            type={type}
            disabled={disabled}
            className={`
                px-4 py-2
                rounded-lg
                font-medium
                transition-colors
                duration-200
                focus-visible:outline-2
                focus-visible:outline-offset-2
                focus-visible:outline-brand
                disabled:opacity-50
                disabled:cursor-not-allowed
                ${styles[variant]}
                ${className}
            `}
            {...props}
        >
            {children}
        </button>
    );
}