# Prompts del Proyecto

## Objetivo General

Crear una app React/Vite llamada "Mundial 2026 Live" con diseño deportivo profesional, modo oscuro/claro, navegación, datos locales, CRUD con Local Storage, grupos, estadísticas y documentación final para evaluación académica.

## Paso 1: Base Funcional

- Usar React sin TypeScript.
- Usar Bootstrap 5 y Bootstrap Icons.
- Usar React Router.
- No usar Tailwind.
- No usar `innerHTML` ni `dangerouslySetInnerHTML`.
- No dejar `console.log`.
- Crear navegación: Inicio, Partidos, Hoy, Mañana, Resultados, Grupos, Estadísticas y Administrar.
- Crear ticker superior con partidos destacados.
- Crear hero con título "Mundial 2026 Live", texto de Canadá, México y Estados Unidos, y una copa SVG original.
- Crear `public/data/matches.json` con partidos finalizados, de hoy, de mañana y próximos.
- Crear servicio con `fetch('/data/matches.json')`, `try/catch`, loading y error.
- Crear componente `Flag` con Flag CDN y fallback emoji.
- Crear tarjetas de partidos con banderas, hora, equipos, marcador y estado.
- Crear páginas simples para cada ruta.
- Crear README básico con instalación y comandos.
- Ejecutar `npm.cmd run build` y corregir errores.

## Paso 2: CRUD y Local Storage

- Crear sección `Administrar` para crear, editar y eliminar partidos personalizados.
- Usar formulario controlado en React.
- Campos: equipo local, equipo visitante, fecha y hora, grupo, fase, estado, marcador local, marcador visitante, estadio y ciudad.
- Validar equipo local obligatorio, equipo visitante obligatorio, equipos distintos, fecha obligatoria, grupo válido `A-L`, marcadores entre `0` y `99`, sin negativos, estadio máximo `80` caracteres y ciudad máximo `60` caracteres.
- Guardar partidos personalizados en Local Storage con la clave `mundial2026_custom_matches`.
- Al cargar la app, combinar partidos de `public/data/matches.json` con partidos personalizados guardados.
- Permitir editar partidos personalizados.
- Permitir eliminar partidos personalizados con confirmación.
- Mostrar mensajes de éxito o error.
- Crear `src/services/storageService.js`.
- Crear componentes separados para formulario y lista de administración.
- Mantener una página Administrar profesional y responsive.
- No usar `innerHTML`, `dangerouslySetInnerHTML`, `eval` ni `new Function`.
- Ejecutar `npm.cmd run build` y corregir errores.

## Paso 3: Grupos, Estadísticas y Selecciones

- Crear 12 grupos `A-L`.
- Cada grupo debe tener 4 selecciones con bandera.
- Crear tabla de posiciones con `POS`, `Selección`, `PJ`, `PG`, `PE`, `PP`, `GF`, `GC`, `DG`, `PTS`.
- Ordenar posiciones por puntos, diferencia de gol, goles a favor y nombre.
- Calcular estadísticas desde partidos: total, finalizados, próximos, en vivo, total goles, promedio goles, mayor goleada, partido con más goles, equipo con más goles y equipo con menos goles recibidos.
- Crear sección de goleadores de demostración.
- Crear página `Selecciones` con tarjetas de equipos.
- Agregar buscador por selección, grupo y código FIFA.
- Mejorar `Estadísticas` con tarjetas y barras visuales CSS.
- Mejorar `Grupos` con pestañas `A-L`.
- Mantener modo claro/oscuro y diseño responsive.
- Actualizar documentación.
- Ejecutar `npm.cmd run build` y corregir errores.

## Paso 4: Revisión Final para Evaluación

- Revisar que existan componentes React claros con props.
- Revisar que se use `useState`, `useEffect` y `useMemo`.
- Revisar que CRUD y Local Storage funcionen.
- Revisar que Fetch tenga loading, error y `try/catch`.
- Revisar que no se use `innerHTML`, `dangerouslySetInnerHTML`, `eval`, `new Function` ni `console.log`.
- Revisar que el modo claro/oscuro persista.
- Revisar que las banderas tengan fallback.
- Revisar que el diseño sea responsive.
- Mejorar README con instalación, comandos, componentes, props, estado, Fetch, CRUD, Local Storage y seguridad.
- Crear `GUIA_VIDEO.md` con guion de máximo 3 minutos para Matías Ramírez.
- Agregar sección visible "Acerca del proyecto" indicando proyecto React, Mundial 2026 Live, autoría y datos locales de demostración.
- Ejecutar `npm.cmd run build` y corregir errores.

## Paso 5: Datos Oficiales del Mundial 2026

- Reemplazar datos de demostración por grupos y partidos reales indicados para el Mundial 2026.
- Crear 48 selecciones correctas en 12 grupos `A-L`.
- Actualizar `public/data/matches.json` con resultados finalizados y próximos partidos cargados localmente.
- Usar estados oficiales `FINISHED` para resultados y `SCHEDULED` para próximos partidos.
- Crear o actualizar `src/data/teams.js` con selecciones, códigos FIFA, countryCode para Flag CDN y fallback emoji.
- Corregir banderas: México `mx`, Sudáfrica `za`, Corea del Sur `kr`, Chequia `cz`, Canadá `ca`, Bosnia y Herzegovina `ba`, Qatar `qa`, Suiza `ch`, Brasil `br`, Marruecos `ma`, Haití `ht`, Escocia `gb-sct`, Estados Unidos `us`, Paraguay `py`, Australia `au`, Turquía `tr`, Alemania `de`, Curazao `cw`, Costa de Marfil `ci`, Ecuador `ec`, Países Bajos `nl`, Japón `jp`, Suecia `se`, Túnez `tn`, Bélgica `be`, Egipto `eg`, Irán `ir`, Nueva Zelanda `nz`, España `es`, Cabo Verde `cv`, Arabia Saudita `sa`, Uruguay `uy`, Francia `fr`, Senegal `sn`, Iraq `iq`, Noruega `no`, Argentina `ar`, Argelia `dz`, Austria `at`, Jordania `jo`, Portugal `pt`, República Democrática del Congo `cd`, Uzbekistán `uz`, Colombia `co`, Inglaterra `gb-eng`, Croacia `hr`, Ghana `gh` y Panamá `pa`.
- Usar fallback emoji para Inglaterra y Escocia si Flag CDN no acepta `gb-eng` o `gb-sct`.
- Mantener `Hoy`, `Mañana`, `Pasado mañana` y opción visual `Calendario oficial`.
- Calcular estadísticas y tablas de grupos desde partidos reales.
- Mantener CRUD local separado de partidos oficiales.
- Mostrar etiqueta `Personalizado` en partidos creados por el usuario.
- Actualizar README y PROMPTS.
- Ejecutar `npm.cmd run build` y corregir errores.
