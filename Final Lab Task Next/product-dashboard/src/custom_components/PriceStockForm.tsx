"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import axios from "axios"
import { Product } from "@/types/product"
import { getErrors } from "./ProductForm"
import Button from "./Button"

export default function PriceStockForm({ product }: {
    product: Product
}) {

    const router = useRouter()

    const [price, setPrice] = useState(String(product.price))
    const [stock, setStock] = useState(String(product.stock))
    const [errors, setErrors] = useState<string[]>([])
    const [saving, setSaving] = useState(false)

    const inputStyle = `mt-2 w-full rounded-lg border border-sky-200
        bg-white px-3 py-2.5 font-normal text-slate-900
        outline-none focus:ring-2 focus:ring-brand
        aria-[invalid=true]:border-red-500
        dark:bg-slate-900 dark:text-white dark:border-slate-600
        dark:focus:ring-sky-400 dark:aria-[invalid=true]:border-red-400`

    async function updateProduct() {

        setSaving(true)
        setErrors([])

        try {
            await axios.patch(
                `http://localhost:4000/products/${product.id}`,
                {
                    price: Number(price),
                    stock: Number(stock)
                }
            )

            router.refresh()
        }
        catch (error) {
            setErrors(getErrors(error))
        }
        finally {
            setSaving(false)
        }
    }

    return (
        <form className="rounded-2xl border border-sky-200
            bg-white p-6 shadow-md sm:p-8 lg:col-span-2
            dark:bg-slate-800 dark:border-slate-700 dark:scheme-dark"

            onSubmit={e => {
                e.preventDefault()
                updateProduct()
            }}>

            <h2 className="mb-5 text-xl font-bold text-brand-dark
                dark:text-sky-300">

                Update price &amp; stock

            </h2>

            {errors.length > 0 &&

                <div role="alert"
                    className="mb-5 rounded-lg bg-red-100 p-3
                    text-sm text-red-800 dark:bg-red-950 dark:text-red-200">

                    {errors.map(message => (
                        <p key={message}>{message}</p>
                    ))}

                </div>
            }

            <div className="mb-6 grid gap-5 text-sm font-semibold
                text-slate-700 sm:grid-cols-2 lg:grid-cols-1
                dark:text-slate-200">

                <label>
                    Price ($)

                    <input
                        type="number"
                        step="any"
                        required
                        className={inputStyle}
                        value={price}
                        onChange={e => setPrice(e.target.value)}
                        aria-invalid={errors.some(msg =>
                            msg.startsWith("price ")
                        )}
                    />

                </label>

                <label>
                    Stock

                    <input
                        type="number"
                        required
                        className={inputStyle}
                        value={stock}
                        onChange={e => setStock(e.target.value)}
                        aria-invalid={errors.some(msg =>
                            msg.startsWith("stock ")
                        )}
                    />

                </label>

            </div>

            <div className="grid">

                <Button type="submit" variant="primary" disabled={saving}>
                    {saving ? "Updating..." : "Update"}
                </Button>

            </div>

        </form>
    )
}