// QR Studio - servidor local sin dependencias
// Sirve la web y guarda archivos subidos para que el QR apunte a ellos
// (cualquier teléfono en la misma red WiFi puede abrirlos).
const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');
const crypto = require('crypto');

const PORT = Number(process.env.PORT) || 5190;
const PUBLIC = path.join(__dirname, 'public');
const UPLOADS = path.join(__dirname, 'uploads');
const MAX_BYTES = 300 * 1024 * 1024; // 300 MB
fs.mkdirSync(UPLOADS, { recursive: true });

const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif',
  '.webp': 'image/webp', '.avif': 'image/avif', '.bmp': 'image/bmp', '.ico': 'image/x-icon',
  '.pdf': 'application/pdf', '.txt': 'text/plain; charset=utf-8', '.mp4': 'video/mp4',
  '.webm': 'video/webm', '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.ogg': 'audio/ogg',
  '.doc': 'application/msword',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  '.xls': 'application/vnd.ms-excel',
  '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  '.ppt': 'application/vnd.ms-powerpoint',
  '.pptx': 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  '.zip': 'application/zip', '.csv': 'text/csv; charset=utf-8',
};

function lanIPs() {
  const out = [];
  for (const [name, list] of Object.entries(os.networkInterfaces())) {
    for (const n of list || []) {
      if (n.family !== 'IPv4' || n.internal) continue;
      let score = 0;
      if (/wi-?fi|wlan|wireless/i.test(name)) score += 3;           // WiFi primero
      if (/vethernet|virtualbox|vmware|hyper-v|wsl|docker|vpn|tailscale/i.test(name)) score -= 5;
      if (n.address.startsWith('192.168.56.')) score -= 4;           // VirtualBox host-only
      out.push({ ip: n.address, score });
    }
  }
  return out.sort((a, b) => b.score - a.score).map((x) => x.ip);
}

function safeName(name) {
  const base = path.basename(String(name || 'archivo'));
  return base.replace(/[^\w.\-() áéíóúñÁÉÍÓÚÑ]/g, '_').replace(/\s+/g, '_').slice(0, 120) || 'archivo';
}

// Cabeceras de seguridad para todas las respuestas
const BASE_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'X-Frame-Options': 'DENY',
  'Cross-Origin-Opener-Policy': 'same-origin',
};
// Archivos subidos: nunca pueden ejecutar código en el sitio de QR Studio
const UPLOAD_HEADERS = { ...BASE_HEADERS, 'Content-Security-Policy': "sandbox; default-src 'none'; img-src 'self'; media-src 'self'; style-src 'unsafe-inline'" };
// Tipos que un navegador ejecutaría como página o script: se descargan en vez de abrirse
const ACTIVE_EXT = new Set(['.html', '.htm', '.xhtml', '.svg', '.xml', '.js', '.mjs']);

function send(res, code, body, type = 'application/json') {
  if (res.headersSent) return res.end();
  res.writeHead(code, { ...BASE_HEADERS, 'Content-Type': type, 'Cache-Control': 'no-store' });
  res.end(typeof body === 'string' || Buffer.isBuffer(body) ? body : JSON.stringify(body));
}

function serveFile(res, file, { upload = false, download = false } = {}) {
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) return send(res, 404, 'No encontrado', 'text/plain; charset=utf-8');
    const ext = path.extname(file).toLowerCase();
    const headers = {
      // El visor de PDF del navegador no funciona en modo sandbox; corre aislado del sitio de todas formas.
      ...(upload && ext !== '.pdf' ? UPLOAD_HEADERS : BASE_HEADERS),
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Content-Length': st.size,
      // no-cache: el navegador revalida y siempre ve la última versión de la página
      'Cache-Control': upload ? 'private, max-age=3600' : 'no-cache',
    };
    if (upload && (download || ACTIVE_EXT.has(ext))) {
      const n = path.basename(file);
      headers['Content-Disposition'] = `attachment; filename="${n.replace(/[^\w.-]/g, '_')}"; filename*=UTF-8''${encodeURIComponent(n)}`;
    }
    res.writeHead(200, headers);
    const rs = fs.createReadStream(file);
    rs.on('error', () => res.destroy());
    rs.pipe(res);
  });
}

