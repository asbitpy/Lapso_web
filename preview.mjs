import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, isAbsolute, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

await import('./build.mjs');

const raiz = fileURLToPath(new URL('./dist/', import.meta.url));
const puerto = Number(process.env.PORT ?? 4173);
const tipos = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp',
  '.woff2': 'font/woff2',
};

createServer(async (pedido, respuesta) => {
  try {
    const url = new URL(pedido.url, 'http://localhost');
    let archivo = resolve(raiz, `.${decodeURIComponent(url.pathname)}`);
    const ruta = relative(raiz, archivo);
    if (ruta === '..' || ruta.startsWith(`..${sep}`) || isAbsolute(ruta)) {
      respuesta.writeHead(404).end();
      return;
    }
    if ((await stat(archivo)).isDirectory()) archivo = join(archivo, 'index.html');
    const datos = await stat(archivo);
    respuesta.writeHead(200, { 'Content-Type': tipos[extname(archivo)] ?? 'application/octet-stream', 'Content-Length': datos.size });
    if (pedido.method === 'HEAD') respuesta.end();
    else createReadStream(archivo).pipe(respuesta);
  } catch {
    respuesta.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Página no encontrada.');
  }
}).listen(puerto, '127.0.0.1', () => {
  console.log(`Vista local: http://127.0.0.1:${puerto}`);
});
