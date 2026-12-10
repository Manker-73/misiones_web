// src/app/puzzles/page.tsx
import Link from 'next/link';
import { PUZZLES } from '@/data/puzzles';

export default function PaginaPuzzles() {
    return (
        <>
            <h1 className="mb-6 text-3xl font-bold">Puzzles</h1>

            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {PUZZLES.map((puzzle) => (
                    <li key={puzzle.slug}>
                        <Link
                            href={`/puzzles/${puzzle.slug}`}
                            className="block h-full rounded-sticker border border-paper-200 p-5 transition hover:-translate-y-0.5 hover:shadow-lg dark:border-ink-800"
                        >
                            <span className={`mb-3 block h-2 w-10 rounded-full ${puzzle.colorAcento}`} aria-hidden="true" />
                            <h2 className="mb-1 font-bold">{puzzle.nombre}</h2>
                            <p className="text-sm text-ink-500 dark:text-ink-400">{puzzle.descripcion}</p>
                        </Link>
                    </li>
                ))}
            </ul>
        </>
    );
}
