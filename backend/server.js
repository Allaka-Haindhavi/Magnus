const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const { testConnection } = require('./config/db');
const { initDatabase } = require('./database/init');
const employeeRoutes = require('./routes/employeeRoutes');
const imageRoutes = require('./routes/imageRoutes');
const { UPLOAD_DIR } = require('./middleware/uploadMiddleware');
const { notFoundHandler, errorHandler } = require('./middleware/errorHandler');

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';

app.use(
  cors({
    origin: [CLIENT_URL, 'http://127.0.0.1:5173', 'http://localhost:4173'],
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));

// Static serving of uploaded images
app.use('/uploads', express.static(UPLOAD_DIR, { dotfiles: 'deny' }));

// Health check
app.get('/api/health', async (_req, res) => {
  try {
    await testConnection();
    res.json({ success: true, status: 'ok', database: 'connected' });
  } catch (err) {
    res.status(503).json({
      success: false,
      status: 'degraded',
      database: 'disconnected',
      message: err.message,
    });
  }
});

// Intentionally broken link endpoints for the Links module testing
app.get('/api/links/broken/:id', (req, res) => {
  res
    .status(404)
    .send(`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>404 Not Found</title><style>body{font-family:'Source Sans Pro',Arial,sans-serif;background:#ecf0f5;color:#333;display:flex;align-items:center;justify-content:center;height:100vh;margin:0}.card{background:#fff;padding:36px 48px;border-top:3px solid #dd4b39;box-shadow:0 1px 3px rgba(0,0,0,.12);max-width:480px;text-align:center}h1{color:#dd4b39;font-size:48px;margin:0 0 8px}p{color:#666;line-height:1.5}a{display:inline-block;margin-top:16px;padding:8px 18px;background:#3c8dbc;color:#fff;text-decoration:none;border-radius:3px}</style></head><body><div class="card"><h1>404</h1><h2>Broken Link #${String(req.params.id).replace(/[^0-9a-zA-Z_-]/g, '')}</h2><p>This destination intentionally returns an HTTP 404 Not Found error to simulate a broken link, similar to the Magnus reference website.</p><a href="${CLIENT_URL}/more/links">Return to Links</a></div></body></html>`);
});

// REST API routes
app.use('/api/employees', employeeRoutes);
app.use('/api/images', imageRoutes);

// Optional: serve built frontend in production
const distPath = path.join(__dirname, '..', 'frontend', 'dist');
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(distPath));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api/') || req.path.startsWith('/uploads/')) {
      return next();
    }
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

app.use('/api/*', notFoundHandler);
app.use(errorHandler);

async function startServer() {
  try {
    await initDatabase({ seed: true });
    console.log('Connected to MySQL database and ensured schema is ready.');
  } catch (err) {
    console.warn(
      'Warning: Could not initialize MySQL database on startup:',
      err.message
    );
    console.warn(
      'Server will still start. Please start MySQL and run "npm run db:init" inside backend/.'
    );
  }

  app.listen(PORT, () => {
    console.log(`Magnus backend API listening on http://localhost:${PORT}`);
  });
}

startServer();
