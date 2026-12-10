// src/data/puzzles.ts
import type { Puzzle } from '@/types';

const SUFIJOS_CUBO = ['', "'", '2'] as const;
const SUFIJOS_PUNTA = ['', "'"] as const;

export const PUZZLES: readonly Puzzle[] = [
    {
        slug: '2x2',
        nombre: '2x2x2 Cube',
        descripcion: 'El cubo de bolsillo: solo esquinas, ideal para empezar.',
        colorAcento: 'bg-cube-yellow',
        eventoWca: '222',
        scramble: { caras: [['R'], ['U'], ['F']], sufijos: SUFIJOS_CUBO, longitud: 10 }
    },
    {
        slug: '3x3',
        nombre: '3x3x3 Cube',
        descripcion: 'El cubo de Rubik clásico y la prueba estrella de la WCA.',
        colorAcento: 'bg-cube-red',
        eventoWca: '333',
        scramble: { caras: [['R', 'L'], ['U', 'D'], ['F', 'B']], sufijos: SUFIJOS_CUBO, longitud: 20 }
    },
    {
        slug: '4x4',
        nombre: '4x4x4 Cube',
        descripcion: 'Sin centros fijos: hay que reducirlo a un 3x3 y resolver paridades.',
        colorAcento: 'bg-cube-blue',
        eventoWca: '444',
        scramble: {
            caras: [['R', 'L', 'Rw'], ['U', 'D', 'Uw'], ['F', 'B', 'Fw']],
            sufijos: SUFIJOS_CUBO,
            longitud: 40
        }
    },
    {
        slug: '5x5',
        nombre: '5x5x5 Cube',
        descripcion: 'Centros fijos otra vez, pero muchas más piezas que emparejar.',
        colorAcento: 'bg-cube-green',
        eventoWca: '555',
        scramble: {
            caras: [['R', 'L', 'Rw', 'Lw'], ['U', 'D', 'Uw', 'Dw'], ['F', 'B', 'Fw', 'Bw']],
            sufijos: SUFIJOS_CUBO,
            longitud: 60
        }
    },
    {
        slug: 'pyraminx',
        nombre: 'Pyraminx',
        descripcion: 'Tetraedro de cuatro caras: se gira en tercios de vuelta.',
        colorAcento: 'bg-cube-orange',
        eventoWca: 'pyram',
        scramble: { caras: [['U'], ['L'], ['R'], ['B']], sufijos: SUFIJOS_PUNTA, longitud: 10 }
    },
    {
        slug: 'skewb',
        nombre: 'Skewb',
        descripcion: 'Un cubo que gira en diagonal, alrededor de sus esquinas.',
        colorAcento: 'bg-cube-white',
        eventoWca: 'skewb',
        scramble: { caras: [['R'], ['L'], ['U'], ['B']], sufijos: SUFIJOS_PUNTA, longitud: 9 }
    },
    {
        // Sin scramble: la "/" solo es posible según la forma actual, habría que simular el puzzle
        slug: 'square-1',
        nombre: 'Square-1',
        descripcion: 'Cambia de forma al girar: antes de resolverlo hay que devolverlo a cubo.',
        colorAcento: 'bg-cube-yellow',
        eventoWca: 'sq1'
    },
    {
        // Sin scramble: su notación oficial (R++ D-- ... U') no sigue el esquema cara + sufijo
        slug: 'megaminx',
        nombre: 'Megaminx',
        descripcion: 'Dodecaedro de 12 caras: se resuelve como un 3x3, pero con muchas más piezas.',
        colorAcento: 'bg-cube-green',
        eventoWca: 'minx'
    },
    {
        // Sin eventoWca: aún no es prueba oficial. Caras opuestas (sus giros conmutan): U-D, F-B, R-BL, L-BR
        slug: 'fto',
        nombre: 'FTO',
        descripcion: 'Face-Turning Octahedron: un octaedro cuyas 8 caras giran en tercios de vuelta.',
        colorAcento: 'bg-cube-red',
        scramble: {
            caras: [['U', 'D'], ['F', 'B'], ['R', 'BL'], ['L', 'BR']],
            sufijos: SUFIJOS_PUNTA,
            longitud: 30
        }
    }
];

export const buscarPuzzle = (slug: string): Puzzle | undefined =>
    PUZZLES.find((puzzle) => puzzle.slug === slug);
