"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import Button from "./Button"
import ThemeToggle from "./ThemeToggle"

const links = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: "Rendering", href: "/rendering" },
    { name: "About", href: "/about" },
    { name: "Help", href: "/help" }
]

export default function Navbar() {

    const pathname = usePathname()
    const [open, setOpen] = useState(false)

    return (
        <nav className="bg-sky-400 text-sky-950 shadow-md
            dark:bg-slate-900 dark:text-sky-100">

            <div className="mx-auto flex max-w-6xl flex-wrap items-center
                justify-between gap-4 px-4 py-3 sm:px-6">

                <div className="md:hidden">

                    <Button type="button"
                        variant="secondary"
                        aria-expanded={open}
                        aria-controls="nav-links"
                        onClick={() => setOpen(!open)}>

                        {open ? "Close" : "Menu"}

                    </Button>

                </div>

                <div id="nav-links"
                    className={`${open ? "flex" : "hidden"} order-last w-full flex-col gap-2
                        md:order-first md:flex md:w-auto md:flex-row md:gap-6`}>

                    {links.map(link => {

                        const active = pathname === link.href ||
                            pathname.startsWith(link.href + "/")

                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                prefetch={link.href === "/help" ? false : null}
                                onClick={() => setOpen(false)}
                                aria-current={pathname === link.href ? "page" : undefined}

                                className={`py-2 font-semibold underline-offset-4 hover:underline
                                    ${active ? "underline decoration-2 dark:text-sky-300" : ""}`}>

                                {link.name}

                            </Link>
                        )
                    })}

                </div>

                <ThemeToggle />

            </div>

        </nav>
    )
}