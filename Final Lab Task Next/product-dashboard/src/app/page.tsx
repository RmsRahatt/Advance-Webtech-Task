"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import { Product } from "@/types/product"

export default function Home() {

    const [products, setProducts] = useState<Product[] | null>(null)
    const [errorMsg, setErrorMsg] = useState<string>("")

    useEffect(() => {
        async function loadData() {
            try {
                const response = await axios.get("http://localhost:4000/products")
                setProducts(response.data.data)
            }
            catch {
                setErrorMsg("Failed to load products")
            }
        }

        loadData()
    }, [])

    if (errorMsg) return <p className="text-red-600 p-5">{errorMsg}</p>

    if (!products) return <p className="text-center p-5">Loading...</p>

    const totalProducts = products.length
    const activeProducts = products.filter(p => p.isActive).length

    let totalStock = 0

    for (const p of products) {
        totalStock += p.stock
    }

    return (
        <div className="min-h-screen bg-gradient-to-b from-sky-100 to-sky-50">

            <div className="max-w-6xl mx-auto px-6 py-16">

                <div className="text-center mb-12">
                    <h1 className="text-4xl sm:text-5xl font-bold text-brand-dark">
                        Product Inventory
                    </h1>

                    <p className="text-slate-600 text-lg mt-3">
                        Manage your products easily
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    <div className="bg-white rounded-2xl shadow-md p-8 text-center
                        border-t-4 border-brand hover:shadow-xl
                        hover:-translate-y-1 transition duration-300">

                        <h2 className="text-lg font-semibold text-slate-600">
                            Total Products
                        </h2>

                        <p className="text-5xl font-bold text-brand mt-4">
                            {totalProducts}
                        </p>

                    </div>

                    <div className="bg-brand-dark rounded-2xl shadow-md p-8 text-center
                        border-t-4 border-sky-400 hover:shadow-xl
                        hover:-translate-y-1 transition duration-300">

                        <h2 className="text-lg font-semibold text-sky-100">
                            Active Products
                        </h2>

                        <p className="text-5xl font-bold text-white mt-4">
                            {activeProducts}
                        </p>

                    </div>

                    <div className="bg-white rounded-2xl shadow-md p-8 text-center
                        border-t-4 border-brand hover:shadow-xl
                        hover:-translate-y-1 transition duration-300">

                        <h2 className="text-lg font-semibold text-slate-600">
                            Total Stock
                        </h2>

                        <p className="text-5xl font-bold text-brand mt-4">
                            {totalStock}
                        </p>

                    </div>

                </div>

            </div>

        </div>
    )
}