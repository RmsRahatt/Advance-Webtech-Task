import axios from "axios"
import { Product } from "@/types/product"
import ProductCard from "@/custom_components/ProductCard"

export default async function Category({ params }: {
    params: Promise<{ category: string }>
}) {
    const { category } = await params

    const categoryName = decodeURIComponent(category)

    let products: Product[]

    try {
        const response = await axios.get(
            `http://localhost:4000/products/category/${encodeURIComponent(categoryName)}`
        )

        products = response.data.data
    }
    catch {
        return <p>Failed to load products</p>
    }

    return (
        <>
            <h1>Category: {categoryName}</h1>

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