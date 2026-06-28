# Mundial 2026 Live

Aplicación académica creada con React y Vite para consultar partidos, resultados, grupos, selecciones, estadísticas y administrar partidos personalizados del Mundial 2026.

Autores: Matías Ramírez y Felipe Figueroa.

## Instalación

```bash
npm install
```

## Comandos

```bash
npm.cmd run dev
npm.cmd run build
npm.cmd run preview
```

## Tecnologías

- React con componentes funcionales.
- Vite como entorno de desarrollo.
- React Router para navegación.
- Bootstrap 5 para layout y componentes visuales.
- Bootstrap Icons para iconografía.
- CSS propio para el diseño deportivo, responsive y modo claro/oscuro.
- Local Storage para tema y CRUD de partidos personalizados.

## Rutas

- `/`: Inicio con ticker, hero y resumen.
- `/partidos`: listado completo con filtros.
- `/hoy`: partidos de hoy.
- `/manana`: partidos de mañana.
- `/pasado-manana`: partidos de pasado mañana.
- `/resultados`: partidos finalizados.
- `/grupos`: grupos A-L con tabla de posiciones.
- `/selecciones`: tarjetas de selecciones y buscador.
- `/estadisticas`: métricas calculadas y goleadores demo.
- `/administrar`: CRUD de partidos personalizados.

## Componentes y Props

- `Layout`: recibe `children`, `featuredMatches`, `theme` y `toggleTheme`.
- `Ticker`: recibe `matches` para mostrar partidos destacados.
- `Hero`: renderiza el encabezado principal y copa SVG.
- `ProjectFooter`: recibe `appName` y `authors` para la sección visible de entrega.
- `Flag`: recibe `code`, `emoji` y `name`; usa Flag CDN y fallback emoji.
- `MatchCard`: recibe `match` y muestra equipos, banderas, marcador, estado, estadio y ciudad.
- `MatchGrid`: recibe `matches` y `emptyText` para listas reutilizables.
- `PageHeader`: recibe `title`, `text` e `icon`.
- `MatchForm`: recibe `editingMatch`, `onCancel`, `onSubmit` y `onValidationError`.
- `AdminMatchList`: recibe `matches`, `onEdit` y `onDelete`.

## Estado React

La app usa hooks de React:

- `useState`: tema, loading, error, datos, filtros, formulario, mensajes, edición y partidos personalizados.
- `useEffect`: carga inicial de datos, persistencia del tema y sincronización visual del modo claro/oscuro.
- `useMemo`: combinación de partidos locales/personalizados, destacados, selecciones, edición activa y cálculos derivados.

## Fetch

Los datos base se cargan desde:

```txt
public/data/matches.json
```

El servicio `src/services/matchesService.js` usa:

- `fetch('/data/matches.json')`
- `try/catch`
- validación de `response.ok`
- estado `loading`
- estado `error`

## Calendario Oficial Local

El archivo `public/data/matches.json` contiene los grupos y partidos del calendario oficial cargado localmente para junio de 2026.

Los estados oficiales usados en los partidos base son:

```txt
FINISHED
SCHEDULED
```

También existe `src/data/teams.js`, que contiene las 48 selecciones correctas, distribuidas en 12 grupos `A-L`, con nombre, código FIFA, `countryCode` para Flag CDN y emoji fallback.

Las vistas `Hoy`, `Mañana` y `Pasado mañana` filtran usando la fecha real del navegador. Si la fecha actual no coincide con junio de 2026, la ruta `/partidos` mantiene una opción visual llamada `Calendario oficial` para consultar todos los partidos reales cargados localmente.

## CRUD

La página `/administrar` permite:

- Crear partidos personalizados.
- Editar partidos personalizados.
- Eliminar partidos personalizados con confirmación.
- Mostrar mensajes de éxito o error.

Validaciones:

- Equipo local obligatorio.
- Equipo visitante obligatorio.
- Los equipos no pueden ser iguales.
- Fecha y hora obligatorias.
- Grupo válido entre `A` y `L`.
- Marcadores entre `0` y `99`.
- No se aceptan marcadores negativos.
- Estadio máximo `80` caracteres.
- Ciudad máximo `60` caracteres.

## Local Storage

El modo claro/oscuro se guarda en:

```txt
theme
```

Los partidos personalizados se guardan en:

```txt
mundial2026_custom_matches
```

Al cargar la app se combinan:

- Partidos base de `public/data/matches.json`.
- Partidos personalizados guardados en Local Storage.

Los partidos oficiales y personalizados se mantienen separados. Los partidos creados por el usuario incluyen la etiqueta visual `Personalizado`.

## Grupos y Estadísticas

El archivo `public/data/matches.json` incluye 12 grupos `A-L`, cada uno con 4 selecciones reales según los datos cargados para el Mundial 2026, bandera, emoji fallback y código FIFA.

La tabla de posiciones muestra:

```txt
POS, Selección, PJ, PG, PE, PP, GF, GC, DG, PTS
```

Ordena por puntos, diferencia de gol, goles a favor y nombre.

La página de estadísticas calcula:

- Total de partidos.
- Finalizados.
- Próximos.
- En vivo.
- Total de goles.
- Promedio de goles por partido.
- Mayor goleada.
- Partido con más goles.
- Equipo con más goles.
- Equipo con menos goles recibidos.
- Goleadores de demostración.

## Seguridad y Restricciones

El proyecto evita APIs inseguras o no permitidas:

- No usa `innerHTML`.
- No usa `dangerouslySetInnerHTML`.
- No usa `eval`.
- No usa `new Function`.
- No deja `console.log`.
- No usa TypeScript.
- No usa Tailwind.

## Diseño Responsive

La interfaz usa Bootstrap Grid, tarjetas flexibles y CSS propio con media queries. El diseño funciona en desktop, tablet y mobile, manteniendo modo claro/oscuro.
