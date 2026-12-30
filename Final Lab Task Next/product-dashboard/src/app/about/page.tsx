export default function About() {

    return (
        <main className="min-h-[calc(100dvh-4rem)] bg-linear-to-b
            from-sky-100 to-sky-50 dark:from-slate-900 dark:to-slate-950
            px-4 py-12 sm:py-20">

            <section className="mx-auto max-w-2xl rounded-2xl border-t-4
                border-brand bg-white p-6 shadow-md sm:p-10
                dark:border-sky-400 dark:bg-slate-800">

                <h1 className="text-3xl font-bold text-brand-dark
                    sm:text-4xl dark:text-sky-300">

                    About Product Inventory

                </h1>

                <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">

                    Use this dashboard to find products by name or category,
                    update prices and track stock levels.

                </p>

                <dl className="mt-8 grid gap-5 rounded-xl bg-sky-50
                    p-5 sm:grid-cols-2 dark:bg-slate-900">

                    <div>

                        <dt className="text-sm text-slate-600 dark:text-slate-300">
                            Name
                        </dt>

                        <dd className="mt-1 text-lg font-semibold
                            text-brand-dark dark:text-sky-300">

                            Rahat

                        </dd>

                    </div>

                    <div>

                        <dt className="text-sm text-slate-600 dark:text-slate-300">
                            Student ID
                        </dt>

                        <dd className="mt-1 text-lg font-semibold
                            text-brand-dark dark:text-sky-300">

                            23-55028-3

                        </dd>

                    </div>

                </dl>

            </section>

        </main>
    )
}