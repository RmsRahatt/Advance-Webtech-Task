import axios from "axios"
import { Product } from "@/types/product"
import RenderInfo from "@/custom_components/RenderInfo"

export const dynamic = "force-dynamic"

export default async function SSR() {

    let products: Product[] = []

    try {
        const response = await axios.get("http://localhost:4000/products")

        products = response.data.data
    }
    catch {
        return (
            <p className="text-red-500">
                Failed to load products
            </p>
        )
    }

    return (
        <main className="mx-auto max-w-2xl p-6 dark:text-white">

            <h1 className="text-2xl font-bold">
                Server-Side Rendering
            </h1>

            <RenderInfo label="Server time" />

            <ul className="mt-4 list-disc pl-5">

                {products.map(p => (
                    <li key={p.id}>{p.name}</li>
                ))}

            </ul>

        </main>
    )
}