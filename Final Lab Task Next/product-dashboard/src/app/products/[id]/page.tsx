import { Product } from "@/types/product"
import Link from "next/link"
import axios from "axios"
import PriceStockForm from "@/custom_components/PriceStockForm"
import ToggleActive from "@/custom_components/ToggleActive"

export default async function ProductDetails({ params }: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params

    let product: Product

    try {
        const response = await axios.get(`http://localhost:4000/products/${id}`)
        product = response.data.data
    }
    catch (error) {
        if (axios.isAxiosError(error)) {
            return <p>{error.response?.data?.message ?? "Failed to load product"}</p>
        }

        return <p>Failed to load product</p>
    }

    return (
        <>
            <h1>Product Details</h1>

            <p>ID: {product.id}</p>
            <p>Name: {product.name}</p>
            <p>Description: {product.description ?? "No description"}</p>
            <p>Price: {product.price}</p>
            <p>Stock: {product.stock}</p>
            <p>Category: {product.category}</p>

            <ToggleActive product={product}></ToggleActive>

            <p>Created At: {product.createdAt}</p>
            <p>Updated At: {product.updatedAt}</p>

            <PriceStockForm product={product}></PriceStockForm>

            <Link href={`/products/${product.id}/edit`} className="text-blue-600 hover:underline">
                Edit
            </Link>

            <br />

            <Link href="/products" className="text-blue-600 hover:underline">
                Back to products
            </Link>
        </>
    )
}