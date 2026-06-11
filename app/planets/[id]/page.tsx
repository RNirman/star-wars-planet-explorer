import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPlanetById } from '../../services/planets';
import { Circle } from 'lucide-react';

export default async function PlanetDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const planet = await getPlanetById(id).catch(() => null);

    if (!planet) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-white text-slate-900">
            <section className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
                <Link href="/" className="text-sm font-semibold text-slate-900">
                    Back
                </Link>

                <article className="border border-slate-200 p-6">
                    <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Planet details</p>
                    <h1 className="mt-1 text-3xl font-semibold">{planet.name}</h1>

                    <dl className="mt-6 grid gap-3 md:grid-cols-2">
                        {[
                            ['Terrain', planet.terrain],
                            ['Climate', planet.climate],
                            ['Diameter', planet.diameter],
                            ['Population', planet.population],
                            ['Gravity', planet.gravity],
                        ].map(([label, value]) => (
                            <div key={label} className="border border-slate-200 p-4">
                                <dt className="text-xs tracking-[0.2em] text-slate-500">{label}</dt>
                                <dd className="mt-1 text-base font-semibold text-slate-900">{value}</dd>
                            </div>
                        ))}
                        {/* <div className="border border-slate-200 p-4">
                            <dt className="text-slate-500">Size</dt>
                            <dd className="font-medium">
                                {parseInt(planet.diameter) <= 10000 ? (
                                    <span><Circle className="mr-2 inline-block" />small</span>
                                ) : (
                                    <span><Circle className="mr-2 inline-block" />large</span>
                                )}
                            </dd>
                        </div> */}
                    </dl>
                </article>
            </section>
        </main>
    );
}
