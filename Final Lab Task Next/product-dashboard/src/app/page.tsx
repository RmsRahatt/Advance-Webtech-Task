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

    if (errorMsg) return <p>{errorMsg}</p>

    if (!products) return <p>Loading...</p>

    const totalProducts = products.length
    const activeProducts = products.filter(p => p.isActive).length

    let totalStock = 0

    for (const p of products) {
        totalStock += p.stock
    }

    return (
        <>
            <h1>Product Inventory</h1>
            <p>Manage your products easily</p>

            <p>Total Products: {totalProducts}</p>
            <p>Active Products: {activeProducts}</p>
            <p>Total Stock: {totalStock}</p>
        </>
    )
}