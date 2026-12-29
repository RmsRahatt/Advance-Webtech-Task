import { Product } from "@/types/product"

export const products: Product[] = [
    {
        id: 1,
        name: "iPhone",
        description: "Apple",
        price: 1000,
        stock: 25,
        category: "Electronics",
        isActive: true,
        createdAt: "2026-01-01T10:00:00.000Z",
        updatedAt: "2026-01-01T10:00:00.000Z"
    },
    {
        id: 2,
        name: "MacBook",
        description: "laptop",
        price: 1100,
        stock: 8,
        category: "Electronics",
        isActive: true,
        createdAt: "2026-01-02T10:00:00.000Z",
        updatedAt: "2026-01-02T10:00:00.000Z"
    },
    {
        id: 3,
        name: "T-Shirt",
        description: null,
        price: 1200,
        stock: 50,
        category: "Clothing",
        isActive: true,
        createdAt: "2026-01-03T10:00:00.000Z",
        updatedAt: "2026-01-03T10:00:00.000Z"
    },
    {
        id: 4,
        name: "Jacket",
        description: "denim jacket",
        price: 1300,
        stock: 15,
        category: "Clothing",
        isActive: false,
        createdAt: "2026-01-04T10:00:00.000Z",
        updatedAt: "2026-01-04T10:00:00.000Z"
    },
    {
        id: 5,
        name: "Clean Code",
        description: "A handbook",
        price: 1400,
        stock: 40,
        category: "Books",
        isActive: true,
        createdAt: "2026-01-05T10:00:00.000Z",
        updatedAt: "2026-01-05T10:00:00.000Z"
    },
    {
        id: 6,
        name: "JavaScript Guide",
        description: "Beginner to advanced JS concepts",
        price: 1500,
        stock: 6,
        category: "Books",
        isActive: true,
        createdAt: "2026-01-06T10:00:00.000Z",
        updatedAt: "2026-01-06T10:00:00.000Z"
    }
]