import { existsSync } from 'node:fs';
import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { carta, demos, dominio, redes, resenasGoogle, servicios, trabajos, whatsapp } from './contenido.mjs';

const proyecto = fileURLToPath(new URL('.', import.meta.url));
const publicos = join(proyecto, 'public');
const githubPages = process.argv.includes('--github-pages');
const salida = githubPages ? proyecto : join(proyecto, 'dist');
const direccion = dominio || (githubPages ? 'https://asbitpy.github.io/Lapso_web/' : '');
const sitio = direccion ? new URL(direccion) : null;
const rutaBase = sitio?.pathname.replace(/\/+$/, '') ?? '';
const urlPublica = sitio ? sitio.origin + rutaBase : '';
const rutaImagenes = githubPages ? '/public/img/' : '/img/';
const rutaCartaDemo = '/carta-demo/';
const rutaCartaAlma = '/carta-alma/';
const rutaEnlaces = '/enlaces/';

function htmlParaPages(html) {
  // Pages sirve el HTML de la raíz y los recursos desde la carpeta public/.
  return html.replace(/(\s(?:href|src)=")(\/(?!\/)[^"]*)/g, (_, atributo, ruta) => {
    const recurso = ruta.startsWith('/img/') || ruta === '/estilos.css' || ruta === '/interacciones.js';
    return atributo + rutaBase + (recurso ? '/public' : '') + ruta;
  });
}

