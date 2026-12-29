"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import axios from "axios"
import { Product } from "@/types/product"
import ProductForm, { ProductFormData } from "@/custom_components/ProductForm"

export default function EditProduct() {

    const { id } = useParams<{ id: string }>()
    const router = useRouter()

    const [product, setProduct] = useState<Product | null>(null)
    const [errorMsg, setErrorMsg] = useState<string>("")

    useEffect(() => {
        async function loadData() {
            try {
                const response = await axios.get(
                    `http://localhost:4000/products/${id}`
                )

                setProduct(response.data.data)
            }
            catch {
                setErrorMsg("Failed to load product")
            }
        }

        loadData()
    }, [id])

    async function submitData(data: ProductFormData) {
        try {
            await axios.put(`http://localhost:4000/products/${id}`, {
                name: data.name,
                description: data.description,
                price: Number(data.price),
                stock: Number(data.stock),
                category: data.category,
                isActive: data.isActive
            })

            router.push(`/products/${id}`)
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

    if (!product) return <p>{errorMsg || "Loading..."}</p>

    const initialValues = {
        name: product.name,
        description: product.description ?? "",
        price: String(product.price),
        stock: String(product.stock),
        category: product.category,
        isActive: product.isActive
    }

    return (
        <>
            <h1>Edit Product</h1>

            <ProductForm
                initialValues={initialValues}
                submitData={submitData}>
            </ProductForm>

            <p className="text-red-600">{errorMsg}</p>
        </>
    )
}