import Link from "next/link"

export default function Navbar() {
    return (
        <nav className="bg-blue-700 text-white px-6 py-4 flex gap-6">
            <Link href="/" className="hover:underline">Home</Link>
            <Link href="/products" className="hover:underline">Products</Link>
            <Link href="/about" className="hover:underline">About</Link>
        </nav>
    )
}