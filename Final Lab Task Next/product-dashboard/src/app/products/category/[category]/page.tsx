import axios from "axios"
import Link from "next/link"
import { Product } from "@/types/product"
import ProductCard from "@/custom_components/ProductCard"

export default async function Category({ params }: {
    params: Promise<{ category: string }>
}) {
    const { category } = await params
    let categoryName = category
    let products: Product[] = []
    let errorMsg = ""

    try {
        categoryName = decodeURIComponent(category)

        const response = await axios.get(
            `http://localhost:4000/products/category/${encodeURIComponent(categoryName)}`
        )

        products = response.data.data
    }
    catch {
        errorMsg = "Failed to load products"
    }

    return (
        <main className="min-h-screen bg-linear-to-b from-sky-100 to-sky-50">
            <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">

                <Link href="/products"
                    className="text-sm font-semibold text-brand-dark hover:underline">
                    ← Back to products
                </Link>

                <h1 className="mt-4 mb-7 wrap-anywhere text-3xl font-bold text-brand-dark sm:text-4xl">
                    {categoryName}
                </h1>

                {errorMsg &&
                    <p role="alert" className="rounded-lg bg-red-100 p-4 text-red-800">
                        {errorMsg}
                    </p>
                }

                {!errorMsg && products.length === 0 &&
                    <p className="rounded-xl bg-white p-6 text-center text-slate-600">
                        No products in this category
                    </p>
                }

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {products.map(p => (
                        <ProductCard key={p.id} product={p} />
                    ))}
                </div>

            </div>
        </main>
    )
}