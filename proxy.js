const http = require('http');
const net = require('net');

const PORT = 8080;
const BLOCKED_PATTERNS = [
  'adex-rtb.com',
  'adsafeprotected.com',
  'analyticsnew.overwolf.com',
  'googlesyndication.com',
  'doubleclick.net',
  'smartadserver.com',
  'adsrvr.org',
  'yieldmo.com',
  'dxkulture.com',
  'amazon-adsystem.com',
  'adnxs.com',
  'criteo.com',
  'pubmatic.com',
  'rubiconproject.com',
  'openx.net',
  'overwolf.com/monsdk',
  'content.overwolf.com/libs/ads',
  'content.overwolf.com/v2/house-ads',
  'content.overwolf.com/v3/ads-manager',
  'owads'
];

const server = http.createServer((req, res) => {
  try {
    const targetUrl = new URL(req.url.startsWith('http') ? req.url : `http://${req.headers.host}${req.url}`);
    const fullString = targetUrl.href;

    if (BLOCKED_PATTERNS.some(p => fullString.includes(p))) {
      res.writeHead(403, { 'Content-Type': 'text/plain' });
      res.end('Blocked');
      return;
    }

    const options = {
      hostname: targetUrl.hostname,
      port: targetUrl.port || (targetUrl.protocol === 'https:' ? 443 : 80),
      path: targetUrl.pathname + targetUrl.search,
      method: req.method,
      headers: req.headers
    };

    const proxyReq = http.request(options, proxyRes => {
      res.writeHead(proxyRes.statusCode, proxyRes.headers);
      proxyRes.pipe(res, { end: true });
    });

    proxyReq.on('error', () => {
      res.writeHead(502);
      res.end();
    });

    req.pipe(proxyReq, { end: true });
  } catch (err) {
    res.writeHead(400);
    res.end('Bad Request');
  }
});

server.on('connect', (req, clientSocket, head) => {
  try {
    const targetUrl = new URL(`http://${req.url}`);
    const fullString = targetUrl.href;

    if (BLOCKED_PATTERNS.some(p => fullString.includes(p))) {
      clientSocket.write('HTTP/1.1 403 Forbidden\r\n\r\n');
      clientSocket.end();
      return;
    }

    const serverSocket = net.connect(targetUrl.port || 443, targetUrl.hostname, () => {
      clientSocket.write('HTTP/1.1 200 Connection Established\r\n\r\n');
      serverSocket.write(head);
      serverSocket.pipe(clientSocket);
      clientSocket.pipe(serverSocket);
    });

    serverSocket.on('error', () => {
      clientSocket.end();
    });
  } catch (err) {
    clientSocket.end();
  }
});

server.listen(PORT, '127.0.0.1', () => {
  // Proxy active, silent start
});
