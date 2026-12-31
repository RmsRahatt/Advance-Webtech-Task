import Link from "next/link"

export default function Rendering() {

    const linkStyle = "block bg-sky-100 text-sky-800 p-4 rounded-lg hover:bg-sky-200 dark:bg-slate-800 dark:text-sky-300 dark:hover:bg-slate-700"

    return (
        <main className="max-w-2xl mx-auto p-6 dark:text-white">

            <h1 className="text-3xl font-bold text-brand-dark dark:text-sky-300">
                Rendering Methods
            </h1>

            <p className="mt-2">
                Explore different rendering methods in Next.js
            </p>

            <div className="mt-6 space-y-4">

                <Link href="/rendering/csr" className={linkStyle}>
                    CSR - Client-Side Rendering
                </Link>

                <Link href="/rendering/ssr" className={linkStyle}>
                    SSR - Server-Side Rendering
                </Link>

                <Link href="/rendering/ssg" className={linkStyle}>
                    SSG - Static Site Generation
                </Link>

            </div>

        </main>
    )
}