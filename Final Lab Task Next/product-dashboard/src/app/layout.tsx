import type { Metadata } from "next"
import "./globals.css"
import Navbar from "@/custom_components/Navbar"

export const metadata: Metadata = {
    title: "Product Inventory",
    description: "Product Inventory Management System"
}

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html lang="en">
            <body>
                <Navbar></Navbar>
                {children}
            </body>
        </html>
    )
}