function esc(texto) {
  return String(texto).replace(/[&<>"']/g, (caracter) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[caracter]);
}

function boton(texto, url, tipo = 'primario') {
  return `<a class="boton boton--${tipo}" href="${esc(url)}">${esc(texto)}</a>`;
}

const whatsappActivo = /^[1-9]\d{6,14}$/.test(whatsapp);
const mensajesContacto = {
  web: 'Hola, Lapso. Quiero consultar por una página web para mi negocio.',
  beta: 'Hola, Lapso. Quiero consultar por la beta de AS ADMIN.',
  automatizacion: 'Hola, Lapso. Quiero automatizar el WhatsApp de mi negocio.',
  menu: 'Hola, Lapso. Quiero una carta digital con QR para mi local.',
  seo: 'Hola, Lapso. Quiero consultar por SEO local para mi negocio.',
  qr: 'Hola, Lapso. Quiero un QR para reseñas o redes de mi negocio.',
  integraciones: 'Hola, Lapso. Quiero consultar por una integración a medida.',
  portafolio: 'Hola, Lapso. Vi las demos de su portafolio y quiero consultar por una web para mi negocio.',
  privacidad: 'Hola, Lapso. Tengo una consulta sobre la política de privacidad.',
  terminos: 'Hola, Lapso. Tengo una consulta sobre los términos y condiciones.',
  general: 'Hola, Lapso. Quiero contarles qué necesito para mi negocio.',
};

const temasPorPagina = {
  '/diseno-web/': 'web',
  '/as-admin/': 'beta',
  '/automatizacion-whatsapp/': 'automatizacion',
  '/menu-digital-qr/': 'menu',
  '/seo-local/': 'seo',
  '/qr-resenas/': 'qr',
  '/integraciones/': 'integraciones',
  '/portafolio/': 'portafolio',
  '/privacidad/': 'privacidad',
  '/terminos/': 'terminos',
};

function contacto(tema = 'general') {
  if (!whatsappActivo) return `/contacto/?tema=${tema}`;
  return `https://wa.me/${whatsapp}?text=${encodeURIComponent(mensajesContacto[tema])}`;
}

function whatsappFlotante(tema) {
  if (!whatsappActivo) return '';
  return `<a class="whatsapp-flotante" href="${esc(contacto(tema))}" aria-label="Escribinos por WhatsApp" target="_blank" rel="noopener">
    <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.165-.174.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.447-.52.149-.174.198-.298.297-.496.1-.198.05-.372-.024-.521-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.501-.669-.51-.173-.008-.372-.01-.57-.01-.198 0-.52.075-.792.372-.272.298-1.04 1.017-1.04 2.48 0 1.464 1.065 2.877 1.214 3.075.149.198 2.096 3.2 5.077 4.487.71.306 1.264.489 1.695.626.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.247-.694.247-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.377l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.248c.003-5.447 4.437-9.879 9.889-9.879 2.64.001 5.121 1.03 6.988 2.899a9.82 9.82 0 0 1 2.893 6.993c-.002 5.447-4.436 9.866-9.886 9.866m8.413-18.297A11.81 11.81 0 0 0 12.054 0C5.495 0 .156 5.337.153 11.896c0 2.095.547 4.14 1.588 5.942L.053 24l6.305-1.654a11.88 11.88 0 0 0 5.69 1.448h.005c6.557 0 11.896-5.337 11.899-11.896a11.82 11.82 0 0 0-3.487-8.41z"/></svg>
    <span>WhatsApp</span>
  </a>`;
}

function marca(oscura = false) {
  return `<a class="marca" href="/" aria-label="Lapso, inicio">
    <img src="/img/${oscura ? 'simbolo-blanco' : 'simbolo-violeta'}.jpg" width="56" height="56" alt="">
    <span><strong>LAPSO</strong><small>Software y automatización</small></span>
  </a>`;
}

function encabezado(ruta) {
  const enlaces = [['/#servicios', 'Servicios'], ['/as-admin/', 'AS ADMIN'], ['/portafolio/', 'Portafolio']];
  const navegacion = enlaces.map(([url, texto]) => `<a href="${url}"${ruta === url ? ' aria-current="page"' : ''}>${texto}</a>`).join('');
  const escribinos = boton('Escribinos', contacto(temasPorPagina[ruta]));
  return `<a class="salto" href="#contenido">Ir al contenido</a>
  <header class="encabezado"><div class="contenedor encabezado__interior">
    ${marca()}
    <nav class="nav-escritorio" aria-label="Principal">${navegacion}${escribinos}</nav>
    <details class="nav-movil"><summary>Menú</summary>
      <nav aria-label="Principal">${navegacion}${escribinos}</nav>
    </details>
  </div></header>`;
}

const simbolosRedes = {
  Facebook: '<path d="M14 21v-8h3l.5-3H14V8c0-1 .4-1.6 1.7-1.6H18V3.7a18 18 0 0 0-2.4-.2c-2.8 0-4.6 1.7-4.6 4.8V10H8v3h3v8Z" fill="currentColor"/>',
  Instagram: '<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.6" cy="6.6" r="1" fill="currentColor"/>',
  TikTok: '<path d="M16 3c.3 2.6 1.7 4 4 4.3v3.3a7.4 7.4 0 0 1-4-1.4v6.2a5.6 5.6 0 1 1-6.2-5.6v3.3a2.4 2.4 0 1 0 2.9 2.3V3Z" fill="currentColor"/>',
};

function iconosRedes() {
  return `<div class="redes">${Object.entries(redes).map(([nombre, url]) => `<a href="${esc(url)}" aria-label="Lapso en ${nombre}"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">${simbolosRedes[nombre]}</svg></a>`).join('')}</div>`;
}

function pie() {
  return `<footer class="pie${whatsappActivo ? ' pie--whatsapp' : ''}"><div class="contenedor">
    <div class="pie__principal"><div>${marca(true)}<p>Web oficial de Lapso<br>Antes AS BIT</p></div>
      <div><p class="pie__redes">Redes sociales</p>${iconosRedes()}</div>
    </div>
    <div class="pie__legal"><p>© 2026 Lapso. Todos los derechos reservados.</p><nav aria-label="Información legal"><a href="/privacidad/">Privacidad</a><a href="/terminos/">Términos y condiciones</a></nav></div>
  </div></footer>`;
}

const imagenesParaCompartir = {
  '/': 'cafe.jpg',
  '/as-admin/': 'as-admin-escritorio.jpg',
  '/automatizacion-whatsapp/': 'salon.jpg',
  '/menu-digital-qr/': 'cafe.jpg',
  [rutaCartaDemo]: 'carta-portada.jpg',
};

function datosDeLapso() {
  const organizacion = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Lapso',
    alternateName: 'AS BIT',
    url: `${urlPublica}/`,
    logo: `${urlPublica}${rutaImagenes}simbolo-violeta.jpg`,
    areaServed: { '@type': 'Country', name: 'Paraguay' },
    sameAs: Object.values(redes),
  };
  if (whatsappActivo) organizacion.telephone = `+${whatsapp}`;
  return `<script type="application/ld+json">${JSON.stringify(organizacion).replace(/</g, '\\u003c')}</script>`;
}

function pagina(ruta, titulo, descripcion, contenido, borrador = false) {
  const esCarta = ruta === rutaCartaDemo;
  const variante = esCarta ? 'carta-demo' : ruta === rutaEnlaces ? 'enlaces-lapso' : '';
  const indexable = Boolean(urlPublica) && !borrador;
  const imagen = imagenesParaCompartir[ruta];
  const urlPagina = esc(urlPublica + ruta);
  const robots = indexable ? `<link rel="canonical" href="${urlPagina}">` : '<meta name="robots" content="noindex">';
  const metaCompartir = urlPublica && (indexable || variante) ? `\n<meta property="og:url" content="${urlPagina}">
<meta property="og:image" content="${esc(urlPublica + rutaImagenes + (imagen ?? 'simbolo-violeta.jpg'))}">
<meta name="twitter:card" content="${imagen ? 'summary_large_image' : 'summary'}">` : '';
  const principal = `<main id="contenido">${contenido}</main>`;
  const salto = esCarta ? '<a class="salto" href="#lista-carta">Ir a la carta</a>' : '<a class="salto" href="#destinos">Ir a los enlaces</a>';
  const cuerpo = variante ? `${salto}${principal}` :
    `${encabezado(ruta)}${whatsappFlotante(temasPorPagina[ruta])}${principal}${pie()}`;
  return `<!doctype html>
<html lang="es-PY"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titulo)} | Lapso</title><meta name="description" content="${esc(descripcion)}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Lapso"><meta property="og:locale" content="es_PY">
<meta property="og:title" content="${esc(titulo)} | Lapso"><meta property="og:description" content="${esc(descripcion)}">
${robots}${metaCompartir}${indexable && ruta === '/' ? `\n${datosDeLapso()}` : ''}
<link rel="icon" type="image/jpeg" href="/img/simbolo-violeta.jpg"><link rel="stylesheet" href="/estilos.css">
<script type="module" src="/interacciones.js"></script></head><body${variante ? ` class="${variante}"` : ''}>
${cuerpo}
</body></html>`;
}

function foto(archivo, alt, opciones = '') {
  return `<img src="/img/${archivo}" alt="${esc(alt)}" ${opciones}>`;
}

function cabecera({ etiqueta = '', titulo, acento = '', texto, acciones = '', visual = '' }) {
  return `<section class="${visual ? 'hero' : 'cabecera'}"><div class="contenedor${visual ? ' hero__rejilla' : ''}">
    <div class="hero__texto">${etiqueta ? `<p class="etiqueta">${etiqueta}</p>` : ''}
      <h1>${titulo}${acento ? `<br> <span>${acento}</span>` : ''}</h1><p class="bajada">${texto}</p>${acciones ? `<div class="acciones">${acciones}</div>` : ''}</div>${visual ? `
    <div class="hero__visual">${visual}</div>` : ''}
  </div></section>`;
}

function cierre(texto, etiqueta = 'Hablemos por WhatsApp', tema = 'general') {
  const nombreBoton = !whatsappActivo && etiqueta === 'Hablemos por WhatsApp' ? 'Escribinos' : etiqueta;
  return `<section class="cierre"><div class="contenedor cierre__interior"><h2>${texto}</h2>${boton(nombreBoton, contacto(tema), 'blanco')}</div></section>`;
}

function filas(elementos) {
  return `<div class="filas">${elementos.map(([titulo, texto, url]) => {
    const interior = `<strong>${esc(titulo)}</strong><span>${esc(texto)}</span>`;
    return url ? `<a class="fila" href="${url}">${interior}</a>` : `<div class="fila">${interior}</div>`;
  }).join('')}</div>`;
}

function pasos(elementos) {
  return `<ol class="pasos">${elementos.map(([titulo, texto]) => `<li><strong>${esc(titulo)}</strong><span>${esc(texto)}</span></li>`).join('')}</ol>`;
}

function detalleServicio({ ejemplo, preguntas }) {
  return `<section class="seccion seccion--lila"><div class="contenedor detalle-servicio">
    <div><p class="etiqueta">Ejemplo de uso</p><h2>${esc(ejemplo[0])}</h2><p class="bajada">${esc(ejemplo[1])}</p></div>
    <div class="preguntas"><h3>Antes de empezar</h3>${preguntas.map(([pregunta, respuesta]) => `
      <details><summary>${esc(pregunta)}</summary><p>${esc(respuesta)}</p></details>`).join('')}</div>
  </div></section>`;
}

function muestras(elementos) {
  return `<div class="muestras">${elementos.map((item) => {
    const archivo = item.imagen ?? `demo-${item.id}.webp`;
    const destino = item.ancla ? `/portafolio/#${item.ancla}` : item.url;
    const accion = item.ancla ? 'Ver proyecto' : 'Ver demo';
    const visual = existsSync(join(publicos, 'img', archivo))
      ? foto(archivo, '', 'width="600" height="340" loading="lazy"')
      : `<div class="muestra__referencia muestra__referencia--${esc(item.id ?? 'cafe')}"><small>${esc(item.marca ?? item.titulo)}</small><p>${esc(item.destacado ?? item.resumen)}</p></div>`;
    const clase = item.encuadre ? ` muestra__visual--${esc(item.encuadre)}` : '';
    return `<article class="muestra"><a class="muestra__visual${clase}" href="${esc(destino)}" aria-label="${accion} de ${esc(item.titulo)}">${visual}</a>
      <h3>${esc(item.titulo)}</h3><p>${esc(item.resumen)}</p><a class="enlace" href="${esc(destino)}" aria-label="${accion} de ${esc(item.titulo)}">${accion}</a></article>`;
  }).join('')}</div>`;
}

function mostrarTrabajos(elementos) {
  return `<div class="casos">${elementos.map(({ ancla, titulo, resumen, url, imagen, encuadre, alcance, textoBoton = 'Ver web', enlaces = [] }) => `
    <article class="caso" id="${esc(ancla)}" aria-labelledby="titulo-${esc(ancla)}">
      <a class="muestra__visual${encuadre ? ` muestra__visual--${esc(encuadre)}` : ''}" href="${esc(url)}" aria-label="${esc(textoBoton)} de ${esc(titulo)}">
        ${foto(imagen, '', 'width="750" height="425" loading="lazy"')}
      </a>
      <div><h3 id="titulo-${esc(ancla)}">${esc(titulo)}</h3><p class="caso__resumen">${esc(resumen)}</p>
        <dl class="caso__alcance">${alcance.map(([servicio, detalle]) => `<div><dt>${esc(servicio)}</dt><dd>${esc(detalle)}</dd></div>`).join('')}</dl>
        <div class="acciones">${boton(textoBoton, url)}${enlaces.map(([etiqueta, enlace]) => boton(etiqueta, enlace, 'borde')).join('')}</div>
      </div>
    </article>`).join('')}</div>`;
}

function panelEscritorio(cargando = 'lazy') {
  return `<figure class="panel">${foto('as-admin-escritorio.jpg', 'Vista Hoy de AS ADMIN. A la izquierda están los módulos y al centro, el resumen y la agenda.', `width="1874" height="895" loading="${cargando}"`)}
    <figcaption>Vista de escritorio · Datos de ejemplo</figcaption><a class="enlace panel__ampliar" href="/img/as-admin-escritorio.jpg">Abrir captura completa</a></figure>`;
}

const home = cabecera({
  titulo: 'Que te encuentren.<br> Que te escriban.', acento: 'Que puedas atender.',
  texto: 'Webs, SEO local y automatización de WhatsApp para negocios de Paraguay.',
  acciones: boton('Explorá los servicios', '#servicios') + boton('Conocé AS ADMIN', '/as-admin/', 'borde'),
  visual: `${foto('cafe.jpg', 'Una cafetería con una carta digital abierta en el celular y un cartel QR sobre la mesa.', 'width="1536" height="1024" fetchpriority="high"')}<span class="hero__pie">Ejemplo de carta digital</span>`,
}) + `<section class="carta-en-inicio seccion--tinta" aria-labelledby="titulo-carta-inicio"><div class="contenedor carta-en-inicio__interior">
  <div><h2 id="titulo-carta-inicio">Probá una carta digital con QR</h2><p class="bajada">Explorá dos cartas de ejemplo. En la de ALMA Café podés ver cafés, pastelería y brunch, y simular un pedido.</p></div>
  <div class="acciones">${boton('Explorá la carta de ALMA Café', rutaCartaAlma, 'blanco')}${boton('Abrí la carta de Café San Lorenzo', rutaCartaDemo, 'borde')}</div>
