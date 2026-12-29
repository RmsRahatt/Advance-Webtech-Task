import Link from "next/link"

export default function NotFound() {
    return (
        <div>
            <h1 className="text-2xl font-bold mb-2">404 - Page Not Found</h1>
            <p className="mb-4">The page you are looking for does not exist.</p>
            <Link href="/" className="text-blue-700 underline">
                Go back home
            </Link>
        </div>
    )
}