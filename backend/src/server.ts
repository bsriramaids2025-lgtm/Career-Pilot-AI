import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import apiRoutes from './routes/api';
import authRoutes from './routes/auth';
import { corsMiddleware, helmetMiddleware, safeErrorHandler, sanitizeInputs } from './middleware/security';
import { performanceLogger } from './middleware/performanceAndValidation';

dotenv.config();

const app = express();
const PORT = 3000;

// Configure trust proxy for Cloud Run and reverse proxy headers
app.set('trust proxy', 1);

// Performance & Security Middlewares
app.use(performanceLogger);
app.use(helmetMiddleware);
app.use(corsMiddleware);

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(sanitizeInputs);

// Auth & API Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1', apiRoutes);

// ----------------------------------------------------
// VITE MIDDLEWARE / STATIC SERVING & ERROR HANDLING
// ----------------------------------------------------
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  // Safe Centralized Error Handler
  app.use(safeErrorHandler);

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CareerPilot AI Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();

