import Link from "next/link"

export default function NotFound() {
    return (
        <main className="min-h-screen bg-linear-to-b from-sky-100 to-sky-50 px-4 py-12 sm:py-20">

            <div className="mx-auto max-w-lg rounded-2xl border border-sky-200
                bg-white px-6 py-12 text-center shadow-md">

                <p className="text-7xl font-bold text-brand sm:text-8xl">
                    404
                </p>

                <h1 className="mt-4 text-2xl font-bold text-slate-900 sm:text-3xl">
                    Page not found
                </h1>

                <p className="mt-3 text-slate-600">
                    We could not find the page you requested.
                </p>

                <Link href="/products"
                    className="mt-7 inline-block rounded-lg bg-brand-dark
                    px-5 py-3 text-sm font-semibold text-white hover:bg-sky-800">
                    ← Back to products
                </Link>

            </div>
        </main>
    )
}