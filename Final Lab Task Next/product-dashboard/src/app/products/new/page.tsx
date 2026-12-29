"use client"

import axios from "axios"
import { useState } from "react"
import { useRouter } from "next/navigation"
import ProductForm, { ProductFormData } from "@/custom_components/ProductForm"

export default function AddProduct() {

    const router = useRouter()
    const [errorMsg, setErrorMsg] = useState<string>("")

    const initialValues = {
        name: "",
        description: "",
        price: "",
        stock: "",
        category: "",
        isActive: true
    }

    async function submitData(data: ProductFormData) {
        try {
            await axios.post("http://localhost:4000/products", {
                name: data.name,
                description: data.description.trim() || undefined,
                price: Number(data.price),
                stock: data.stock === "" ? undefined : Number(data.stock),
                category: data.category,
                isActive: data.isActive
            })

            router.push("/products")
        }
        catch (error) {
            const message = axios.isAxiosError(error)
                ? error.response?.data?.message
                : null

            setErrorMsg(Array.isArray(message)
                ? message.join(", ")
                : message || "Failed to add product")
        }
    }

    return (
        <>
            <h1>Add Product</h1>

            <ProductForm
                initialValues={initialValues}
                submitData={submitData}>
            </ProductForm>

            <p className="text-red-600">{errorMsg}</p>
        </>
    )
}