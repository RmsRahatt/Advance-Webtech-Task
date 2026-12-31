export default function RenderInfo({ label }: { label: string }) {

    const time = new Date().toLocaleTimeString("en-US", {
        timeZone: "Asia/Dhaka"
    })

    return (
        <p className="text-sky-700 dark:text-sky-300">
            {label}: {time}
        </p>
    )
}