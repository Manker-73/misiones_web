// src/lib/wca.ts
import type { CodigoEventoWCA, RankingResponse, RecordMundial, TipoRecord } from '@/types';
import { formatearTiempo } from '@/lib/tiempo';

const URL_BASE = 'https://raw.githubusercontent.com/robiningelbrecht/wca-rest-api/refs/heads/v1/rank/world';
const UN_DIA_EN_SEGUNDOS = 60 * 60 * 24;

const esRankingValido = (data: unknown): data is RankingResponse => {
    if (typeof data !== 'object' || data === null) return false;
    const { items } = data as { items?: unknown };
    return Array.isArray(items) && items.length > 0;
};

const obtenerRecord = async (evento: CodigoEventoWCA, tipo: TipoRecord): Promise<RecordMundial> => {
    // Los récords cambian poco: Next guarda la respuesta en caché y la vuelve a pedir como mucho una vez al día
    const respuesta = await fetch(`${URL_BASE}/${tipo}/${evento}.json`, {
        next: { revalidate: UN_DIA_EN_SEGUNDOS }
    });

    if (!respuesta.ok) {
        throw new Error(`La API de la WCA respondió con el estado ${respuesta.status}.`);
    }

    const data: unknown = await respuesta.json();
    if (!esRankingValido(data)) {
        throw new Error('La API de la WCA devolvió un ranking con un formato inesperado.');
    }

    const primero = data.items[0];
    return { tipo, personId: primero.personId, tiempo: formatearTiempo(primero.best) };
};

export const obtenerRecords = (evento: CodigoEventoWCA): Promise<RecordMundial[]> =>
    Promise.all([obtenerRecord(evento, 'single'), obtenerRecord(evento, 'average')]);
