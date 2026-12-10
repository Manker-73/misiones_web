// src/app/puzzles/[slug]/not-found.tsx
import Link from 'next/link';

// Solo se muestra cuando page.tsx llama a notFound()
export default function PuzzleNoEncontrado() {
    return (
        <section className="py-10">
            <h1 className="mb-2 text-2xl font-bold">Ese puzzle no existe</h1>
            <p className="mb-6 text-ink-500 dark:text-ink-400">
                Elige uno del menú o vuelve al catálogo completo.
            </p>
            <Link href="/puzzles" className="underline">
                Ver todos los puzzles
            </Link>
        </section>
    );
}
