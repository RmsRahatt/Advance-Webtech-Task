"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export default function Navbar() {

    const path = usePathname()

    return (
        <nav className="bg-sky-500 shadow-md px-6 py-4">
            <div className="max-w-6xl mx-auto flex flex-wrap gap-6 font-semibold">

                <Link href="/"
                    className={path === "/" ? "text-brand-dark underline underline-offset-4" : "text-sky-950 hover:text-brand-dark"}>
                    Home
                </Link>

                <Link href="/products"
                    className={path.startsWith("/products") ? "text-brand-dark underline underline-offset-4" : "text-sky-950 hover:text-brand-dark"}>
                    Products
                </Link>

                <Link href="/about"
                    className={path === "/about" ? "text-brand-dark underline underline-offset-4" : "text-sky-950 hover:text-brand-dark"}>
                    About
                </Link>

                <Link href="/help"
                    className={path === "/help" ? "text-brand-dark underline underline-offset-4" : "text-sky-950 hover:text-brand-dark"}>
                    Help
                </Link>

            </div>
        </nav>
    )
}