</div></section>
<section class="seccion" id="servicios"><div class="contenedor"><h2>Servicios para tu negocio</h2>
  ${filas(servicios.map(({ titulo, resumen, url }) => [titulo, resumen, url]))}</div></section>
  <section class="seccion"><div class="contenedor"><h2>Así se conectan en tu negocio</h2><p class="bajada">Un ejemplo para un salón de belleza.</p>
  ${pasos([['Te encuentran', 'Ven tu salón en Google.'], ['Te escriben', 'Consultan por WhatsApp.'], ['Agendás el turno', 'Lo gestionás desde AS ADMIN.']])}</div></section>
  <section class="seccion seccion--tinta"><div class="contenedor"><p class="etiqueta">AS ADMIN</p><div class="seccion__titulo"><div><h2>Gestioná tu negocio<br>desde un solo lugar.</h2><p class="bajada">Turnos, clientes, pedidos, stock, caja y gastos.</p></div>${boton('Conocé AS ADMIN', '/as-admin/')}</div>
  ${panelEscritorio()}</div></section>
  <section class="seccion"><div class="contenedor"><div class="seccion__titulo"><h2>Trabajos de Lapso</h2><a class="enlace" href="/portafolio/">Ver todo el portafolio</a></div>
  ${muestras([...trabajos, ...demos].slice(0, 3))}</div></section>` + cierre('Contanos qué querés mejorar en tu negocio.');

const producto = `<section class="seccion seccion--tinta producto"><div class="contenedor"><p class="etiqueta">AS ADMIN</p>
  <h1>Turnos, ventas y stock<br> <span>en un solo lugar.</span></h1>
  <p class="bajada">Software de gestión para pequeños negocios y emprendedores.<br>Activá los módulos que necesitás y adaptalos a tu negocio.</p>
  <div class="acciones">${boton('Consultá por la beta', contacto('beta'))}${boton('Conocé los módulos', '#modulos', 'borde')}</div>
  ${panelEscritorio('eager')}</div></section>
  <section class="seccion" id="modulos"><div class="contenedor"><h2>Adaptalo a tu forma de trabajar</h2>
  ${pasos([['Atendé a tus clientes', 'Turnos, clientes y conversaciones.'], ['Organizá tus ventas', 'Pedidos, productos e inventario.'], ['Controlá tus números', 'Caja, ingresos y gastos.']])}</div></section>
  <section class="seccion seccion--lila"><div class="contenedor vista-movil"><div><h2>Tu negocio también<br><span>desde el celular.</span></h2>
    <p class="bajada">Consultá tus turnos, revisá tus ventas y accedé a tus clientes estés donde estés.</p>
    ${filas([['Revisá los próximos turnos', 'Consultá el estado de cada cita.'], ['Marcá un turno como atendido', 'Actualizá la agenda desde donde estés.']])}</div>
    <figure class="telefono"><div class="telefono__pantalla">${foto('as-admin-celular.jpg', 'AS ADMIN en el celular, con turnos próximos y acciones para cada cita.', 'width="720" height="1600" loading="lazy"')}</div><figcaption>Vista móvil · Datos de ejemplo</figcaption></figure>
  </div></section>
  <section class="seccion"><div class="contenedor">${filas([
    ['Configurá tu espacio de trabajo', 'Elegí los módulos que usás y sumá a tu equipo con sus propias cuentas y permisos.'],
    ['Conectá tu web y WhatsApp', 'Recibí consultas desde tu web. Un agente puede responder y ayudar a gestionar turnos.'],
  ])}</div></section>` + detalleServicio({
    ejemplo: ['De un turno a la caja', 'Un salón puede revisar la agenda antes de abrir, marcar las citas atendidas durante el día y consultar ingresos y gastos al cierre. Cada persona del equipo entra con su propia cuenta.'],
    preguntas: [
      ['¿Me sirve si vendo productos?', 'Podés empezar con pedidos, inventario y caja. Si también atendés por cita, podés sumar la agenda.'],
      ['¿Cómo consulto por la beta?', 'Escribinos con tu rubro y qué querés organizar primero. Te contamos qué módulos podés probar y cómo solicitar acceso.'],
    ],
  }) + cierre('¿Querés probar AS ADMIN?', 'Consultá por la beta', 'beta');

const rubros = [
  ['Salones', 'Turnos y disponibilidad', 'Hola, soy Martina. ¿Tenés lugar para un lavado hoy?', 'Sí, a las 17:30. ¿Te sirve?'],
  ['Tiendas', 'Consultas de productos y talles', '¿Tenés esta camisa en talle M?', 'Sí, hay en talle M. ¿Querés que te pase el catálogo?'],
  ['Gastronomía', 'Carta y horarios', '¿Me pasás la carta de hoy?', 'Claro. Te paso el enlace para que veas la carta y los precios.'],
];

const automatizacion = cabecera({
  etiqueta: 'Automatización de WhatsApp', titulo: 'Respondé por WhatsApp', acento: 'mientras atendés.',
  texto: 'Un agente responde consultas y agenda turnos con la información de tu negocio.',
  acciones: boton('Quiero automatizar mi WhatsApp', contacto('automatizacion')),
  visual: `${foto('salon.jpg', 'Ejemplo de una conversación en la que Martina consulta por un turno en un salón.', 'width="1536" height="1024" fetchpriority="high"')}<span class="hero__pie">Conversación de ejemplo</span>`,
}) + `<section class="seccion seccion--linea"><div class="contenedor"><h2>Qué podés automatizar</h2>${filas([
  ['Consultas frecuentes', 'Respondé sobre horarios, precios y servicios.'], ['Turnos y recordatorios', 'Agendá y enviá avisos antes de cada cita.'],
  ['Consultas desde tu web', 'Llevá a WhatsApp a quien visita tu página.'], ['Derivación al equipo', 'Pasá la conversación a una persona cuando haga falta.'],
])}</div></section>
<section class="seccion seccion--lila"><div class="contenedor"><h2>Adaptá el agente a tu negocio</h2><p class="bajada">Elegí qué consultas responde y cuándo pasa el chat a tu equipo.</p>
  <div class="selector" data-selector><div class="selector__opciones">${rubros.map(([rubro], i) => `<a href="#rubro-${i}" data-opcion>${rubro}</a>`).join('')}</div>
  ${rubros.map(([, titulo, cliente, respuesta], i) => `<article class="chat selector__panel" id="rubro-${i}" data-panel><h3>${titulo}</h3><p class="burbuja">${esc(cliente)}</p><p class="burbuja burbuja--respuesta">${esc(respuesta)}</p><small>Conversación de ejemplo</small></article>`).join('')}</div>
  <p class="nota">La respuesta por voz depende de la integración del negocio.</p></div></section>
