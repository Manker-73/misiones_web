// src/app/puzzles/[slug]/error.tsx
'use client'; // un error boundary siempre es un Client Component

interface Props {
    error: unknown;
    retry: () => void;
}

export default function ErrorPuzzle({ error, retry }: Props) {
    // En producción Next oculta el mensaje real de los errores del servidor y deja solo un código (digest)
    const detalle = error instanceof Error ? error.message : null;

    return (
        <section role="alert" className="rounded-sticker border border-cube-red p-6">
            <h2 className="mb-2 text-xl font-bold text-cube-red">No se pudieron cargar los récords</h2>
            <p className="mb-4 text-ink-500 dark:text-ink-400">
                La API de la WCA no ha respondido. Puede ser un fallo temporal.
            </p>
            {detalle && <p className="mb-4 font-mono text-xs">{detalle}</p>}
            {/* retry vuelve a pedir los datos al servidor; reset solo volvería a pintar sin repetir el fetch */}
            <button type="button" onClick={retry} className="underline">
                Reintentar
            </button>
        </section>
    );
}
