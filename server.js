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
  '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml',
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

function send(res, code, body, type = 'application/json') {
  res.writeHead(code, { 'Content-Type': type, 'Cache-Control': 'no-store' });
  res.end(typeof body === 'string' || Buffer.isBuffer(body) ? body : JSON.stringify(body));
}

function serveFile(res, file, inline = true) {
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) return send(res, 404, 'No encontrado', 'text/plain; charset=utf-8');
    const ext = path.extname(file).toLowerCase();
    // no-cache: el navegador revalida y siempre ve la última versión de la página
    const headers = { 'Content-Type': MIME[ext] || 'application/octet-stream', 'Content-Length': st.size, 'Cache-Control': 'no-cache' };
    if (!inline) headers['Content-Disposition'] = `attachment; filename="${encodeURIComponent(path.basename(file))}"`;
    res.writeHead(200, headers);
    fs.createReadStream(file).pipe(res);
  });
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://x');
  const p = decodeURIComponent(url.pathname);

  if (req.method === 'GET' && p === '/api/info') {
    return send(res, 200, { port: PORT, ips: lanIPs() });
  }

  if (req.method === 'POST' && p === '/api/upload') {
    const name = safeName(url.searchParams.get('name'));
    const id = crypto.randomBytes(4).toString('hex');
    const fileName = `${id}-${name}`;
    const dest = path.join(UPLOADS, fileName);
    let size = 0;
    const ws = fs.createWriteStream(dest);
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > MAX_BYTES) { req.destroy(); ws.destroy(); fs.rm(dest, () => {}); }
    });
    req.pipe(ws);
    ws.on('finish', () => {
      const ip = lanIPs()[0] || 'localhost';
      send(res, 200, {
        file: fileName, size,
        url: `http://${ip}:${PORT}/f/${encodeURIComponent(fileName)}`,
        localUrl: `http://localhost:${PORT}/f/${encodeURIComponent(fileName)}`,
      });
    });
    ws.on('error', () => send(res, 500, { error: 'No se pudo guardar' }));
    return;
  }

  if (req.method === 'GET' && p.startsWith('/f/')) {
    const file = path.join(UPLOADS, path.basename(p.slice(3)));
    return serveFile(res, file, url.searchParams.get('dl') !== '1');
  }

  if (req.method === 'GET') {
    const rel = p === '/' ? 'index.html' : p.replace(/^\/+/, '');
    const file = path.normalize(path.join(PUBLIC, rel));
    if (!file.startsWith(PUBLIC)) return send(res, 403, 'Prohibido', 'text/plain');
    return serveFile(res, file);
  }

  send(res, 405, 'Método no permitido', 'text/plain');
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`\n  QR Studio listo en  http://localhost:${PORT}`);
  for (const ip of lanIPs()) console.log(`  En tu red WiFi:     http://${ip}:${PORT}`);
  console.log('\n  Deja esta ventana abierta mientras uses los QR de archivos.\n');
});