<section class="seccion"><div class="contenedor"><h2>Cómo lo ponemos en marcha</h2>${pasos([
  ['Definimos las consultas', 'Revisamos qué te preguntan y qué necesita tu equipo.'], ['Conectamos tus canales', 'Vinculamos WhatsApp con tu web o agenda, según el caso.'], ['Probamos las respuestas', 'Validamos los mensajes y cuándo derivar cada consulta.'],
])}</div></section>` + detalleServicio({
  ejemplo: ['Atendé consultas mientras trabajás', 'Si te escriben durante un servicio, el agente puede enviar tus horarios o consultar disponibilidad según la agenda conectada. Tu equipo recibe los casos que requieren una decisión y dedica menos tiempo a repetir respuestas.'],
  preguntas: [
    ['¿Con qué podemos empezar?', 'Con las consultas que más te interrumpen. Pasanos ejemplos de mensajes, las respuestas que usás y cuándo querés que intervenga tu equipo.'],
    ['¿Se puede usar mi número actual?', 'Revisamos cómo está configurado tu número y qué opciones admite tu cuenta de WhatsApp antes de definir la conexión.'],
  ],
}) + cierre('¿Qué te preguntan todos los días?', undefined, 'automatizacion');

const portfolio = cabecera({ titulo: 'Portafolio', texto: 'Conocé lo que hicimos para negocios que ofrecen servicios, atienden consultas y venden online.' }) +
  (trabajos.length ? `<section class="seccion" id="trabajos"><div class="contenedor"><h2>Trabajos reales</h2>${mostrarTrabajos(trabajos)}</div></section>` : '') +
  `<section class="seccion seccion--lila"><div class="contenedor"><h2>Demos propias</h2><p class="bajada">Creamos estas demos cuando Lapso todavía se llamaba AS BIT.</p>${muestras(demos)}</div></section>` +
  cierre('¿Te imaginás una web así para tu negocio?', undefined, 'portafolio');

function mostrarCarta() {
  return `<div class="selector" data-selector><div class="selector__opciones">${carta.map(({ titulo, id }) => `<a href="#${id}" data-opcion>${titulo}</a>`).join('')}</div>
    ${carta.map(({ productos, id, titulo }) => `<section id="${id}" class="selector__panel carta" data-panel aria-label="${esc(titulo)}">${productos.map(([nombre, detalle, precio], i) => {
      const archivo = `carta-${id}-${i}.jpg`;
      const imagen = existsSync(join(publicos, 'img', archivo)) ? foto(archivo, nombre, 'width="640" height="427" loading="lazy"') : '';
      return `<article class="carta__item">${imagen}<div><h3>${nombre}</h3><p>${detalle}</p><strong>Gs. ${precio}</strong></div></article>`;
    }).join('')}</section>`).join('')}</div>`;
}

const cartaDemo = `<header class="carta-demo__barra"><div class="carta-demo__contenedor">
  <p class="carta-demo__marca">Café San Lorenzo</p><a href="/menu-digital-qr/">Demo de Lapso</a>
