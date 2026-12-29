import { products } from "@/data/products"

export default function Home() {

    const totalProducts = products.length
    const activeProducts = products.filter(p => p.isActive).length

    let totalStock = 0

    for (const p of products) {
        totalStock += p.stock
    }

    return (
        <>
            <h1>Product Inventory</h1>
            <p>Manage your products easily</p>

            <p>Total Products: {totalProducts}</p>
            <p>Active Products: {activeProducts}</p>
            <p>Total Stock: {totalStock}</p>
        </>
    )
}