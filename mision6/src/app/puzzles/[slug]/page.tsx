// src/app/puzzles/[slug]/page.tsx
import { notFound } from 'next/navigation';
import GeneradorScramble from '@/components/GeneradorScramble';
import { buscarPuzzle } from '@/data/puzzles';
import { obtenerRecords } from '@/lib/wca';

interface Props {
    params: Promise<{ slug: string }>;
}

// Server Component: se ejecuta en el servidor, así que puede ser async y hacer fetch directamente
export default async function PaginaPuzzle({ params }: Props) {
    const { slug } = await params;

    const puzzle = buscarPuzzle(slug);
    if (!puzzle) {
        notFound(); // corta el renderizado y muestra ./not-found.tsx con un 404
    }

    // Si la API falla, obtenerRecords lanza un error y lo recoge ./error.tsx
    // Si el puzzle no es prueba oficial de la WCA, no hay nada que pedir
    const records = puzzle.eventoWca ? await obtenerRecords(puzzle.eventoWca) : null;

    return (
        <article className="flex flex-col gap-8">
            <header>
                <span className={`mb-3 block h-2 w-16 rounded-full ${puzzle.colorAcento}`} aria-hidden="true" />
                <h1 className="mb-2 text-3xl font-bold">{puzzle.nombre}</h1>
                <p className="text-ink-500 dark:text-ink-400">{puzzle.descripcion}</p>
            </header>

            <section>
                <h2 className="mb-3 text-lg font-bold">Récords mundiales</h2>
                {records ? (
                    <dl className="grid gap-4 sm:grid-cols-2">
                        {records.map((record) => (
                            <div key={record.tipo} className="rounded-sticker bg-paper-100 p-5 dark:bg-ink-900">
                                <dt className="text-sm uppercase tracking-wide text-ink-500 dark:text-ink-400">
                                    {record.tipo === 'single' ? 'Single' : 'Average'}
                                </dt>
                                <dd className="font-mono text-3xl font-bold">{record.tiempo}</dd>
                                <dd className="text-sm">
                                    <a
                                        href={`https://www.worldcubeassociation.org/persons/${record.personId}`}
                                        className="underline"
                                    >
                                        {record.personId}
                                    </a>
                                </dd>
                            </div>
                        ))}
                    </dl>
                ) : (
                    <p className="text-ink-500 dark:text-ink-400">
                        Todavía no es prueba oficial de la WCA, así que no tiene récords mundiales.
                    </p>
                )}
            </section>

            {puzzle.scramble ? (
                <GeneradorScramble slug={puzzle.slug} />
            ) : (
                <p className="text-ink-500 dark:text-ink-400">
                    Todavía no hay generador de scrambles para este puzzle.
                </p>
            )}
        </article>
    );
}
