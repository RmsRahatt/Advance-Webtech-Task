export default function About() {
    return (
        <main className="min-h-screen bg-linear-to-b from-sky-100 to-sky-50 px-4 py-12 sm:py-20">

            <section className="mx-auto max-w-2xl rounded-2xl border-t-4 border-brand
                bg-white p-6 shadow-md sm:p-10">

                <h1 className="text-3xl font-bold text-brand-dark sm:text-4xl">
                    About Product Inventory
                </h1>

                <p className="mt-4 leading-7 text-slate-600">
                    Use this dashboard to find products by name or category,
                    update prices and track stock levels.
                </p>

                <dl className="mt-8 grid gap-5 rounded-xl bg-sky-50 p-5 sm:grid-cols-2">

                    <div>
                        <dt className="text-sm text-slate-600">
                            Name
                        </dt>

                        <dd className="mt-1 text-lg font-semibold text-brand-dark">
                            Rahat
                        </dd>
                    </div>

                    <div>
                        <dt className="text-sm text-slate-600">
                            Student ID
                        </dt>

                        <dd className="mt-1 text-lg font-semibold text-brand-dark">
                            23-55028-3
                        </dd>
                    </div>

                </dl>

            </section>
        </main>
    )
}