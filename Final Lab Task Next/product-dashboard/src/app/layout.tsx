import type { Metadata } from "next"
import Navbar from "@/custom_components/Navbar"
import "./globals.css"

export const metadata: Metadata = {
    title: "Product Inventory",
    description: "Manage products, prices and stock levels."
}

export default function RootLayout({ children }: {
    children: React.ReactNode
}) {
    return (
        <html lang="en" suppressHydrationWarning>

            <body className="min-h-screen bg-sky-50 antialiased dark:bg-slate-950">

                <Navbar />

                {children}

            </body>

        </html>
    )
}