import Link from "next/link"

export default function NotFound() {

    return (
        <main className="min-h-[calc(100dvh-4rem)] bg-linear-to-b
            from-sky-100 to-sky-50 dark:from-slate-900 dark:to-slate-950
            px-4 py-12 sm:py-20">

            <div className="mx-auto max-w-lg rounded-2xl border
                border-sky-200 bg-white px-6 py-12 text-center shadow-md
                dark:border-slate-700 dark:bg-slate-800">

                <p className="text-7xl font-bold text-brand
                    sm:text-8xl dark:text-sky-300">

                    404

                </p>

                <h1 className="mt-4 text-2xl font-bold text-slate-900
                    sm:text-3xl dark:text-white">

                    Page not found

                </h1>

                <p className="mt-3 text-slate-600 dark:text-slate-300">

                    We could not find the page you requested.

                </p>

                <Link href="/products"
                    className="mt-7 inline-block rounded-lg bg-brand-dark
                    px-5 py-3 text-sm font-semibold text-white hover:bg-sky-800
                    dark:bg-sky-400 dark:text-slate-950 dark:hover:bg-sky-300">

                    ← Back to products

                </Link>

            </div>

        </main>
    )
}