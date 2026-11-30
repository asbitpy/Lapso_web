# Web de Lapso

Sitio estático en español de Paraguay, con páginas para los servicios, AS ADMIN y el portafolio. La vista se adapta a celular y computadora.

## Vista local

Desde esta carpeta, ejecutá `npm run dev` y abrí `http://127.0.0.1:4173/`. Requiere Node.js y no necesita instalar dependencias. `npm run build` genera las páginas en `dist/`.

## Vista en GitHub Pages

La [vista pública de prueba](https://asbitpy.github.io/Lapso_web/) se sirve desde la raíz de `main`. Después de editar el contenido o las plantillas, ejecutá `npm run build:pages` e incluí el HTML regenerado en el commit. La carpeta `public/` aporta los estilos, imágenes y scripts.

## Contenido

- `contenido.mjs` contiene las redes, los servicios, las demos y los productos de la carta de ejemplo.
- Las seis demos se publicaron cuando Lapso todavía se llamaba AS BIT. En `trabajos` se pueden sumar los casos reales del estudio jurídico y Tesle con `titulo`, `resumen`, `url` e `imagen`. Las imágenes se guardan en `public/img/`.
- El botón flotante y los enlaces de contacto abren el WhatsApp oficial con un mensaje según la página o el servicio. `LAPSO_WHATSAPP` permite reemplazar el número en formato internacional, sin el signo `+`.
- `LAPSO_DOMINIO` recibe el origen público con `https://` y habilita el mapa del sitio y las URLs canónicas.

Para el lanzamiento oficial quedan los textos aprobados de Privacidad y Términos, el acceso a la beta y el QR con el enlace definitivo de la carta.
