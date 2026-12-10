// src/data/puzzles.ts
import type { Puzzle } from '@/types';

const SUFIJOS_CUBO = ['', "'", '2'] as const;
const SUFIJOS_PUNTA = ['', "'"] as const;

export const PUZZLES: readonly Puzzle[] = [
    {
        slug: '2x2',
        nombre: '2x2x2 Cube',
        eventoWca: '222',
        descripcion: 'El cubo de bolsillo: solo esquinas, ideal para empezar.',
        caras: [['R'], ['U'], ['F']],
        sufijos: SUFIJOS_CUBO,
        longitudScramble: 10,
        colorAcento: 'bg-cube-yellow'
    },
    {
        slug: '3x3',
        nombre: '3x3x3 Cube',
        eventoWca: '333',
        descripcion: 'El cubo de Rubik clásico y la prueba estrella de la WCA.',
        caras: [['R', 'L'], ['U', 'D'], ['F', 'B']],
        sufijos: SUFIJOS_CUBO,
        longitudScramble: 20,
        colorAcento: 'bg-cube-red'
    },
    {
        slug: '4x4',
        nombre: '4x4x4 Cube',
        eventoWca: '444',
        descripcion: 'Sin centros fijos: hay que reducirlo a un 3x3 y resolver paridades.',
        caras: [['R', 'L', 'Rw'], ['U', 'D', 'Uw'], ['F', 'B', 'Fw']],
        sufijos: SUFIJOS_CUBO,
        longitudScramble: 40,
        colorAcento: 'bg-cube-blue'
    },
    {
        slug: '5x5',
        nombre: '5x5x5 Cube',
        eventoWca: '555',
        descripcion: 'Centros fijos otra vez, pero muchas más piezas que emparejar.',
        caras: [['R', 'L', 'Rw', 'Lw'], ['U', 'D', 'Uw', 'Dw'], ['F', 'B', 'Fw', 'Bw']],
        sufijos: SUFIJOS_CUBO,
        longitudScramble: 60,
        colorAcento: 'bg-cube-green'
    },
    {
        slug: 'pyraminx',
        nombre: 'Pyraminx',
        eventoWca: 'pyram',
        descripcion: 'Tetraedro de cuatro caras: se gira en tercios de vuelta.',
        caras: [['U'], ['L'], ['R'], ['B']],
        sufijos: SUFIJOS_PUNTA,
        longitudScramble: 10,
        colorAcento: 'bg-cube-orange'
    },
    {
        slug: 'skewb',
        nombre: 'Skewb',
        eventoWca: 'skewb',
        descripcion: 'Un cubo que gira en diagonal, alrededor de sus esquinas.',
        caras: [['R'], ['L'], ['U'], ['B']],
        sufijos: SUFIJOS_PUNTA,
        longitudScramble: 9,
        colorAcento: 'bg-cube-white'
    }
];

export const buscarPuzzle = (slug: string): Puzzle | undefined =>
    PUZZLES.find((puzzle) => puzzle.slug === slug);
