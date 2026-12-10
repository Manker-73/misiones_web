// src/types.ts

export type CodigoEventoWCA = '222' | '333' | '444' | '555' | 'pyram' | 'skewb' | 'sq1' | 'minx';

export type TipoRecord = 'single' | 'average';

export interface ConfigScramble {
    // Caras que se pueden girar, agrupadas por eje (caras opuestas en el mismo grupo)
    caras: readonly (readonly string[])[];
    sufijos: readonly string[];
    longitud: number;
}

export interface Puzzle {
    slug: string;
    nombre: string;
    descripcion: string;
    // Clase de Tailwind escrita entera para que Tailwind la detecte
    colorAcento: string;
    // Sin eventoWca: no es prueba oficial de la WCA, así que no hay récords
    eventoWca?: CodigoEventoWCA;
    // Sin scramble: todavía no tenemos generador para este puzzle
    scramble?: ConfigScramble;
}

// Forma de la respuesta de la API de rankings de la WCA (solo los campos que usamos)
export interface RankingItem {
    personId: string;
    best: number;
}

export interface RankingResponse {
    items: RankingItem[];
}

export interface RecordMundial {
    tipo: TipoRecord;
    personId: string;
    tiempo: string;
}
