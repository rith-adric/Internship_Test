import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import sql from 'mssql';
import routes from './routes/index.js';
import errorMiddleware from './middlewares/error.middleware.js';
import loggerMiddleware from './middlewares/logger.middleware.js';
import dbConfig from './config/database.js';

dotenv.config();

const app = express();

// Middleware
app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(loggerMiddleware);

// Health check endpoint
app.get('/health', async (req, res) => {
  try {
    const pool = await sql.connect(dbConfig);
    await pool.request().query('SELECT 1');

    res.json({
      status: 'OK',
      timestamp: new Date().toISOString(),
      database: dbConfig.database,
      db_connected: true
    });
  } catch (error) {
    res.status(500).json({
      status: 'ERROR',
      timestamp: new Date().toISOString(),
      database: dbConfig.database,
      db_connected: false,
      error: error.message
    });
  }
});

// API routes
app.use('/', routes);

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ 
    success: false, 
    message: `Route not found: ${req.method} ${req.originalUrl}` 
  });
});

// Global error handler
app.use(errorMiddleware);

export default app;
