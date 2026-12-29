"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export default function Navbar() {

    const path = usePathname()

    return (
        <nav className="bg-blue-700 text-white px-6 py-4 flex gap-6">
            <Link href="/" className={path === "/" ? "underline" : ""}>Home</Link>
            <Link href="/products" className={path.startsWith("/products") ? "underline" : ""}>Products</Link>
            <Link href="/about" className={path === "/about" ? "underline" : ""}>About</Link>
            <Link href="/help" className={path === "/help" ? "underline" : ""}>Help</Link>
        </nav>
    )
}