// Solo este PC puede subir archivos; los teléfonos de la red solo pueden abrirlos.
function isLocal(req) {
  const a = req.socket.remoteAddress || '';
  return a === '127.0.0.1' || a === '::1' || a === '::ffff:127.0.0.1';
}
// Evita que otra página web abierta en tu navegador suba archivos a escondidas
// (exige una cabecera propia, que obliga al navegador a pedir permiso CORS, y el mismo origen).
function sameOrigin(req) {
  if (req.headers['x-qr-studio'] !== '1') return false;
  const o = req.headers.origin;
  return !o || o === `http://localhost:${PORT}` || o === `http://127.0.0.1:${PORT}`;
}
// Protección contra DNS rebinding: solo responder a nombres de host conocidos
function validHost(req) {
  const h = String(req.headers.host || '').replace(/:\d+$/, '').replace(/^\[|\]$/g, '');
  return h === 'localhost' || h === '127.0.0.1' || h === '::1' || lanIPs().includes(h);
}

function handleUpload(req, res, url) {
  if (!isLocal(req) || !sameOrigin(req)) return send(res, 403, { error: 'Solo se puede subir desde este PC' });
  const declared = Number(req.headers['content-length']);
  if (!declared) return send(res, 411, { error: 'Falta el tamaño del archivo' });
  if (declared > MAX_BYTES) return send(res, 413, { error: 'Archivo demasiado grande (máx. 300 MB)' });

  const name = safeName(url.searchParams.get('name'));
  const fileName = `${crypto.randomBytes(8).toString('hex')}-${name}`;
  const dest = path.join(UPLOADS, fileName);
  const ws = fs.createWriteStream(dest, { flags: 'wx' });
  let size = 0, failed = false;
  const fail = (code, msg) => {
    if (failed) return; failed = true;
    ws.destroy(); fs.rm(dest, { force: true }, () => {});
    send(res, code, { error: msg }); req.resume();
  };
  req.on('data', (chunk) => { size += chunk.length; if (size > MAX_BYTES) fail(413, 'Archivo demasiado grande'); });
  req.on('aborted', () => fail(400, 'Subida cancelada'));
  req.on('error', () => fail(400, 'Subida cancelada'));
  ws.on('error', () => fail(500, 'No se pudo guardar'));
  ws.on('finish', () => {
    if (failed) return;
    const ip = lanIPs()[0] || 'localhost';
    send(res, 200, {
      file: fileName, size,
      url: `http://${ip}:${PORT}/f/${encodeURIComponent(fileName)}`,
      localUrl: `/f/${encodeURIComponent(fileName)}`,
    });
  });
  req.pipe(ws);
}

const server = http.createServer((req, res) => {
  try {
    if (!validHost(req)) return send(res, 421, 'Host no permitido', 'text/plain; charset=utf-8');
    const url = new URL(req.url, 'http://localhost');
    let p;
    try { p = decodeURIComponent(url.pathname); } catch { return send(res, 400, 'URL no válida', 'text/plain; charset=utf-8'); }
    if (p.includes('\0')) return send(res, 400, 'URL no válida', 'text/plain; charset=utf-8');

    if (req.method === 'GET' && p === '/api/info') {
      // las IP de la red solo se muestran a este PC
      return send(res, 200, { port: PORT, ips: isLocal(req) ? lanIPs() : [] });
    }
    if (req.method === 'POST' && p === '/api/upload') return handleUpload(req, res, url);

    if ((req.method === 'GET' || req.method === 'HEAD') && p.startsWith('/f/')) {
      const file = path.join(UPLOADS, path.basename(p.slice(3)));
      return serveFile(res, file, { upload: true, download: url.searchParams.get('dl') === '1' });
    }

    if (req.method === 'GET' || req.method === 'HEAD') {
      const rel = p === '/' ? 'index.html' : p.replace(/^\/+/, '');
      const file = path.resolve(PUBLIC, rel);
      const inside = path.relative(PUBLIC, file);
      if (!inside || inside.startsWith('..') || path.isAbsolute(inside)) return send(res, 403, 'Prohibido', 'text/plain; charset=utf-8');
      return serveFile(res, file);
    }

    send(res, 405, 'Método no permitido', 'text/plain; charset=utf-8');
  } catch (e) {
    console.error('Error en la petición:', e.message);
    send(res, 500, 'Error interno', 'text/plain; charset=utf-8');
  }
});
// Corta conexiones lentas o colgadas (ataque «slowloris») sin afectar subidas normales
server.headersTimeout = 15_000;
server.requestTimeout = 10 * 60_000;
server.on('clientError', (err, socket) => socket.destroy());
process.on('uncaughtException', (e) => console.error('Error inesperado (el servidor sigue activo):', e.message));

server.listen(PORT, '0.0.0.0', () => {
  console.log(`\n  QR Studio listo en  http://localhost:${PORT}`);
  for (const ip of lanIPs()) console.log(`  En tu red WiFi:     http://${ip}:${PORT}`);
  console.log('\n  Deja esta ventana abierta mientras uses los QR de archivos.\n');
});
