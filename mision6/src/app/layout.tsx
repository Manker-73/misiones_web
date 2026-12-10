// src/app/layout.tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import Script from 'next/script';
import { JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import BotonTema from '@/components/BotonTema';
import './globals.css';

const spaceGrotesk = Space_Grotesk({ variable: '--font-space-grotesk', subsets: ['latin'] });
const jetbrainsMono = JetBrains_Mono({ variable: '--font-jetbrains-mono', subsets: ['latin'] });

export const metadata: Metadata = {
    title: 'Cubo Solver Hub',
    description: 'Catálogo de puzzles de velocidad con scrambles y récords mundiales de la WCA.'
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        // Oscuro por defecto. El script cambia la clase antes de hidratar si el usuario eligió claro,
        // por eso React vería una diferencia en <html> y hay que silenciar ese aviso
        <html
            lang="es"
            className={`dark ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
            suppressHydrationWarning
        >
            <body className="flex min-h-screen flex-col bg-paper-50 font-display text-ink-900 antialiased dark:bg-ink-950 dark:text-paper-100">
                <Script id="tema-inicial" strategy="beforeInteractive">
                    {`try { if (localStorage.getItem('tema') === 'light') document.documentElement.classList.remove('dark'); } catch {}`}
                </Script>

                <header className="border-b border-paper-200 dark:border-ink-800">
                    <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3">
                        <Link href="/" className="font-bold">
                            Cubo Solver Hub
                        </Link>
                        <nav className="flex items-center gap-4 text-sm">
                            <Link href="/puzzles" className="hover:underline">
                                Puzzles
                            </Link>
                            <BotonTema />
                        </nav>
                    </div>
                </header>

                <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10">{children}</main>

                <footer className="border-t border-paper-200 py-6 text-center text-sm text-ink-500 dark:border-ink-800 dark:text-ink-400">
                    Récords obtenidos de la WCA ·{' '}
                    <a href="https://manker-73.github.io/Cubo-solver/" className="underline">
                        Cubo Solver
                    </a>
                </footer>
            </body>
        </html>
    );
}
