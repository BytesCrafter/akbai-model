import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const assets = {
  '/': ['index.html', 'text/html; charset=utf-8'],
  '/index.html': ['index.html', 'text/html; charset=utf-8'],
  '/guide.css': ['guide.css', 'text/css; charset=utf-8'],
  '/search.js': ['search.js', 'text/javascript; charset=utf-8'],
};
export function createGuideServer() {
  return createServer(async (req, res) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'no-referrer');
    res.setHeader('Content-Security-Policy', "default-src 'none'; script-src 'self'; style-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'");
    if (!['GET','HEAD'].includes(req.method)) {
      res.writeHead(405, {Allow:'GET, HEAD'}).end();
      return;
    }
    const pathname = (req.url ?? '/').split('?')[0];
    if (!Object.hasOwn(assets, pathname)) {
      res.writeHead(404, {'Content-Type':'text/plain; charset=utf-8'}).end('Not found');
      return;
    }
    const [file, type] = assets[pathname];
    try {
      const body = await readFile(new URL(file, import.meta.url));
      res.writeHead(200, {'Content-Type':type,'Content-Length':body.length,'Cache-Control':'no-cache'});
      res.end(req.method === 'HEAD' ? undefined : body);
    } catch {
      res.writeHead(500, {'Content-Type':'text/plain; charset=utf-8'}).end('Guide unavailable');
    }
  });
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number(process.env.PORT ?? '4173');
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('Invalid PORT');
  createGuideServer().listen(port, process.env.HOST ?? '127.0.0.1', () => {
    console.log('AkbAI developer guide ready on port ' + port);
  });
}
