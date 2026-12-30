import type { ComponentProps } from "react"

export default function Button({ variant, children, className = "", ...props }:
    ComponentProps<"button"> & {
        variant: "primary" | "secondary" | "danger"
    }) {

    const styles = {

        primary: "bg-brand-dark text-white hover:bg-sky-800 dark:bg-sky-400 dark:text-slate-950 dark:hover:bg-sky-300",

        secondary: "bg-sky-100 text-brand-dark hover:bg-sky-200 dark:bg-sky-900 dark:text-sky-100 dark:hover:bg-sky-800",

        danger: "bg-red-600 text-white hover:bg-red-700 dark:bg-red-950 dark:text-red-200 dark:hover:bg-red-900"
    }

    return (
        <button {...props}
            className={`rounded-lg px-5 py-2 text-sm font-semibold
                cursor-pointer transition disabled:cursor-not-allowed disabled:opacity-50
                ${styles[variant]} ${className}`}>

            {children}

        </button>
    )
}