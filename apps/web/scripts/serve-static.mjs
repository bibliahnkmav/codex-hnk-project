import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const MIME_TYPES = {
  '.css': 'text/css; charset=utf-8',
  '.gif': 'image/gif',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
};

function normalizeBasePath(value = '') {
  const trimmed = String(value).trim();
  if (!trimmed || trimmed === '/') return '';
  return '/' + trimmed.split('/').filter(Boolean).join('/');
}

function resolveRequestPath(pathname, basePath) {
  let route = pathname;
  if (basePath) {
    if (route === basePath) route = '/';
    else if (route.startsWith(basePath + '/')) route = route.slice(basePath.length);
    else return null;
  }
  let decoded;
  try {
    decoded = decodeURIComponent(route);
  } catch {
    return null;
  }
  const normalized = path.posix.normalize('/' + decoded.replaceAll('\\', '/'));
  if (normalized.split('/').includes('..')) return null;
  return normalized;
}

export function createStaticServer({ root, basePath = '', host = '127.0.0.1' } = {}) {
  if (!root) throw new TypeError('Static export root is required.');
  const resolvedRoot = path.resolve(root);
  const prefix = normalizeBasePath(basePath);

  return createServer(async (request, response) => {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      response.writeHead(405, { allow: 'GET, HEAD' });
      response.end();
      return;
    }

    let pathname;
    try {
      pathname = new URL(request.url ?? '/', 'http://localhost').pathname;
    } catch {
      response.writeHead(400);
      response.end('Bad request');
      return;
    }

    const route = resolveRequestPath(pathname, prefix);
    if (route === null) {
      response.writeHead(404);
      response.end('Not found');
      return;
    }

    let candidate = path.resolve(resolvedRoot, '.' + route);
    if (candidate !== resolvedRoot && !candidate.startsWith(resolvedRoot + path.sep)) {
      response.writeHead(404);
      response.end('Not found');
      return;
    }

    try {
      let fileInfo = await stat(candidate);
      if (fileInfo.isDirectory()) {
        candidate = path.join(candidate, 'index.html');
        fileInfo = await stat(candidate);
      } else if (!path.extname(candidate)) {
        candidate = path.join(candidate, 'index.html');
        fileInfo = await stat(candidate);
      }
      if (!fileInfo.isFile()) throw new Error('Not a file');

      const body = request.method === 'HEAD' ? null : await readFile(candidate);
      response.writeHead(200, {
        'content-type': MIME_TYPES[path.extname(candidate).toLowerCase()] ?? 'application/octet-stream',
        'content-length': fileInfo.size,
        'x-content-type-options': 'nosniff',
      });
      response.end(body);
    } catch {
      response.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
      response.end('Not found');
    }
  });
}

async function main() {
  const root = process.env.STATIC_EXPORT_DIR ?? path.resolve(process.cwd(), 'apps/web/out');
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
  const host = process.env.HOST ?? '127.0.0.1';
  const port = Number(process.env.PORT ?? 3000);
  if (!Number.isInteger(port) || port < 0 || port > 65535) throw new TypeError('PORT must be an integer from 0 to 65535.');

  const server = createStaticServer({ root, basePath, host });
  server.listen(port, host, () => {
    const address = server.address();
    process.stdout.write('Static export serving ' + root + ' at http://' + host + ':' + address.port + normalizeBasePath(basePath) + '\\n');
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  main().catch(error => {
    process.stderr.write(String(error?.stack ?? error) + '\\n');
    process.exitCode = 1;
  });
}
