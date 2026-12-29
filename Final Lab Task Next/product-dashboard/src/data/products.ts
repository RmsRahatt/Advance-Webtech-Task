import { Product } from "@/types/product"

export const products: Product[] = [
    {
        id: 1,
        name: "iPhone 15 Pro",
        description: "Apple smartphone",
        price: 1099.99,
        stock: 30,
        category: "Electronics",
        isActive: true,
        createdAt: "2026-01-01",
        updatedAt: "2026-01-01"
    },
    {
        id: 2,
        name: "Samsung Galaxy S24",
        description: "Samsung smartphone",
        price: 899.99,
        stock: 20,
        category: "Electronics",
        isActive: true,
        createdAt: "2026-01-02",
        updatedAt: "2026-01-02"
    },
    {
        id: 3,
        name: "T-Shirt",
        description: "Cotton t-shirt",
        price: 15.99,
        stock: 50,
        category: "Clothing",
        isActive: true,
        createdAt: "2026-01-03",
        updatedAt: "2026-01-03"
    },
    {
        id: 4,
        name: "Jeans",
        description: "Blue denim jeans",
        price: 29.99,
        stock: 8,
        category: "Clothing",
        isActive: false,
        createdAt: "2026-01-04",
        updatedAt: "2026-01-04"
    },
    {
        id: 5,
        name: "JavaScript Book",
        description: "JavaScript for beginners",
        price: 25.99,
        stock: 15,
        category: "Books",
        isActive: true,
        createdAt: "2026-01-05",
        updatedAt: "2026-01-05"
    },
    {
        id: 6,
        name: "TypeScript Book",
        description: null,
        price: 35.99,
        stock: 5,
        category: "Books",
        isActive: true,
        createdAt: "2026-01-06",
        updatedAt: "2026-01-06"
    }
]