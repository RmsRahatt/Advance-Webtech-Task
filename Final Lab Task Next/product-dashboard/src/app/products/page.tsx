"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import { Product } from "@/types/product"
import ProductCard from "@/custom_components/ProductCard"

export default function Products() {

    const [products, setProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState<boolean>(true)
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
            finally {
                setLoading(false)
            }
        }

        loadData()
    }, [])

    if (loading) 
    return <p>Loading...</p>

    if (errorMsg) 
    return <p>{errorMsg}</p>

    if (products.length === 0) 
    return <p>No products yet</p>

    return (
        <>
            <h1>Products</h1>

            <div className="grid grid-cols-3 gap-4">
                {
                    products.map((p) => (
                        <ProductCard key={p.id} product={p}></ProductCard>
                    ))
                }
            </div>
        </>
    )
}