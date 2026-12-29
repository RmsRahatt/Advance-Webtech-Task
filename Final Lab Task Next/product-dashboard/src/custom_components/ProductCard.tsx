import { Product } from "@/types/product"
import styles from "./ProductCard.module.css"
import Link from "next/link"
import ToggleActive from "./ToggleActive"

export default function ProductCard({ product }: {
    product: Product
}) {
    return (
        <div className={styles.card}>
            <h2>{product.name}</h2>

            <p>Category: 
                <Link href={`/products/category/${encodeURIComponent(product.category)}`}
                    className="text-blue-600 hover:underline">
                    {product.category}
                </Link>
            </p>

            <p>Price: {product.price}</p>
            <p>Stock: {product.stock}</p>
            <p>Description: {product.description ?? "No description"}</p>

            <ToggleActive product={product}></ToggleActive>

            <Link href={`/products/${product.id}`} className="text-blue-600 hover:underline">
                View details
            </Link>
        </div>
    )
}