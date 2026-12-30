"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import Link from "next/link"
import { Product } from "@/types/product"
import ProductCard from "@/custom_components/ProductCard"
import Button from "@/custom_components/Button"

export default function Products() {

    const [products, setProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState(true)
    const [errorMsg, setErrorMsg] = useState("")
    const [keyword, setKeyword] = useState("")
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

        return () => {
            ignore = true
        }

    }, [search])

    function searchProduct() {
        setLoading(true)
        setSearch({ text: keyword.trim() })
    }

    async function deleteProduct(id: number) {

        if (!confirm("Are you sure you want to delete this product?")) return

        try {
            await axios.delete(`http://localhost:4000/products/${id}`)

            setProducts(current => current.filter(p => p.id !== id))

            setErrorMsg("")
        }
        catch (error) {

            const message = axios.isAxiosError(error)
                ? error.response?.data?.message
                : null

            setErrorMsg(message || "Failed to delete product")
        }
    }

    return (
        <main className="min-h-screen bg-linear-to-b from-sky-100 to-sky-50
            dark:from-slate-900 dark:to-slate-950">

            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">

                <div className="flex flex-wrap items-center justify-between gap-4 mb-7">

                    <h1 className="text-3xl sm:text-4xl font-bold text-brand-dark dark:text-sky-300">
                        Products
                    </h1>

                    <Link href="/products/new"
                        className="rounded-lg bg-brand-dark px-4 py-2.5 text-sm font-semibold
                        text-white shadow-sm hover:bg-sky-800
                        dark:bg-sky-400 dark:text-slate-950 dark:hover:bg-sky-300">

                        + Add Product

                    </Link>

                </div>

                <form className="flex gap-2 mb-7 bg-white shadow-sm p-3 rounded-2xl
                    dark:bg-slate-800"

                    onSubmit={(e) => {
                        e.preventDefault()
                        searchProduct()
                    }}>

                    <label htmlFor="search" className="sr-only">
                        Search products
                    </label>

                    <input type="search"
                        id="search"
                        placeholder="Search by product name"
                        className="min-w-0 flex-1 rounded-lg border border-sky-200 px-3 py-2
                        text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand
                        dark:border-slate-600 dark:bg-slate-900 dark:text-white
                        dark:placeholder:text-slate-400 dark:focus:ring-sky-400"

                        value={keyword}
                        onChange={(e) => setKeyword(e.target.value)}
                    />

                    <Button variant="primary" type="submit" disabled={loading}>
                        Search
                    </Button>

                </form>

                {!loading && errorMsg &&
                    <p role="alert"
                        className="mb-5 rounded-lg bg-red-100 text-red-800 p-4
                        dark:bg-red-950 dark:text-red-200">

                        {errorMsg}

                    </p>
                }

                {!loading && !errorMsg && products.length === 0 &&
                    <p className="text-center text-slate-600 py-10 dark:text-slate-300">
                        No products yet
                    </p>
                }

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                    aria-busy={loading}>

                    {loading ? (

                        [1, 2, 3, 4, 5, 6].map(n => (

                            <div key={n}
                                className="h-80 rounded-2xl bg-gray-200 animate-pulse
                                dark:bg-slate-800">
                            </div>

                        ))

                    ) : (

                        products.map(p => (

                            <div key={p.id} className="relative">

                                <ProductCard product={p}></ProductCard>

                                <div className="absolute bottom-5 right-5">

                                    <Button variant="danger"
                                        onClick={() => deleteProduct(p.id)}>

                                        Delete

                                    </Button>

                                </div>

                            </div>

                        ))

                    )}

                </div>

            </div>
        </main>
    )
}