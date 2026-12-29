"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import { Product } from "@/types/product"
import ProductCard from "@/custom_components/ProductCard"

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

    return (
        <>
            <h1>Products</h1>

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

            {!loading && errorMsg && <p>{errorMsg}</p>}

            {!loading && !errorMsg && products.length === 0 &&
                <p>No products yet</p>
            }

            {!loading && !errorMsg &&
                <div className="grid grid-cols-3 gap-4">
                    {
                        products.map((p) => (
                            <ProductCard key={p.id} product={p}></ProductCard>
                        ))
                    }
                </div>
            }
        </>
    )
}