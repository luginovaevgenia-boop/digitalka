// Локальный сервер для разработки; при публикации на GitHub Pages не используется.
import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
const args = process.argv.slice(2);
const arg = (key, fallback) => args.includes(key) ? args[args.indexOf(key) + 1] : fallback;
const root = path.resolve(import.meta.dirname, '..');
const port = Number(arg('--port', process.env.PORT || 3000));
const host = arg('--host', '0.0.0.0');
const types = { '.html':'text/html; charset=utf-8', '.css':'text/css; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.mjs':'text/javascript; charset=utf-8', '.json':'application/json; charset=utf-8', '.webmanifest':'application/manifest+json', '.svg':'image/svg+xml', '.png':'image/png', '.woff':'font/woff' };
http.createServer(async (req,res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    const relative = decodeURIComponent(url.pathname).replace(/^\/digitalka(?=\/|$)/, '');
    const file = path.resolve(root, '.' + relative);
    if (!file.startsWith(root + path.sep) && file !== root) { res.writeHead(403); res.end(); return; }
    const resolved = (await stat(file)).isDirectory() ? path.join(file, 'index.html') : file;
    res.writeHead(200, { 'Content-Type': types[path.extname(resolved)] || 'application/octet-stream', 'Cache-Control':'no-cache' });
    res.end(await readFile(resolved));
  } catch { res.writeHead(404); res.end('Not found'); }
}).listen(port,host,() => console.log(`Диджиталка: http://${host}:${port}`));
