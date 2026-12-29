"use client"

import { useState } from "react"
import axios from "axios"
import { Product } from "@/types/product"

export default function ToggleActive({ product }: {
    product: Product
}) {

    const [isActive, setIsActive] = useState(product.isActive)
    const [errorMsg, setErrorMsg] = useState<string>("")

    async function toggleProduct() {
        try {
            const response = await axios.patch(
                `http://localhost:4000/products/${product.id}/toggle`
            )

            setIsActive(response.data.data.isActive)
            setErrorMsg("")
        }
        catch {
            setErrorMsg("Failed to toggle product")
        }
    }

    return (
        <>
            <p>Status: {isActive ? "Active" : "Inactive"}</p>

            <button className="bg-blue-700 text-white p-2"
                onClick={toggleProduct}>
                Toggle Active
            </button>

            <p className="text-red-600">{errorMsg}</p>
        </>
    )
}