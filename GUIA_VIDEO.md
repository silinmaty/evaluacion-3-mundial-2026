# Guía de Video: Mundial 2026 Live

Guion máximo sugerido: 3 minutos.

Presentador: Matías Ramírez.

## 0:00 - 0:20 Introducción

Hola, soy Matías Ramírez. En este video presento "Mundial 2026 Live", una aplicación React creada con Vite para consultar partidos, resultados, grupos, selecciones y estadísticas del Mundial 2026 usando datos locales de demostración.

## 0:20 - 0:45 Tecnologías

La app usa React con componentes funcionales, React Router para la navegación, Bootstrap 5 y Bootstrap Icons para la interfaz, CSS propio para el diseño deportivo responsive y Local Storage para persistir el tema y los partidos personalizados.

## 0:45 - 1:15 Navegación y Diseño

En la parte superior se ve el ticker de partidos destacados, la navegación principal y el botón de modo claro u oscuro. El tema queda guardado en Local Storage, por lo que se mantiene al recargar la página. La pantalla de inicio incluye el hero con copa SVG original.

## 1:15 - 1:45 Datos, Fetch y Banderas

Los partidos y grupos se cargan desde `public/data/matches.json` usando un servicio con `fetch`, `try/catch`, loading y manejo de errores. Las banderas usan Flag CDN y tienen fallback con emoji si la imagen no carga.

## 1:45 - 2:15 CRUD

En la sección Administrar se pueden crear, editar y eliminar partidos personalizados. El formulario es controlado con React, tiene validaciones y guarda los datos en Local Storage con la clave `mundial2026_custom_matches`. Los partidos personalizados se combinan con los datos locales y aparecen en las vistas de partidos, resultados y estadísticas.

## 2:15 - 2:45 Grupos y Estadísticas

La página Grupos muestra 12 grupos de la A a la L con tablas de posiciones calculadas. La página Selecciones permite buscar por nombre, grupo o código FIFA. La página Estadísticas calcula totales, goles, promedios, mayor goleada, partido con más goles y equipos destacados.

## 2:45 - 3:00 Cierre

Finalmente, el proyecto incluye README, prompts del desarrollo, guía de video y una sección visible de "Acerca del proyecto" con los autores Matías Ramírez y Felipe Figueroa. La app compila con `npm.cmd run build`.
