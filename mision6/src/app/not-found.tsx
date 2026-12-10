// src/app/not-found.tsx
import Link from 'next/link';

export default function NotFound() {
    return (
        <section className="py-20 text-center">
            <h1 className="mb-2 text-3xl font-bold">404 · Página no encontrada</h1>
            <p className="mb-6 text-ink-500 dark:text-ink-400">Esta ruta no existe.</p>
            <Link href="/" className="underline">
                Volver al inicio
            </Link>
        </section>
    );
}
