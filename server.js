// Bağımlılıksız statik sunucu. Railway PORT ortam değişkenini otomatik verir.
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const ROOT = path.join(__dirname, 'public');

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json',
};

function send(res, status, body, headers = {}) {
  res.writeHead(status, { 'X-Content-Type-Options': 'nosniff', ...headers });
  res.end(body);
}

const server = http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return send(res, 405, 'Method Not Allowed', { Allow: 'GET, HEAD' });
  }

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  } catch {
    return send(res, 400, 'Bad Request');
  }

  if (pathname === '/health') {
    return send(res, 200, 'ok', { 'Content-Type': 'text/plain; charset=utf-8' });
  }

  if (pathname.endsWith('/')) pathname += 'index.html';
  let file = path.normalize(path.join(ROOT, pathname));
  if (!file.startsWith(ROOT + path.sep)) return send(res, 403, 'Forbidden');

  fs.readFile(file, (err, data) => {
    if (err) {
      // Uzantısız bilinmeyen yollar tek sayfa uygulamasına düşer.
      if (!path.extname(pathname)) {
        return fs.readFile(path.join(ROOT, 'index.html'), (e2, html) =>
          e2
            ? send(res, 404, 'Not Found')
            : send(res, 200, html, { 'Content-Type': TYPES['.html'], 'Cache-Control': 'no-cache' })
        );
      }
      return send(res, 404, 'Not Found');
    }
    const ext = path.extname(file).toLowerCase();
    send(res, 200, req.method === 'HEAD' ? '' : data, {
      'Content-Type': TYPES[ext] || 'application/octet-stream',
      'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=300',
    });
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Etkin çalışıyor: http://localhost:${PORT}`);
});
