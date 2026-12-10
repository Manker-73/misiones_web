// src/app/page.tsx
import Link from 'next/link';

const PEGATINAS = [
    'bg-cube-red', 'bg-cube-blue', 'bg-cube-yellow',
    'bg-cube-green', 'bg-cube-white', 'bg-cube-orange',
    'bg-cube-yellow', 'bg-cube-red', 'bg-cube-blue'
];

export default function Home() {
    return (
        <section className="flex flex-col items-center gap-10 py-10 text-center md:flex-row md:text-left">
            <div className="flex-1">
                <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl">
                    Todos tus puzzles, un scramble a un clic
                </h1>
                <p className="mb-8 text-lg text-ink-500 dark:text-ink-400">
                    Consulta los puzzles de la WCA, genera scrambles al momento y mira los récords mundiales
                    actuales de cada categoría.
                </p>
                <Link
                    href="/puzzles"
                    className="inline-block rounded-full bg-ink-900 px-6 py-3 font-medium text-paper-50 transition hover:bg-ink-700 dark:bg-cube-yellow dark:text-ink-950 dark:hover:bg-cube-white"
                >
                    Ver puzzles
                </Link>
            </div>

            <div className="grid size-48 grid-cols-3 gap-1.5 rounded-xl bg-ink-950 p-2" aria-hidden="true">
                {PEGATINAS.map((color, i) => (
                    <span key={i} className={`rounded-sticker ${color}`} />
                ))}
            </div>
        </section>
    );
}
