"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import { Product } from "@/types/product"
import ProductCard from "@/custom_components/ProductCard"
import Link from "next/link"

export default function Products() {

    const [products, setProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState<boolean>(true)
    const [errorMsg, setErrorMsg] = useState<string>("")
    const [keyword, setKeyword] = useState<string>("")
    const [search, setSearch] = useState({ text: "" })

    useEffect(() => {
        let ignore = false

        async function loadData() {
            try {
                let url = "http://localhost:4000/products"

                if (search.text !== "") {
                    url += "/search?keyword=" + encodeURIComponent(search.text)
                }

                const response = await axios.get(url)

                if (ignore) return

                setProducts(response.data.data)
                setErrorMsg("")
            }
            catch {
                if (ignore) return

                setProducts([])
                setErrorMsg("Failed to load products")
            }

            setLoading(false)
        }

        loadData()

        return () => { ignore = true }

    }, [search])

    function searchProduct() {
        setLoading(true)
        setSearch({ text: keyword.trim() })
    }

    async function deleteProduct(id: number) {

        if (confirm("Are you sure you want to delete this product?")) {
            try {
                await axios.delete(`http://localhost:4000/products/${id}`)

                setProducts(current => current.filter(p => p.id !== id))
                setErrorMsg("")
            }
            catch (error) {
                if (axios.isAxiosError(error)) {
                    setErrorMsg(error.response?.data?.message ?? "Failed to delete product")
                }
                else {
                    setErrorMsg("Failed to delete product")
                }
            }
        }
    }

    return (
        <>
            <h1>Products</h1>

            <Link href="/products/new" className="text-blue-600 hover:underline">
                Add Product
            </Link>

            <br />

            <label htmlFor="search">Search Product: </label>

            <input
                type="text"
                id="search"
                className="border p-2"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
            />

            <button className="bg-blue-700 text-white p-2"
                onClick={searchProduct}>
                Search
            </button>

            {loading && <p>Loading...</p>}

            {!loading && errorMsg && <p className="text-red-600">{errorMsg}</p>}

            {!loading && !errorMsg && products.length === 0 &&
                <p>No products yet</p>
            }

            {!loading &&
                <div className="grid grid-cols-3 gap-4">
                    {
                        products.map((p) => (
                            <div key={p.id}>

                                <ProductCard product={p}></ProductCard>

                                <button className="bg-red-600 text-white p-2"
                                    onClick={() => deleteProduct(p.id)}>
                                    Delete
                                </button>

                            </div>
                        ))
                    }
                </div>
            }
        </>
    )
}