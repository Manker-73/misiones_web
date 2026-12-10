// src/app/puzzles/layout.tsx
import Link from 'next/link';
import { PUZZLES } from '@/data/puzzles';

// Layout anidado: envuelve /puzzles y /puzzles/[slug]. Al navegar entre puzzles
// solo cambia {children}; este menú se conserva y no se vuelve a renderizar
export default function PuzzlesLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <div className="flex flex-col gap-8 md:flex-row">
            <aside className="md:w-48 md:shrink-0">
                <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-ink-500 dark:text-ink-400">
                    WCA Puzzles
                </h2>
                <nav>
                    <ul className="flex flex-wrap gap-2 md:flex-col">
                        {PUZZLES.map((puzzle) => (
                            <li key={puzzle.slug}>
                                <Link
                                    href={`/puzzles/${puzzle.slug}`}
                                    className="flex items-center gap-2 rounded-sticker px-2 py-1 hover:bg-paper-100 dark:hover:bg-ink-800"
                                >
                                    <span className={`size-3 rounded-sm ${puzzle.colorAcento}`} aria-hidden="true" />
                                    {puzzle.nombre}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            </aside>

            <div className="flex-1">{children}</div>
        </div>
    );
}
