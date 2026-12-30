"use client"

import { useState } from "react"
import axios from "axios"
import Button from "./Button"

export type ProductFormData = {
    name: string,
    description: string,
    price: string,
    stock: string,
    category: string,
    isActive: boolean
}

export function getErrors(error: unknown) {

    const message = axios.isAxiosError(error)
        ? error.response?.data?.message
        : null

    return Array.isArray(message)
        ? message
        : [message || "Request failed. Please try again."]
}

export default function ProductForm({ initialValues, submitData, errors, edit = false }: {
    initialValues: ProductFormData,
    submitData: (data: ProductFormData) => Promise<void>,
    errors: string[],
    edit?: boolean
}) {

    const [formData, setFormData] = useState(initialValues)
    const [saving, setSaving] = useState(false)

    const inputStyle = `mt-2 w-full rounded-lg border border-sky-200 bg-white
        px-3 py-2.5 font-normal text-slate-900 outline-none
        focus:ring-2 focus:ring-brand aria-[invalid=true]:border-red-500
        dark:border-slate-600 dark:bg-slate-900 dark:text-white
        dark:placeholder:text-slate-400 dark:focus:ring-sky-400
        dark:aria-[invalid=true]:border-red-400`

    function invalid(field: string) {
        return errors.some(message => message.startsWith(field + " "))
    }

    return (
        <main className="min-h-[calc(100dvh-4rem)] bg-linear-to-b from-sky-100 to-sky-50
            px-4 py-8 sm:py-12 dark:from-slate-900 dark:to-slate-950">

            <div className="mx-auto max-w-2xl">

                <h1 className="mb-6 text-3xl font-bold text-brand-dark
                    sm:text-4xl dark:text-sky-300">

                    {edit ? "Edit Product" : "Add Product"}

                </h1>

                <form className="space-y-6 rounded-2xl border border-sky-200 bg-white p-5
                    text-sm font-semibold text-slate-700 shadow-md sm:p-8
                    dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:scheme-dark"

                    onSubmit={async (e) => {
                        e.preventDefault()
                        setSaving(true)
                        await submitData(formData)
                        setSaving(false)
                    }}>

                    {errors.length > 0 &&
                        <div role="alert"
                            className="rounded-lg bg-red-100 p-4 text-red-800
                            dark:bg-red-950 dark:text-red-200">

                            {errors.map(message => (
                                <p key={message}>{message}</p>
                            ))}

                        </div>
                    }

                    <div className="grid gap-5 sm:grid-cols-2">

                        <label>
                            Product name

                            <input
                                type="text"
                                className={inputStyle}
                                placeholder="iPhone 15 Pro"
                                aria-invalid={invalid("name")}
                                value={formData.name}

                                onChange={e => setFormData({
                                    ...formData,
                                    name: e.target.value
                                })}
                            />
                        </label>

                        <label>
                            Category

                            <input
                                type="text"
                                className={inputStyle}
                                placeholder="Electronics"
                                aria-invalid={invalid("category")}
                                value={formData.category}

                                onChange={e => setFormData({
                                    ...formData,
                                    category: e.target.value
                                })}
                            />
                        </label>

                        <label>
                            Price ($)

                            <input
                                type="number"
                                step="any"
                                className={inputStyle}
                                placeholder="0.00"
                                aria-invalid={invalid("price")}
                                value={formData.price}

                                onChange={e => setFormData({
                                    ...formData,
                                    price: e.target.value
                                })}
                            />
                        </label>

                        <label>
                            Stock {!edit &&
                                <span className="font-normal">(optional)</span>
                            }

                            <input
                                type="number"
                                className={inputStyle}
                                placeholder="0"
                                aria-invalid={invalid("stock")}
                                value={formData.stock}

                                onChange={e => setFormData({
                                    ...formData,
                                    stock: e.target.value
                                })}
                            />
                        </label>

                        <label className="sm:col-span-2">

                            Description
                            <span className="font-normal"> (optional)</span>

                            <textarea
                                rows={3}
                                className={inputStyle}
                                placeholder="Describe the product"
                                aria-invalid={invalid("description")}
                                value={formData.description}

                                onChange={e => setFormData({
                                    ...formData,
                                    description: e.target.value
                                })}
                            />

                        </label>

                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3
                        border-t border-sky-100 pt-5 dark:border-slate-700">

                        <label className="flex cursor-pointer items-center gap-2">

                            <input
                                type="checkbox"
                                checked={formData.isActive}

                                className="size-4 accent-brand-dark focus:ring-2
                                focus:ring-brand dark:accent-sky-400 dark:focus:ring-sky-400"

                                onChange={e => setFormData({
                                    ...formData,
                                    isActive: e.target.checked
                                })}
                            />

                            Active

                        </label>

                        <Button variant="primary" type="submit" disabled={saving}>

                            {saving ? "Saving..." : edit ? "Save Changes" : "Add Product"}

                        </Button>

                    </div>

                </form>

            </div>
        </main>
    )
}