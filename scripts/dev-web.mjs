import { createServer } from 'node:http';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { cwd } from 'node:process';

const host = '0.0.0.0';
const port = 8080;
const rootDir = join(cwd(), 'src');

const mimeTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

function resolveFile(pathname) {
  const safePath = normalize(decodeURIComponent(pathname)).replace(/^\/+/, '');
  const requested = join(rootDir, safePath);

  if (!requested.startsWith(rootDir)) {
    return null;
  }

  if (existsSync(requested) && statSync(requested).isFile()) {
    return requested;
  }

  if (existsSync(requested) && statSync(requested).isDirectory()) {
    const indexPath = join(requested, 'index.html');
    if (existsSync(indexPath)) {
      return indexPath;
    }
  }

  const fallback = join(rootDir, 'index.html');
  return existsSync(fallback) ? fallback : null;
}

const server = createServer((req, res) => {
  const url = new URL(req.url || '/', `http://${host}:${port}`);
  const filePath = resolveFile(url.pathname);

  if (!filePath) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not Found');
    return;
  }

  const contentType = mimeTypes[extname(filePath)] || 'application/octet-stream';
  res.writeHead(200, { 'Content-Type': contentType });
  createReadStream(filePath).pipe(res);
});

server.listen(port, host, () => {
  console.log(`Web server running at http://localhost:${port}`);
});
