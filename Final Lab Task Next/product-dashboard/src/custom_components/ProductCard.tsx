import Link from "next/link"
import { Product } from "@/types/product"
import styles from "./ProductCard.module.css"

export default function ProductCard({ product }: { product: Product }) {
    return (
        <div className={styles.card}>
            <h2 className={styles.title}>{product.name}</h2>
            <p className={styles.text}>Category: {product.category}</p>
            <p className={styles.text}>Price: ${product.price}</p>
            <p className={styles.text}>Stock: {product.stock}</p>
            <p className={styles.muted}>
                {product.description ? product.description : "No description"}
            </p>
            <p className={styles.text}>
                Status: {product.isActive ? "Active" : "Inactive"}
            </p>
            <Link href={`/products/${product.id}`} className={styles.link}>
                View details
            </Link>
        </div>
    )
}