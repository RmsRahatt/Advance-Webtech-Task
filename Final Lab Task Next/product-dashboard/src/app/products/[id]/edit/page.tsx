"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import axios from "axios"
import { Product } from "@/types/product"
import ProductForm, { getErrors, type ProductFormData } from "@/custom_components/ProductForm"

export default function EditProduct() {

    const { id } = useParams<{ id: string }>()
    const router = useRouter()

    const [product, setProduct] = useState<Product | null>(null)
    const [errors, setErrors] = useState<string[]>([])

    useEffect(() => {

        async function loadData() {

            try {
                const response = await axios.get(
                    `http://localhost:4000/products/${id}`
                )

                setProduct(response.data.data)
            }
            catch (error) {
                setErrors(getErrors(error))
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
            setErrors(getErrors(error))
        }
    }

    if (!product && errors.length > 0) {

        return (
            <p role="alert"
                className="m-6 rounded-lg bg-red-100 p-4 text-red-800
                dark:bg-red-950 dark:text-red-200">

                {errors.join(", ")}

            </p>
        )
    }

    if (!product) {

        return (
            <div className="mx-auto grid max-w-2xl gap-5 p-6 sm:grid-cols-2">

                {[1, 2, 3, 4, 5, 6].map(n => (

                    <div key={n}
                        className="h-20 animate-pulse rounded-lg bg-gray-200
                        dark:bg-slate-800">
                    </div>

                ))}

            </div>
        )
    }

    const initialValues = {

        name: product.name,
        description: product.description ?? "",
        price: String(product.price),
        stock: String(product.stock),
        category: product.category,
        isActive: product.isActive

    }

    return (
        <ProductForm
            key={id}
            edit
            initialValues={initialValues}
            submitData={submitData}
            errors={errors}
        />
    )
}