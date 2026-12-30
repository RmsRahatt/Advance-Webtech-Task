import type { ComponentProps } from "react"

export default function Button({ variant, children, ...props }:
    ComponentProps<"button"> & {
        variant: "primary" | "secondary" | "danger"
    }) {

    const styles = {
        primary: "bg-brand-dark text-white hover:bg-sky-800",
        secondary: "bg-sky-100 text-brand-dark hover:bg-sky-200",
        danger: "bg-red-600 text-white hover:bg-red-700"
    }

    return (
        <button
            {...props}
            className={`px-5 py-2 rounded-lg font-semibold text-sm
                transition duration-200 cursor-pointer
                disabled:opacity-50 disabled:cursor-not-allowed
                ${styles[variant]}`}>
            {children}
        </button>
    )
}