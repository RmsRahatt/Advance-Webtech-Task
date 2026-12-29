import type { Metadata } from "next"
import "./globals.css"
import Navbar from "@/custom_components/Navbar"

export const metadata: Metadata = {
    title: "Product Dashboard",
    description: "Next.js Product Dashboard App"
}

export default function RootLayout({
    children
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en">
            <body>
                <Navbar />
                <main className="p-6">{children}</main>
            </body>
        </html>
    )
}