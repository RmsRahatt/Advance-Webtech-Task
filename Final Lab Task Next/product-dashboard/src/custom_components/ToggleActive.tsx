"use client"

import { useState } from "react"
import axios from "axios"
import { Product } from "@/types/product"
import Button from "./Button"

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
            <div className="flex flex-wrap items-center justify-between gap-3">

                <span className={`text-xs font-semibold px-3 py-1 rounded-full
                    ${isActive
                        ? "bg-green-100 text-green-700 dark:bg-emerald-950 dark:text-emerald-300"
                        : "inactive bg-gray-200 text-gray-700 dark:bg-slate-700 dark:text-slate-100"}`}>

                    {isActive ? "Active" : "Inactive"}

                </span>

                <Button variant="secondary" onClick={toggleProduct}>
                    Toggle Active
                </Button>

            </div>

            {errorMsg &&
                <p className="bg-red-100 text-red-700 p-3 rounded-lg mt-3
                    dark:bg-red-950 dark:text-red-200">

                    {errorMsg}

                </p>
            }
        </>
    )
}