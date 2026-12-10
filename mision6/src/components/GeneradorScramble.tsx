// src/components/GeneradorScramble.tsx
'use client';

import { useState } from 'react';

interface Props {
    slug: string;
}

interface RespuestaScramble {
    scramble?: string;
    error?: string;
}

export default function GeneradorScramble({ slug }: Props) {
    const [scramble, setScramble] = useState<string | null>(null);
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const pedirScramble = async (): Promise<void> => {
        setCargando(true);
        setError(null);

        try {
            const respuesta = await fetch(`/api/scramble?puzzle=${encodeURIComponent(slug)}`);
            const datos: RespuestaScramble = await respuesta.json();

            if (!respuesta.ok || !datos.scramble) {
                throw new Error(datos.error ?? `Error HTTP ${respuesta.status}`);
            }
            setScramble(datos.scramble);
        } catch (e) {
            setError(e instanceof Error ? e.message : 'No se pudo generar el scramble.');
        } finally {
            setCargando(false);
        }
    };

    return (
        <section className="rounded-sticker border border-paper-200 p-5 dark:border-ink-800">
            <h2 className="mb-3 text-lg font-bold">Scramble</h2>

            <p className="mb-4 min-h-12 font-mono text-sm leading-relaxed">
                {scramble ?? 'Pulsa el botón para generar un scramble.'}
            </p>

            {error && (
                <p role="alert" className="mb-4 text-sm text-cube-red">
                    {error}
                </p>
            )}

            <button
                type="button"
                onClick={pedirScramble}
                disabled={cargando}
                className="rounded-full bg-ink-900 px-4 py-2 text-sm font-medium text-paper-50 transition hover:bg-ink-700 disabled:opacity-50 dark:bg-cube-yellow dark:text-ink-950 dark:hover:bg-cube-white"
            >
                {cargando ? 'Generando…' : 'Nuevo scramble'}
            </button>
        </section>
    );
}
