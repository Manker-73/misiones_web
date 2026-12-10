# Cubo Solver Hub (mision6)
Misión M6 · Boss Final: Next.js 16 con App Router. Catálogo de puzzles de velocidad, en la línea de mi proyecto [Cubo Solver](https://manker-73.github.io/Cubo-solver/) y de la M3 (récords WCA): cada puzzle tiene su ficha con los récords mundiales actuales, obtenidos en el servidor, y un generador de scrambles que consume un Route Handler propio.

## Cómo probarlo
1. Abre una terminal en la carpeta `mision6`.
2. Ejecuta `npm install` para instalar las dependencias (Next.js 16, React 19, Tailwind CSS v4, TypeScript y ESLint).
3. Ejecuta `npm run dev` y abre **`http://localhost:3000`**. Usa la dirección *Local*, no la de *Network*: en desarrollo, Next.js 16 bloquea sus scripts para orígenes que no sean `localhost`, así que con la IP de red la página se ve pero los botones no funcionan.
4. La página arranca en **modo oscuro**. Pulsa **☀ / ☾** en la cabecera para cambiarlo: la elección se guarda y se mantiene al recargar.
5. Entra en **Puzzles**. El menú lateral se mantiene mientras navegas entre fichas (layout anidado).
6. Abre una ficha, por ejemplo `/puzzles/3x3`: verás el récord mundial single y average de la WCA. Pulsa **"Nuevo scramble"** para pedir uno a la API propia.
7. Hay tres tipos de puzzle según lo que tienen disponible:
   - **NxN (2x2 a 5x5), Pyraminx y Skewb:** récords y scrambles.
   - **Square-1 y Megaminx:** récords, pero sin generador de scrambles.
   - **FTO:** scrambles, pero sin récords, porque todavía no es prueba oficial de la WCA (entra con el reglamento de 2027).
8. Prueba los casos de error:
   - `/puzzles/inventado` muestra el *not-found* del puzzle.
   - `/cualquier-cosa` muestra el 404 general.
   - Para ver `error.tsx`, cambia temporalmente `URL_BASE` en `src/lib/wca.ts` por una URL incorrecta y recarga una ficha. Aparece el aviso con el botón **"Reintentar"**.
9. Prueba la API directamente (en DevTools → Network se ve el código de estado):
   - `/api/scramble?puzzle=3x3` → **200** con el scramble.
   - `/api/scramble` → **400** (falta el parámetro).
   - `/api/scramble?puzzle=xx` → **404** (no existe ese puzzle).
   - `/api/scramble?puzzle=megaminx` → **501** (existe, pero no tiene generador).
10. `npm run build` muestra qué rutas son estáticas (○) y cuáles dinámicas (ƒ).

## Uso de IA
Hice el proyecto en **modo agente**: Claude escribió el código siguiendo el estilo de mis misiones anteriores y los temas 6 y 7 del temario, y yo supervisé cada paso, probé la aplicación y decidí qué entraba y qué no. Los commits los hice yo.

Ejemplos de prompts (reformulados, con la misma idea que los originales):
- *"Me gusta la idea, pero me parece demasiado compleja. Prefiero algo más sencillo que pueda entender y defender entero."* El primer plan incluía categorías, filtros, un POST de validación y `loading.tsx`. Lo reduje a lo imprescindible para cada punto de la rúbrica.
- *"¿Por qué no has añadido el Square-1, si es una prueba oficial de la WCA?"* El agente lo había dejado fuera, junto con el Megaminx, sin consultarme. Su generador (cara + sufijo) no sirve para esos puzzles: la notación es distinta y, en el Square-1, la `/` depende de la forma. Decidí añadirlos solo con récords, y añadir también el **FTO** con scrambles. Le pasé la notación del borrador del reglamento WCA 2027 (12f), con las caras opuestas U–D, F–B, R–BL y L–BR, para que la regla que evita `R L R` fuera correcta.
- *"He encontrado dos bugs: ni el botón de tema ni el de generar scramble funcionan."* El agente abrió mi servidor en su navegador y comprobó que los dos botones funcionaban. El fallo estaba en mi forma de probar: había abierto la URL de *Network* en lugar de `localhost`, y Next.js 16 bloquea en desarrollo sus scripts para otros orígenes.

Otros fallos del agente que corregí:
- Escribió todo el código de golpe cuando yo quería avanzar por partes.
- Me dio comandos de git con rutas para la carpeta equivocada.
- Renombró el título del menú sin que se lo pidiera.

Para validar el resultado:
- Ejecuté `npm run lint` y `npm run build` después de cada cambio.
- Probé en el navegador todas las rutas, los casos de *not-found* y `error.tsx`, y los códigos 200, 400, 404 y 501 de la API en la pestaña Network.

## Autopsia
1. **App Router con layouts anidados y ruta dinámica:** `src/app/layout.tsx` es el layout raíz (cabecera, tema y footer) y `src/app/puzzles/layout.tsx` es un layout anidado con el menú lateral. Al pasar de un puzzle a otro, Next solo cambia `{children}`: el menú no se vuelve a renderizar. La ficha está en `puzzles/[slug]/page.tsx`. En Next 16, `params` es una **Promise**, así que la página es `async` y hace `const { slug } = await params`. La ruta está tipada como `{ params: Promise<{ slug: string }> }`.

2. **Server Components por defecto, `'use client'` solo donde hace falta:** todas las páginas y layouts son Server Components. Solo hay tres archivos de cliente, y cada uno tiene un motivo:
   - `BotonTema.tsx` usa `onClick`, `document` y `localStorage`, que no existen en el servidor.
   - `GeneradorScramble.tsx` usa `useState` y `onClick`, y hace `fetch` a la API desde el navegador.
   - `error.tsx` es obligatorio que sea de cliente, porque un *error boundary* de React solo funciona en el cliente.

   La ficha (Server Component) le pasa al generador solo el `slug`, un dato serializable. Los datos de los puzzles y la llamada a la WCA no llegan al bundle del cliente.

3. **Route Handler propio (`src/app/api/scramble/route.ts`):** exporta un `GET` que lee `?puzzle=` con `request.nextUrl.searchParams` y responde con el código de estado de cada caso:
   - **400** si falta el parámetro, porque la petición está mal formada.
   - **404** si el puzzle no existe.
   - **501 Not Implemented** si el puzzle existe pero no hay generador para él.
   - **200** con `{ puzzle, scramble }` si todo va bien.

   Como solo se exporta `GET`, Next responde **405** automáticamente a cualquier otro método. La propia app lo consume desde `GeneradorScramble`, que muestra el mensaje de error de la API si la respuesta no es `ok`.

4. **Data fetching en el servidor con errores y not-found:**
   - La ficha llama a `notFound()` si el slug no existe. La función devuelve `never`, así que a partir de ahí TypeScript sabe que `puzzle` está definido, y Next pinta `puzzles/[slug]/not-found.tsx` con un 404. Una URL que no casa con ninguna ruta va al `src/app/not-found.tsx` general.
   - `src/lib/wca.ts` pide en el servidor el ranking mundial single y average en paralelo (`Promise.all`) y se queda con el primero de cada uno. Usa `next: { revalidate: 86400 }`: los récords cambian poco, así que Next guarda la respuesta en caché un día.
   - Si la respuesta no es `ok` o tiene un formato inesperado, la función lanza un error y lo recoge `puzzles/[slug]/error.tsx`. Ese archivo usa `retry()`, que vuelve a pedir los datos al servidor. `reset()` solo volvería a pintar sin repetir el fetch, y no arreglaría nada. En producción Next oculta el mensaje real del error, por eso se comprueba `error instanceof Error` antes de mostrarlo.
   - Los puzzles sin `eventoWca` (el FTO) no hacen la petición.
   - En el build, `/puzzles/[slug]` y `/api/scramble` salen como dinámicas (ƒ) y el resto como estáticas (○).

5. **Lógica separada de la interfaz:** `src/lib/scramble.ts` es una función pura que recibe la configuración del puzzle (caras agrupadas por eje, sufijos y longitud). No repite la misma cara dos veces seguidas (`R R'`) y evita `R L R`: las caras opuestas conmutan, así que eso equivale a `R2 L`. Es un scramble de **movimientos aleatorios**, no de estado aleatorio como los oficiales de la WCA. `src/lib/tiempo.ts` convierte las centésimas de la WCA en texto: `251` → `2.51` y `6543` → `1:05.43`. En `types.ts`, `eventoWca?` y `scramble?` son opcionales, y la ficha y la API se adaptan a cada combinación.

6. **Modo oscuro sin parpadeo y sin estado:** `<html>` lleva la clase `dark` de serie. Un script con `next/script` y `strategy="beforeInteractive"` la quita antes de hidratar si el usuario había elegido claro. Como ese script cambia `<html>` antes de que React lo compare, `<html>` lleva `suppressHydrationWarning`. Con `@custom-variant dark (&:where(.dark, .dark *))`, Tailwind v4 hace que `dark:` dependa de esa clase. El icono del botón lo decide el CSS (`dark:hidden` / `hidden dark:inline`), así que el componente no necesita `useState`.
