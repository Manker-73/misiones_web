// src/app/api/scramble/route.ts
import type { NextRequest } from 'next/server';
import { buscarPuzzle } from '@/data/puzzles';
import { generarScramble } from '@/lib/scramble';

// GET /api/scramble?puzzle=3x3
export function GET(request: NextRequest) {
    const slug = request.nextUrl.searchParams.get('puzzle');

    // 400 Bad Request: la petición está mal formada (falta el parámetro)
    if (!slug) {
        return Response.json({ error: 'Falta el parámetro "puzzle".' }, { status: 400 });
    }

    // 404 Not Found: la petición es correcta, pero ese puzzle no existe
    const puzzle = buscarPuzzle(slug);
    if (!puzzle) {
        return Response.json({ error: `No existe el puzzle "${slug}".` }, { status: 404 });
    }

    // 501 Not Implemented: el puzzle existe, pero el servidor aún no sabe generar su scramble
    if (!puzzle.scramble) {
        return Response.json(
            { error: `Todavía no hay generador de scrambles para ${puzzle.nombre}.` },
            { status: 501 }
        );
    }

    // 200 OK (es el estado por defecto de Response.json)
    return Response.json({ puzzle: puzzle.slug, scramble: generarScramble(puzzle.scramble) });
}