</div></header>
<section class="carta-demo__portada carta-demo__contenedor">
  <div><h1>Nuestra carta</h1><p>Cafés, pastelería y bebidas para tu próxima pausa.</p><a class="carta-demo__boton" href="#lista-carta">Explorá la carta</a></div>
  ${foto('carta-portada.jpg', 'Café y croissant sobre una mesa de madera.', 'width="1120" height="747" fetchpriority="high"')}
</section>
<section class="carta-demo__contenedor carta-demo__lista" id="lista-carta">
  <h2>Elegí una categoría</h2><p>Productos y precios de ejemplo en guaraníes.</p>${mostrarCarta()}
</section>
<footer class="carta-demo__pie"><div class="carta-demo__contenedor">
  <p>Carta de demostración creada por <a href="/">Lapso</a>.</p>
  <a class="carta-demo__boton" href="${esc(contacto('menu'))}">Quiero una carta como esta</a>
</div></footer>`;

const menuDigital = cabecera({
  etiqueta: 'Menú digital con QR', titulo: 'Tu carta, lista', acento: 'para escanear.',
  texto: 'Mostrá tus productos, fotos y precios. Actualizá tu carta sin volver a imprimir.',
  acciones: boton('Explorá la carta de ALMA Café', rutaCartaAlma),
  visual: `${foto('cafe.jpg', 'Carta digital de una cafetería en pantalla y cartel con QR ilustrativo.', 'width="1536" height="1024" fetchpriority="high"')}<span class="hero__pie">QR ilustrativo</span>`,
}) + `<section class="seccion seccion--linea"><div class="contenedor"><h2>ALMA Café</h2><p class="bajada">Una carta con cinco categorías, productos destacados, combos y una simulación de pedidos y reservas por WhatsApp.</p>
  <div class="acciones">${boton('Abrí la carta de ALMA', rutaCartaAlma, 'borde')}<a class="boton boton--borde" href="/img/qr-carta-alma.png" download>Descargá el QR de ALMA</a></div></div></section>
  <section class="seccion seccion--linea" id="carta-de-ejemplo"><div class="contenedor"><h2>Café San Lorenzo</h2><p class="bajada">Una carta sencilla con bebidas y pastelería. Productos y precios de ejemplo.</p>${mostrarCarta()}
  <div class="acciones">${boton('Abrí la carta completa', rutaCartaDemo, 'borde')}<a class="boton boton--borde" href="/img/qr-carta-demo.png" download>Descargá el QR de prueba</a></div></div></section>
  <section class="seccion seccion--lila"><div class="contenedor"><h2>Qué incluye tu carta</h2>${pasos([
    ['Carta para celular', 'Organizá tus productos por categoría y actualizá los precios.'], ['QR para tu local', 'Compartí el enlace desde la mesa, el mostrador o tu vitrina.'], ['Integración con tu web', 'Mostrá la misma carta dentro de tu sitio o compartila por WhatsApp.'],
  ])}</div></section>` + detalleServicio({
    ejemplo: ['Cambiá un precio y conservá el QR', 'Si cambia el precio del café o querés sumar un especial de temporada, actualizá la carta publicada. Los QR que ya imprimiste siguen abriendo el menú mientras se mantenga el mismo enlace.'],
    preguntas: [
      ['¿Qué te tengo que pasar?', 'Tu menú actual, con precios, categorías y descripciones. Si tenés logo y fotos propias, los usamos para adaptar la carta a tu local.'],
      ['¿También puedo ponerla en Instagram o en mi web?', 'Sí. La carta tiene un enlace que podés compartir en tu perfil, en tu web y por WhatsApp. En el local, tus clientes pueden abrir ese mismo enlace al escanear el QR.'],
    ],
  }) + cierre('¿Querés una carta digital para tu local?', undefined, 'menu');

function servicio({ etiqueta, titulo, acento, texto, botonTexto, tema, puntos, enlace, detalle, cierreTexto }) {
  return cabecera({ etiqueta, titulo, acento, texto, acciones: boton(botonTexto, contacto(tema)) }) +
    `<section class="seccion"><div class="contenedor"><h2>Qué podés incluir</h2>${filas(puntos)}${enlace ? `<div class="acciones">${boton(enlace[0], enlace[1], 'borde')}</div>` : ''}</div></section>` +
    detalleServicio(detalle) + cierre(cierreTexto, undefined, tema);
}

const web = servicio({ etiqueta: 'Diseño web', titulo: 'Una web que le hace fácil', acento: 'el siguiente paso a tu cliente.',
  texto: 'Mostrá lo que hacés y ayudá a las personas a consultar, reservar o pedir desde el celular.', botonTexto: 'Quiero una web para mi negocio', tema: 'web',
  puntos: [['Páginas de servicios', 'Mostrá qué hacés, tus horarios, ubicación y cómo sacar un turno.'], ['Landings para campañas', 'Dale un lugar claro a cada promoción o servicio que querés dar a conocer.'], ['Catálogos con pedidos por WhatsApp', 'Mostrá fotos, precios, talles y formas de entrega.'], ['Diseño adaptable', 'Presentá tu negocio con claridad desde el celular o la computadora.']],
  detalle: {
    ejemplo: ['Que tus clientes lleguen con una consulta más clara', 'Una tienda puede mostrar sus prendas con talles y precios. Desde cada producto, el cliente abre WhatsApp con el modelo que le interesa para consultar disponibilidad o hacer el pedido.'],
    preguntas: [
      ['¿Qué tipo de web me conviene?', 'Para promocionar un servicio puntual, una sola página puede alcanzar. Si ofrecés varios servicios, conviene darles espacio propio. Si vendés productos, un catálogo permite comparar antes de pedir.'],
      ['¿Qué definimos para cotizar?', 'Qué querés que haga el visitante, qué contenido hace falta y qué conexiones necesitás. También revisamos si ya tenés dominio y cómo se harían las actualizaciones.'],
    ],
  },
  enlace: ['Ver demos del portafolio', '/portafolio/'], cierreTexto: 'Contanos qué querés que haga tu nueva web.',
});

const seo = servicio({ etiqueta: 'SEO local', titulo: 'Que te encuentren', acento: 'cuando buscan cerca.',
  texto: 'Ayudamos a que quienes buscan tu servicio en Google encuentren la información que necesitan para elegirte.', botonTexto: 'Consultá por SEO local', tema: 'seo',
  puntos: [['Tu ficha en Google y Maps', 'Revisamos categoría, servicios, horarios, ubicación o zona de atención, fotos y contacto.'], ['Tu web conectada a la búsqueda', 'Revisamos cómo Google encuentra tus páginas y organizamos el contenido por servicio.'], ['Reseñas accesibles', 'Compartí el enlace de reseñas después de atender y respondé las opiniones desde tu perfil.'], ['Seguimiento', 'Revisamos los datos disponibles en tu Perfil de Negocio y Search Console para priorizar mejoras.']],
  detalle: {
    ejemplo: ['De «dentista en San Lorenzo» a pedir un turno', 'Un consultorio puede mostrar en Google dónde atiende y en qué horarios. En su web, el paciente encuentra los tratamientos y puede pedir un turno sin tener que averiguar primero cómo contactarse.'],
    preguntas: [
      ['¿Puedo empezar si todavía no tengo web?', 'Sí. Podemos empezar por tu Perfil de Negocio, si tu negocio reúne las condiciones de Google, y revisar qué página te convendría crear después.'],
      ['¿Qué resultados puedo medir?', 'Según las herramientas que tengas configuradas, podés revisar clics desde Google, consultas de búsqueda y acciones en tu perfil. El orden de los resultados depende de factores como la relevancia, la distancia y la notoriedad del negocio.'],
    ],
  },
  enlace: ['Conocé los QR para reseñas', '/qr-resenas/'], cierreTexto: '¿Cómo encuentran hoy a tu negocio?',
});

const qr = servicio({ etiqueta: 'QR para reseñas y redes', titulo: 'De tu mostrador', acento: 'a tus reseñas o redes.',
  texto: 'En un escaneo, tus clientes pueden abrir el enlace para dejar una reseña o encontrar las redes de tu negocio.', botonTexto: 'Quiero un QR para mi negocio', tema: 'qr',
  puntos: [['QR de reseñas', 'Llevá a quien te visita directamente al enlace de reseñas de tu negocio.'], ['QR para redes', 'Compartí el perfil o la página que querés que conozcan.'], ['Diseño listo para imprimir', 'Prepará carteles, stickers o tarjetas para la mesa, caja o mostrador.'], ['Enlace para WhatsApp', 'Compartí el mismo destino después de atender.']],
  detalle: {
    ejemplo: ['Pedí una opinión al terminar la atención', 'Una cafetería puede dejar un cartel junto a la caja para que cualquier cliente que quiera opinar llegue al formulario de Google con un escaneo.'],
    preguntas: [
      ['¿Puedo usar un solo QR para reseñas y redes?', 'Sí. Un QR puede abrir una página de enlaces donde el cliente elige entre dejar una reseña o visitar tus redes. Si buscás una sola acción, podés llevarlo directo a ese destino.'],
      ['¿Qué necesitás para armarlo?', 'El enlace de destino y el lugar donde pensás ponerlo. Eso nos ayuda a elegir el tamaño y el texto que acompañará al QR.'],
    ],
  },
  enlace: ['Ver la página de reseñas y redes de Lapso', rutaEnlaces], cierreTexto: '¿Qué querés compartir con tu QR?',
});

const integraciones = servicio({ etiqueta: 'Integraciones a medida', titulo: 'Conectá las herramientas', acento: 'que ya usás.',
  texto: 'Definimos qué información necesita pasar de un lugar a otro y armamos un flujo para tu negocio.', botonTexto: 'Contanos qué querés conectar', tema: 'integraciones',
  puntos: [['De la web a WhatsApp', 'Llevá la consulta del cliente al canal en el que atiende tu equipo.'], ['Agenda y atención', 'Conectá las consultas con tus horarios o tu sistema de turnos.'], ['Planillas y notificaciones', 'Transferí información entre herramientas y avisá al equipo cuando necesita intervenir.']],
  detalle: {
    ejemplo: ['Pasá una consulta de la web al equipo correcto', 'Un formulario de presupuesto puede registrar cada solicitud en una planilla y avisar a la persona que la atiende. Así el equipo ve los datos que dejó el cliente sin volver a copiarlos.'],
    preguntas: [
      ['¿Pueden conectar las herramientas que ya uso?', 'Primero verificamos qué integraciones ofrecen tus herramientas y qué permisos admite tu cuenta. Con eso definimos el flujo y qué pasos quedan a cargo del equipo.'],
      ['¿Cómo elegimos qué conectar primero?', 'Mostranos un proceso que repetís y dónde se pierden datos o tiempo. Empezamos por un flujo, lo probamos juntos y definimos cómo atender las excepciones.'],
    ],
  },
  enlace: ['Ver automatizaciones de WhatsApp', '/automatizacion-whatsapp/'], cierreTexto: 'Contanos cómo trabaja tu equipo hoy.',
});

const contactoPagina = cabecera({ titulo: 'Hablemos de tu negocio', texto: 'Contanos qué querés mejorar. Podés encontrarnos en nuestras redes.' }) +
  `<section class="seccion"><div class="contenedor"><h2>Contacto de Lapso</h2><p class="bajada">San Lorenzo, Paraguay.</p>
  ${filas(Object.entries(redes).map(([nombre, url]) => [nombre, 'Abrí el perfil oficial de Lapso.', url]))}</div></section>`;

const privacidad = cabecera({ titulo: 'Privacidad', texto: 'La información de esta página está en preparación.' });

const terminos = cabecera({
  etiqueta: 'Borrador para revisión', titulo: 'Términos y condiciones',
  texto: 'Condiciones de uso del sitio de Lapso y de las consultas sobre sus servicios.',
}) + `<div class="seccion contenedor texto-legal">
  <section>
    <h2>1. Quiénes somos</h2>
    <p>Lapso es una marca de software y automatización de San Lorenzo, Paraguay. En este sitio presentamos nuestros servicios de diseño web, SEO local, menús digitales, integraciones y automatización, además del software AS ADMIN.</p>
  </section>
  <section>
    <h2>2. Uso del sitio y de las demostraciones</h2>
    <p>Podés consultar la información, abrir las demos y compartir sus enlaces públicos. Los comercios, conversaciones, productos y precios identificados como ejemplos tienen fines ilustrativos. Usá el sitio respetando los derechos de otras personas y el funcionamiento del servicio.</p>
  </section>
  <section>
    <h2>3. Consultas y presupuestos</h2>
    <p>Los botones de contacto te permiten iniciar una consulta. La contratación se concreta con la aceptación expresa de una propuesta que detalle el alcance, los entregables, el precio, la forma de pago, los plazos y las condiciones de soporte, cambios o cancelación que correspondan.</p>
  </section>
  <section>
    <h2>4. Herramientas externas y acceso a AS ADMIN</h2>
    <p>Al abrir un enlace de WhatsApp, Google o redes sociales, el uso de esa plataforma se rige por sus propias condiciones. Las integraciones se definen según las funciones y permisos que estén disponibles para cada cuenta. El acceso a AS ADMIN se acuerda por el canal indicado en la página del producto.</p>
  </section>
  <section>
    <h2>5. Materiales y derechos de uso</h2>
    <p>Podés enlazar las páginas y demos de Lapso. Para reutilizar su marca u otros materiales protegidos, solicitá permiso a su titular cuando corresponda. Si nos entregás contenido para un proyecto, asegurate de contar con los derechos necesarios para usarlo. Los derechos de uso sobre los entregables del proyecto se detallan en la propuesta correspondiente.</p>
  </section>
  <section>
    <h2>6. Contacto y reclamos</h2>
    <p>Para consultar sobre estas condiciones, solicitar un cambio o comunicar un reclamo, <a class="enlace" href="${esc(contacto())}">escribinos por el canal de contacto de Lapso</a>. Se aplican los derechos y procedimientos previstos por la legislación paraguaya cuando correspondan.</p>
    <p>Podés consultar la <a class="enlace" href="https://www.bacn.gov.py/leyes-paraguayas/961/ley-n-4868-comercio-electronico">Ley de Comercio Electrónico</a>, el <a class="enlace" href="https://www.mic.gov.py/">Ministerio de Industria y Comercio</a> y la <a class="enlace" href="https://sedeco.gov.py/derechos-del-consumidor/">información sobre derechos del consumidor de SEDECO</a>.</p>
  </section>
