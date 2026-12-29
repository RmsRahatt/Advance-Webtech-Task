"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import axios from "axios"
import { Product } from "@/types/product"

export default function PriceStockForm({ product }: {
    product: Product
}) {

    const router = useRouter()

    const [price, setPrice] = useState(String(product.price))
    const [stock, setStock] = useState(String(product.stock))
    const [errorMsg, setErrorMsg] = useState<string>("")

    async function updateProduct() {
        try {
            await axios.patch(`http://localhost:4000/products/${product.id}`, {
                price: Number(price),
                stock: Number(stock)
            })

            setErrorMsg("")
            router.refresh()
        }
        catch (error) {
            const message = axios.isAxiosError(error)
                ? error.response?.data?.message
                : null

            setErrorMsg(Array.isArray(message)
                ? message.join(", ")
                : message || "Failed to update product")
        }
    }

    return (
        <>
            <label htmlFor="price">Price: </label>
            <input type="number" id="price" step="any"
                className="border"
                value={price}
                onChange={(e) => setPrice(e.target.value)} />

            <br />

            <label htmlFor="stock">Stock: </label>
            <input type="number" id="stock"
                className="border"
                value={stock}
                onChange={(e) => setStock(e.target.value)} />

            <br />

            <button className="bg-blue-700 text-white p-2"
                onClick={updateProduct}>
                Update
            </button>

            <p className="text-red-600">{errorMsg}</p>
        </>
    )
}