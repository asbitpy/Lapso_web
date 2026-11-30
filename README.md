# Web de Lapso

Sitio estático en español de Paraguay, con páginas para los servicios, AS ADMIN y el portafolio. La vista se adapta a celular y computadora.

## Vista local

Desde esta carpeta, ejecutá `npm run dev` y abrí `http://127.0.0.1:4173/`. Requiere Node.js y no necesita instalar dependencias. `npm run build` genera las páginas en `dist/`.

## Vista en GitHub Pages

La [web pública](https://asbitpy.github.io/Lapso_web/) se sirve desde la raíz de `main`. Después de editar el contenido o las plantillas, ejecutá `npm run build:pages` e incluí el HTML regenerado y el sitemap en el commit. La carpeta `public/` aporta los estilos, imágenes y scripts.

Para Search Console, usá la propiedad de prefijo `https://asbitpy.github.io/Lapso_web/` y enviá `sitemap.xml` después de verificar la propiedad. Privacidad y Términos quedan fuera del sitemap mientras sean borradores.

## Contenido

- `contenido.mjs` contiene las redes, los servicios, las demos y los productos de la carta de ejemplo.
- Las seis demos se publicaron cuando Lapso todavía se llamaba AS BIT. En `trabajos` se pueden sumar los casos reales del estudio jurídico y Tesle con `titulo`, `resumen`, `url` e `imagen`. Las imágenes se guardan en `public/img/`.
- El botón flotante y los enlaces de contacto abren el WhatsApp oficial con un mensaje según la página o el servicio. `LAPSO_WHATSAPP` permite reemplazar el número en formato internacional, sin el signo `+`.
- `LAPSO_DOMINIO` permite reemplazar la URL pública completa (incluida su subruta, si corresponde). La compilación para Pages usa su URL actual de forma predeterminada para el sitemap y las URLs canónicas. La compilación local queda sin indexar por defecto.

Para el lanzamiento oficial quedan los textos aprobados de Privacidad y Términos, el acceso a la beta y el QR con el enlace definitivo de la carta.
