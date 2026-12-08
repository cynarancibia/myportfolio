# Portafolio web · HTML + CSS + JS

Abre la carpeta en Visual Studio Code y usa la extensión **Live Server** (clic derecho en index.html → "Open with Live Server").

## Estructura
- `index.html` – contenido (textos, proyectos, FAQ). Cada tarjeta de proyecto guarda sus datos en atributos `data-*` que usa el modal.
- `css/styles.css` – estilos. Los colores están como variables al inicio (`--orchid`, `--blue`, `--cream`, `--ink`, `--paper`).
- `js/main.js` – menú móvil, enlace activo, animación al hacer scroll, modal de proyecto, FAQ y año del footer.
- `img/` – pon aquí tus fotos y capturas.

## Cambiar imágenes
Reemplaza cada `<div class="img-placeholder">…</div>` por `<img src="img/archivo.jpg" alt="Descripción">`.
En las tarjetas de proyecto puedes poner `<img>` dentro de `<div class="thumb">` en lugar de las iniciales.

## Dependencias
- Ninguna librería de JavaScript.
- Solo las fuentes de marca **Fredoka** y **Nunito** de Google Fonts (enlazadas en el `<head>`). Sin internet usa la fuente del sistema.

## Imágenes incluidas
- `img/logotipo-cynthia-estudio.svg` – logotipo con el degradado de marca (exportado de Figma).
- `img/cynthia-ilustracion.svg` – isotipo modificado: sin laptop, con suéter a rayas y mejillas Orchid.
- `img/cynthia-sobre-mi.jpg` – foto de la sección "Sobre mí".
- `img/portada-*.jpg` – portadas de cada proyecto (tarjetas y modal).

## Publicar sin aparecer en Google
El sitio ya trae `<meta name="robots" content="noindex, nofollow, noarchive">` y un `robots.txt` que bloquea a los buscadores.
Opción rápida: arrastra esta carpeta a https://app.netlify.com/drop
