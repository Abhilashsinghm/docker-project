const http = require('node:http');

function createAppServer() {
  return http.createServer((req, res) => {
    const url = req.url || '/';

    if (url === '/healthz' || url === '/readyz') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ status: 'ok', service: 'nextops-service' }));
      return;
    }

    if (url === '/api/info') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(
        JSON.stringify({
          service: 'nextops-service',
          runtime: process.version,
          uptimeSeconds: Math.floor(process.uptime()),
          nonRootUid: typeof process.getuid === 'function' ? process.getuid() : null,
        })
      );
      return;
    }

    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Not Found' }));
  });
}

if (require.main === module) {
  const port = Number(process.env.PORT || 3000);
  const server = createAppServer();

  server.listen(port, '0.0.0.0', () => {
    console.log(`nextops-service listening on port ${port}`);
  });

  const shutdown = (signal) => {
    console.log(`Received ${signal}, shutting down gracefully...`);
    server.close(() => process.exit(0));
  };

  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));
}

module.exports = { createAppServer };
