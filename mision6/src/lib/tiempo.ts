// src/lib/tiempo.ts

// La WCA guarda los tiempos en centésimas de segundo: 251 → "2.51", 6543 → "1:05.43"
export const formatearTiempo = (centesimas: number): string => {
    const minutos = Math.floor(centesimas / 6000);
    const segundos = ((centesimas % 6000) / 100).toFixed(2);

    return minutos > 0 ? `${minutos}:${segundos.padStart(5, '0')}` : segundos;
};