</div>`;

const redesYResenas = `<section class="enlaces-lapso__panel">
  ${marca()}
  <h1>Reseñas y redes</h1>
  <div class="enlaces-lapso__destinos" id="destinos">
    <a class="boton boton--primario" href="${esc(resenasGoogle)}">Dejá tu reseña en Google Maps</a>
    ${Object.entries(redes).map(([nombre, url]) => `<a class="boton boton--borde" href="${esc(url)}">
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">${simbolosRedes[nombre]}</svg><span>${esc(nombre)}</span>
    </a>`).join('')}
  </div>
  <a class="enlace" href="/">Visitá la web de Lapso</a>
</section>`;

const paginas = [
  ['/', 'Diseño web, SEO local y automatización en Paraguay', 'Lapso desarrolla sitios web, menús QR, automatización de WhatsApp y AS ADMIN para negocios de Paraguay.', home],
  ['/as-admin/', 'AS ADMIN', 'Software de gestión de turnos, ventas, stock y gastos para pequeños negocios y emprendedores.', producto],
  ['/automatizacion-whatsapp/', 'Automatización de WhatsApp', 'Respondé consultas, agendá turnos y conectá tu web con WhatsApp.', automatizacion],
  ['/portafolio/', 'Portafolio de diseño web y SEO', 'Conocé el trabajo de Lapso en la web, el SEO y las redes de TESLE, la web del Estudio Jurídico Blas Santander y la tienda online de Ronin.', portfolio],
  ['/menu-digital-qr/', 'Menú digital con QR', 'Creá una carta digital para tu cafetería o restaurante y compartila por QR.', menuDigital],
  [rutaCartaDemo, 'Café San Lorenzo · Carta de demostración', 'Explorá una carta de demostración de Lapso con cafés, pastelería, bebidas y precios en guaraníes.', cartaDemo, true],
  ['/diseno-web/', 'Diseño web', 'Páginas de servicios, landings y catálogos para negocios de Paraguay.', web],
  ['/seo-local/', 'SEO local', 'Presencia en Google y en tu web para negocios de Paraguay.', seo],
  ['/qr-resenas/', 'QR para reseñas y redes', 'QR con el enlace de reseñas de Google o redes de tu local.', qr],
  ['/integraciones/', 'Integraciones a medida', 'Conectá las herramientas que usa tu negocio con flujos diseñados para tu equipo.', integraciones],
  ['/contacto/', 'Contacto', 'Escribinos para contarnos qué querés mejorar en tu negocio.', contactoPagina],
  [rutaEnlaces, 'Reseñas y redes', 'Dejá tu reseña en Google Maps o encontrá las redes oficiales de Lapso.', redesYResenas, true],
  ['/privacidad/', 'Privacidad', 'Información de privacidad de Lapso.', privacidad, true],
  ['/terminos/', 'Términos y condiciones', 'Condiciones de uso del sitio de Lapso y de las consultas sobre sus servicios.', terminos, true],
];

await mkdir(salida, { recursive: true });
if (!githubPages) {
  await cp(publicos, salida, { recursive: true });
  await cp(join(proyecto, rutaCartaAlma), join(salida, rutaCartaAlma), { recursive: true });
}
for (const [ruta, titulo, descripcion, contenido, borrador] of paginas) {
  const carpeta = join(salida, ruta.slice(1));
  await mkdir(carpeta, { recursive: true });
  const html = pagina(ruta, titulo, descripcion, contenido, borrador);
  await writeFile(join(carpeta, 'index.html'), githubPages ? htmlParaPages(html) : html);
}

if (urlPublica) {
  const urls = paginas.filter((p) => !p[4]).map(([ruta]) => `  <url><loc>${esc(urlPublica + ruta)}</loc></url>`).join('\n');
  await writeFile(join(salida, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
} else {
  await rm(join(salida, 'sitemap.xml'), { force: true });
}
await writeFile(join(salida, 'robots.txt'), urlPublica ? `User-agent: *\nAllow: /\nSitemap: ${urlPublica}/sitemap.xml\n` : 'User-agent: *\nDisallow: /\n');
console.log(`Web de Lapso generada: ${paginas.length + 1} páginas en ${githubPages ? 'la raíz para GitHub Pages' : 'dist/'}`);
