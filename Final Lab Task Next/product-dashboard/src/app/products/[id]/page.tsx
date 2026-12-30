import Link from "next/link"
import axios from "axios"
import { Product } from "@/types/product"
import PriceStockForm from "@/custom_components/PriceStockForm"
import ToggleActive from "@/custom_components/ToggleActive"

export default async function ProductDetails({ params }: {
    params: Promise<{ id: string }>
}) {

    const { id } = await params

    let product: Product

    try {
        const response = await axios.get(
            `http://localhost:4000/products/${id}`
        )

        product = response.data.data
    }
    catch (error) {
        const message = axios.isAxiosError(error)
            ? error.response?.data?.message
            : null

        return (
            <div className="mx-auto max-w-3xl p-6">

                <p role="alert"
                    className="mb-4 rounded-lg bg-red-100 p-4 text-red-800">
                    {message || "Failed to load product"}
                </p>

                <Link href="/products"
                    className="text-brand-dark hover:underline">
                    ← Back to products
                </Link>

            </div>
        )
    }

    function formatDate(date: string) {
        return new Date(date).toLocaleString("en-GB", {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "Asia/Dhaka"
        })
    }

    return (
        <main className="min-h-screen bg-linear-to-b from-sky-100
            to-sky-50 px-4 py-8 sm:py-12">

            <div className="mx-auto max-w-5xl">

                <Link href="/products"
                    className="text-sm font-semibold text-brand-dark
                    hover:underline">
                    ← Back to products
                </Link>

                <div className="mt-4 mb-6 flex items-center
                    justify-between gap-3">

                    <h1 className="text-2xl font-bold text-brand-dark
                        sm:text-4xl">
                        Product Details
                    </h1>

                    <Link href={`/products/${product.id}/edit`}
                        className="rounded-lg bg-brand-dark px-5 py-2
                        text-sm font-semibold text-white hover:bg-sky-800">
                        Edit
                    </Link>

                </div>

                <div className="grid items-start gap-6 lg:grid-cols-5">

                    <section className="min-w-0 rounded-2xl border
                        border-sky-200 bg-white p-6 shadow-md
                        sm:p-8 lg:col-span-3">

                        <div className="flex flex-wrap items-center
                            justify-between gap-2 text-sm">

                            <Link
                                href={`/products/category/${encodeURIComponent(product.category)}`}
                                className="wrap-anywhere rounded-full
                                bg-sky-100 px-3 py-1 font-semibold
                                text-brand-dark hover:bg-sky-200">

                                {product.category}

                            </Link>

                            <span className="text-slate-500">
                                ID: {product.id}
                            </span>

                        </div>

                        <h2 className="mt-5 wrap-anywhere text-2xl
                            font-bold text-slate-900">
                            {product.name}
                        </h2>

                        <p className="mt-1 wrap-anywhere text-slate-600">
                            {product.description ?? "No description"}
                        </p>

                        <div className="my-6 flex flex-wrap items-center
                            justify-between gap-3 rounded-xl bg-sky-50 p-4">

                            <p className="text-2xl font-bold text-brand-dark">
                                ${Number(product.price).toFixed(2)}
                            </p>

                            <p className="font-semibold text-slate-700">
                                Stock: {product.stock}
                            </p>

                            {product.stock < 10 &&
                                <span className="rounded-full bg-red-100
                                    px-3 py-1 text-xs font-semibold
                                    text-red-700">
                                    Low stock
                                </span>
                            }

                        </div>

                        <ToggleActive product={product} />

                        <div className="mt-6 flex flex-wrap justify-between
                            gap-3 border-t border-sky-100 pt-5
                            text-sm text-slate-600">

                            <p>
                                Created at
                                <br />
                                {formatDate(product.createdAt)}
                            </p>

                            <p>
                                Updated at
                                <br />
                                {formatDate(product.updatedAt)}
                            </p>

                        </div>

                    </section>

                    <PriceStockForm
                        key={product.updatedAt}
                        product={product}
                    />

                </div>

            </div>

        </main>
    )
}