// src/components/BotonTema.tsx
'use client';

export default function BotonTema() {
    const alternarTema = (): void => {
        const esOscuro = document.documentElement.classList.toggle('dark');
        localStorage.setItem('tema', esOscuro ? 'dark' : 'light');
    };

    // El icono lo decide el CSS (dark:), así no hace falta estado ni hay desajuste al hidratar
    return (
        <button
            type="button"
            onClick={alternarTema}
            aria-label="Cambiar entre tema claro y oscuro"
            className="rounded-full border border-paper-200 px-3 py-1 text-sm transition hover:bg-paper-100 dark:border-ink-700 dark:hover:bg-ink-800"
        >
            <span className="dark:hidden">☾</span>
            <span className="hidden dark:inline">☀</span>
        </button>
    );
}
