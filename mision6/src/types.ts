// src/types.ts

export type CodigoEventoWCA = '222' | '333' | '444' | '555' | 'pyram' | 'skewb';

export type TipoRecord = 'single' | 'average';

export interface Puzzle {
    slug: string;
    nombre: string;
    eventoWca: CodigoEventoWCA;
    descripcion: string;
    // Caras que se pueden girar, agrupadas por eje (caras opuestas en el mismo grupo)
    caras: readonly (readonly string[])[];
    sufijos: readonly string[];
    longitudScramble: number;
    // Clase de Tailwind escrita entera para que Tailwind la detecte
    colorAcento: string;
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
