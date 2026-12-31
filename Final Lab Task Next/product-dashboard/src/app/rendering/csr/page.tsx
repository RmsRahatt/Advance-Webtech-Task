"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import { Product } from "@/types/product"

export default function CSR() {

    const [products, setProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState(true)
    const [time, setTime] = useState("")
    const [errorMsg, setErrorMsg] = useState("")

    useEffect(() => {

        async function loadData() {

            try {
                const response = await axios.get("http://localhost:4000/products")

                setProducts(response.data.data)

                setTime(new Date().toLocaleTimeString("en-US", {
                    timeZone: "Asia/Dhaka"
                }))
            }
            catch {
                setErrorMsg("Failed to load products")
            }
            finally {
                setLoading(false)
            }
        }

        loadData()

    }, [])

    if (loading) {
        return <p className="p-6 dark:text-white">Loading...</p>
    }

    if (errorMsg) {
        return <p className="p-6 text-red-500">{errorMsg}</p>
    }

    return (
        <main className="mx-auto max-w-2xl p-6 dark:text-white">

            <h1 className="text-2xl font-bold">
                Client-Side Rendering
            </h1>

            <p className="text-sky-700 dark:text-sky-300">
                Browser time: {time}
            </p>

            <ul className="mt-4 list-disc pl-5">

                {products.map(p => (
                    <li key={p.id}>{p.name}</li>
                ))}

            </ul>

        </main>
    )
}