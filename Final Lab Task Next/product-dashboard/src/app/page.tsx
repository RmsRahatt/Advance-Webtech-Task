import axios from "axios"
import { Product } from "@/types/product"

export const dynamic = "force-dynamic"

export default async function Home() {

    let products: Product[] = []

    try {
        const response = await axios.get("http://localhost:4000/products")
        products = response.data.data
    }
    catch {
        return (
            <p role="alert" className="mx-auto mt-8 max-w-xl rounded-lg bg-red-100 p-4
                text-red-800 dark:bg-red-950 dark:text-red-200">
                Failed to load products
            </p>
        )
    }

    const activeProducts = products.filter(p => p.isActive).length
    const totalStock = products.reduce((sum, p) => sum + p.stock, 0)

    const card = "rounded-2xl border-t-4 border-brand bg-white p-7 shadow-md dark:border-sky-400 dark:bg-slate-800"

    const number = "mt-4 text-5xl font-bold text-brand dark:text-sky-300"

    return (
        <main className="min-h-[calc(100dvh-4rem)] bg-linear-to-b from-sky-100 to-sky-50
            dark:from-slate-900 dark:to-slate-950">

            <div className="mx-auto max-w-6xl px-4 py-10 text-center sm:px-6 sm:py-16">

                <h1 className="text-3xl font-bold text-brand-dark sm:text-5xl dark:text-sky-300">
                    Product Inventory
                </h1>

                <p className="mt-3 text-slate-600 sm:text-lg dark:text-slate-300">
                    Manage your products easily
                </p>

                <div className="mt-10 grid gap-6 text-lg font-semibold text-slate-600
                    md:grid-cols-3 dark:text-slate-200">

                    <div className={card}>
                        <h2>Total Products</h2>
                        <p className={number}>{products.length}</p>
                    </div>

                    <div className="rounded-2xl border-t-4 border-sky-400 bg-brand-dark
                        p-7 text-white shadow-md dark:bg-sky-800">

                        <h2>Active Products</h2>

                        <p className="mt-4 text-5xl font-bold">
                            {activeProducts}
                        </p>
                    </div>

                    <div className={card}>
                        <h2>Total Stock</h2>
                        <p className={number}>{totalStock}</p>
                    </div>

                </div>
            </div>
        </main>
    )
}