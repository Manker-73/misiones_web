// src/lib/scramble.ts
import type { ConfigScramble } from '@/types';

interface Movimiento {
    cara: string;
    eje: number;
}

const elegir = <T>(opciones: readonly T[]): T =>
    opciones[Math.floor(Math.random() * opciones.length)];

const esValido = (candidato: Movimiento, previos: Movimiento[]): boolean => {
    const anterior = previos.at(-1);
    const antepenultimo = previos.at(-2);

    // Dos giros seguidos de la misma cara se pueden juntar en uno: "R R'" no aporta nada
    if (anterior?.cara === candidato.cara) return false;

    // "R L R" equivale a "R2 L": las caras opuestas conmutan, así que tampoco vale
    if (anterior?.eje === candidato.eje && antepenultimo?.cara === candidato.cara) return false;

    return true;
};

// Scramble por movimientos aleatorios (no es un estado aleatorio como los oficiales de la WCA)
export const generarScramble = (config: ConfigScramble): string => {
    const movimientos: Movimiento[] = [];

    while (movimientos.length < config.longitud) {
        const eje = Math.floor(Math.random() * config.caras.length);
        const candidato: Movimiento = { cara: elegir(config.caras[eje]), eje };

        if (esValido(candidato, movimientos)) {
            movimientos.push(candidato);
        }
    }

    return movimientos
        .map((movimiento) => movimiento.cara + elegir(config.sufijos))
        .join(' ');
};
