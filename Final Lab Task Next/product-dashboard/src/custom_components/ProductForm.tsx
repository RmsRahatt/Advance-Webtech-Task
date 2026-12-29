"use client"

import { useState } from "react"

export type ProductFormData = {
    name: string,
    description: string,
    price: string,
    stock: string,
    category: string,
    isActive: boolean
}

export default function ProductForm({ initialValues, submitData }: {
    initialValues: ProductFormData,
    submitData: (data: ProductFormData) => Promise<void>
}) {

    const [formData, setFormData] = useState(initialValues)

    return (
        <form onSubmit={(e) => {
            e.preventDefault()
            submitData(formData)
        }}>

            <label htmlFor="name">Name: </label>
            <input type="text" id="name" className="border"
                value={formData.name}
                onChange={(e) => setFormData({
                    ...formData, name: e.target.value
                })} />

            <br />

            <label htmlFor="description">Description: </label>
            <input type="text" id="description" className="border"
                value={formData.description}
                onChange={(e) => setFormData({
                    ...formData, description: e.target.value
                })} />

            <br />

            <label htmlFor="price">Price: </label>
            <input type="number" id="price" step="any" className="border"
                value={formData.price}
                onChange={(e) => setFormData({
                    ...formData, price: e.target.value
                })} />

            <br />

            <label htmlFor="stock">Stock: </label>
            <input type="number" id="stock" className="border"
                value={formData.stock}
                onChange={(e) => setFormData({
                    ...formData, stock: e.target.value
                })} />

            <br />

            <label htmlFor="category">Category: </label>
            <input type="text" id="category" className="border"
                value={formData.category}
                onChange={(e) => setFormData({
                    ...formData, category: e.target.value
                })} />

            <br />

            <label htmlFor="isActive">Active: </label>
            <input type="checkbox" id="isActive"
                checked={formData.isActive}
                onChange={(e) => setFormData({
                    ...formData, isActive: e.target.checked
                })} />

            <br />

            <button type="submit" className="bg-blue-700 text-white p-2">
                Submit
            </button>

        </form>
    )
}