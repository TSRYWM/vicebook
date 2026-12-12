import { createReadStream } from 'node:fs'
import { stat } from 'node:fs/promises'
import { createServer } from 'node:http'
import { extname, join, resolve, sep } from 'node:path'

const root = resolve('dist')
const assetsRoot = join(root, 'assets') + sep
const port = Number(process.env.PORT) || 4173

const types = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
}

async function fileAt(path) {
  try {
    const info = await stat(path)
    return info.isFile() ? info : null
  } catch {
    return null
  }
}

const server = createServer(async (req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { Allow: 'GET, HEAD' })
    res.end()
    return
  }

  const url = new URL(req.url ?? '/', 'http://localhost')
  let pathname

  try {
    pathname = decodeURIComponent(url.pathname)
  } catch {
    res.writeHead(400)
    res.end('Bad request')
    return
  }

  let file = join(root, pathname)

  if (file !== root && !file.startsWith(root + sep)) {
    res.writeHead(403)
    res.end('Forbidden')
    return
  }

  let info = await fileAt(file)

  if (!info && (pathname.startsWith('/assets/') || extname(pathname))) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' })
    res.end('Not found')
    return
  }

  if (!info) {
    file = join(root, 'index.html')
    info = await fileAt(file)
  }

  if (!info) {
    res.writeHead(500)
    res.end('Build output missing')
    return
  }

  const ext = extname(file).toLowerCase()
  const headers = {
    'Cache-Control': 'no-cache',
    'Content-Length': info.size,
    'Content-Type': types[ext] ?? 'application/octet-stream',
    'X-Content-Type-Options': 'nosniff',
  }

  if (file.startsWith(assetsRoot)) {
    headers['Cache-Control'] = 'public, max-age=31536000, immutable'
  }

  res.writeHead(200, headers)

  if (req.method === 'HEAD') {
    res.end()
    return
  }

  const stream = createReadStream(file)
  stream.on('error', () => res.destroy())
  stream.pipe(res)
})

server.listen(port, '0.0.0.0', () => {
  console.log(`Vicebook is on port ${port}`)
})
