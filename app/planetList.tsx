'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { extractPlanetId, getPlanets } from './services/planets';
import { Planet } from './types';

export default function PlanetList() {
    const [planets, setPlanets] = useState<Planet[]>([]);
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);
    const [hasNext, setHasNext] = useState(false);
    const [hasPrevious, setHasPrevious] = useState(false);

    useEffect(() => {
        let active = true;

        async function loadPlanets() {
            setLoading(true);

            try {
                const data = await getPlanets(page, search);

                if (!active) return;

                setPlanets(data.results);
                setHasNext(Boolean(data.next));
                setHasPrevious(Boolean(data.previous));
            } catch (error) {
                console.error(error);
                if (active) {
                    setPlanets([]);
                }
            } finally {
                if (active) setLoading(false);
            }
        }

        loadPlanets();

        return () => {
            active = false;
        };
    }, [page, search]);


    return (
        <section className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-8 text-slate-900 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4 border-b border-slate-200 pb-6">
                <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Star Wars explorer</p>
                    <h1 className="mt-1 text-3xl font-semibold">Planets</h1>
                </div>

                <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                    <label className="flex w-full items-center gap-3 border border-slate-200 px-3 py-2 lg:max-w-xl">
                        <span className="text-sm text-slate-500">Search</span>
                        <input
                            type="search"
                            value={search}
                            onChange={(event) => {
                                setSearch(event.target.value);
                                setPage(1);
                            }}
                            placeholder="Type a planet name"
                            className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
                        />
                    </label>

                </div>
            </div>

            {loading ? (
                <div className="border border-slate-200 p-6 text-center text-slate-500">Loading planets</div>
            ) : (
                <>
                    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                        {planets.map((planet) => {
                            const id = extractPlanetId(planet.url);
                            return (
                                <article key={planet.name} className="border border-slate-200 p-4">
                                    <div className="flex items-start justify-between gap-3">
                                        <div>
                                            <h2 className="text-xl font-semibold">{planet.name}</h2>
                                        </div>
                                    </div>

                                    <dl className="mt-4 space-y-2 text-sm text-slate-700">
                                        <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-1">
                                            <dt className="text-slate-500">Terrain</dt>
                                            <dd className="font-medium">{planet.terrain}</dd>
                                        </div>
                                        <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-1">
                                            <dt className="text-slate-500">Diameter</dt>
                                            <dd className="font-medium">{planet.diameter}</dd>
                                        </div>
                                        <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-1">
                                            <dt className="text-slate-500">Population</dt>
                                            <dd className="font-medium">{planet.population}</dd>
                                        </div>
                                        <div className="flex items-center justify-between gap-4">
                                            <dt className="text-slate-500">Terrain</dt>
                                            <dd className="font-medium">{planet.terrain}</dd>
                                        </div>
                                        
                                    </dl>

                                    {id ? (
                                        <Link
                                            href={`/planets/${id}`}
                                            className="mt-4 inline-flex items-center text-sm font-semibold text-slate-900 underline underline-offset-4"
                                        >
                                            View details
                                        </Link>
                                    ) : null}
                                </article>
                            );
                        })}
                    </div>

                    <nav className="flex flex-col gap-3 border border-slate-200 p-3 text-sm sm:flex-row sm:items-center sm:justify-between">
                        <button
                            type="button"
                            onClick={() => setPage((current) => Math.max(1, current - 1))}
                            disabled={!hasPrevious}
                            className="rounded-l-none border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 white:text-slate-100"
                        >
                            Previous
                        </button>

                        <button
                            type="button"
                            onClick={() => setPage((current) => current + 1)}
                            disabled={!hasNext}
                            className="rounded-l-none border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 white:text-slate-100"
                        >
                            Next
                        </button>
                    </nav>
                </>
            )}
        </section>
    );
}
