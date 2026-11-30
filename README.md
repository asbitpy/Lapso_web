# Web de Lapso

Sitio estático en español de Paraguay, con páginas para los servicios, AS ADMIN y el portafolio. La vista se adapta a celular y computadora.

## Vista local

Desde esta carpeta, ejecutá `npm run dev` y abrí `http://127.0.0.1:4173/`. Requiere Node.js y no necesita instalar dependencias. `npm run build` genera las páginas en `dist/`.

## Contenido

- `contenido.mjs` contiene las redes, los servicios, las demos y los productos de la carta de ejemplo.
- Las seis demos se publicaron cuando Lapso todavía se llamaba AS BIT. En `trabajos` se pueden sumar los casos reales del estudio jurídico y Tesle con `titulo`, `resumen`, `url` e `imagen`. Las imágenes se guardan en `public/img/`.
- `LAPSO_WHATSAPP` activa los enlaces con mensajes por servicio. Usá el número oficial en formato internacional, sin el signo `+`. La vista actual ofrece los perfiles oficiales en la página de contacto.
- `LAPSO_DOMINIO` recibe el origen público con `https://` y habilita el mapa del sitio y las URLs canónicas.

Antes de publicar, incorporar los textos aprobados de Privacidad y Términos, confirmar el acceso a la beta y generar el QR con el enlace público de la carta.
