import { Product } from "@/types/product"
import Link from "next/link"
import ToggleActive from "./ToggleActive"

export default function ProductCard({ product }: {
    product: Product
}) {
    return (
        <article className="flex h-full flex-col rounded-2xl border border-sky-200
            bg-white p-5 shadow-sm transition hover:shadow-lg has-[.inactive]:opacity-75
            dark:bg-slate-800 dark:border-slate-700 dark:hover:border-sky-500">

            <div className="flex flex-wrap items-center justify-between gap-2">

                <Link href={`/products/category/${encodeURIComponent(product.category)}`}
                    className="rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold
                    text-brand-dark hover:bg-sky-200 break-all
                    dark:bg-sky-950 dark:text-sky-300 dark:hover:bg-sky-900">

                    {product.category}

                </Link>

                {product.stock < 10 &&
                    <span className="rounded-full bg-red-100 px-3 py-1 text-xs
                        font-semibold text-red-700 dark:bg-red-950 dark:text-red-200">

                        Low stock

                    </span>
                }

            </div>

            <h2 className="mt-4 text-xl font-bold text-slate-900 dark:text-white wrap-anywhere">
                {product.name}
            </h2>

            <p className="mt-1 mb-5 flex-1 text-sm text-slate-600 dark:text-slate-300 wrap-anywhere">
                {product.description ?? "No description"}
            </p>

            <div className="flex items-center justify-between gap-2 flex-wrap mb-4">

                <p className="text-2xl font-bold text-brand dark:text-sky-300">
                    ${Number(product.price).toFixed(2)}
                </p>

                <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                    Stock: {product.stock}
                </p>

            </div>

            <div className="border-t border-sky-100 py-4 dark:border-slate-700">

                <ToggleActive product={product}></ToggleActive>

            </div>

            <Link href={`/products/${product.id}`}
                className="inline-flex h-9 items-center self-start text-sm font-semibold
                text-brand-dark hover:underline underline-offset-4 dark:text-sky-300">

                View details →

            </Link>

        </article>
    )
}