"use client"

import { useEffect } from "react"
import Button from "./Button"

export default function ThemeToggle() {

    useEffect(() => {
        const theme = localStorage.getItem("theme")
        document.documentElement.classList.toggle("dark", theme === "dark")
    }, [])

    function changeTheme() {
        const isDark = document.documentElement.classList.toggle("dark")

        localStorage.setItem("theme", isDark ? "dark" : "light")
    }

    return (
        <Button type="button" variant="secondary" onClick={changeTheme}>
            <span className="dark:hidden">Dark Mode</span>
            <span className="hidden dark:inline">Light Mode</span>
        </Button>
    )
}