require('dotenv').config();
const app = require('./app');

const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || '0.0.0.0';

const server = app.listen(PORT, HOST, () => {
  console.log(`
  ╔═══════════════════════════════════════╗
  ║   Cloud Kitchen Backend Server       ║
  ╠═══════════════════════════════════════╣
  ║   Status: Running                    ║
  ║   Port: ${PORT.toString().padEnd(28)} ║
  ║   Host: ${HOST.padEnd(28)} ║
  ║   Environment: ${(process.env.NODE_ENV || 'development').padEnd(19)} ║
  ╚═══════════════════════════════════════╝
  `);
  console.log(`Server is running at http://${HOST}:${PORT}`);
  console.log(`Health check available at http://${HOST}:${PORT}/health`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  server.close(() => {
    console.log('HTTP server closed');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log('SIGINT signal received: closing HTTP server');
  server.close(() => {
    console.log('HTTP server closed');
    process.exit(0);
  });
});

module.exports = server;
