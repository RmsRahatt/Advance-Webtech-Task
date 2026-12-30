"use client"

import axios from "axios"
import { useState } from "react"
import { useRouter } from "next/navigation"
import ProductForm, { getErrors, type ProductFormData } from "@/custom_components/ProductForm"

export default function AddProduct() {

    const router = useRouter()
    const [errors, setErrors] = useState<string[]>([])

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
            setErrors(getErrors(error))
        }
    }

    return (
        <ProductForm
            initialValues={initialValues}
            submitData={submitData}
            errors={errors}
        />
    )
}