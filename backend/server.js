import './config/env.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import http from 'http';
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { connectDB } from './config/db.js';
import { UPLOAD_DIR, verifyCloudinary } from './config/cloudinary.js';
import { initializeSocket } from './utils/socket.js';
import { errorMiddleware } from './middleware/errorMiddleware.js';
import authRoutes from './routes/auth.js';
import itemRoutes from './routes/items.js';
import searchRoutes from './routes/search.js';
import recRoutes from './routes/recommendations.js';
import chatRoutes from './routes/chat.js';
import uploadRoutes from './routes/upload.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = process.env.PORT || 5000;
const clientOrigin = process.env.CLIENT_URL || 'http://localhost:5173';
const frontendPath = path.join(__dirname, '../frontend/dist');

const app = express();
const server = http.createServer(app);

app.use(
  cors({
    origin: clientOrigin,
    credentials: true,
  })
);
app.use(express.json({ limit: '10mb' }));
app.use(cookieParser());
app.use('/uploads', express.static(UPLOAD_DIR));

app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));

app.use('/api/auth', authRoutes);
app.use('/api/items', itemRoutes);
app.use('/api/search', searchRoutes);
app.use('/api/recommendations', recRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/upload', uploadRoutes);

initializeSocket(server);

if (fs.existsSync(frontendPath)) {
  app.use(express.static(frontendPath));

  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api') || req.path.startsWith('/uploads')) {
      return next();
    }
    res.sendFile(path.join(frontendPath, 'index.html'));
  });
}

app.use((req, res, next) => {
  if (req.path.startsWith('/api')) {
    return res.status(404).json({ success: false, message: 'Not found' });
  }
  res.status(404).send('Not found');
});

app.use(errorMiddleware);

connectDB()
  .then(async () => {
    const cloud = await verifyCloudinary();
    if (cloud.ok) {
      console.log('Cloudinary connected');
    } else if (process.env.CLOUDINARY_CLOUD_NAME) {
      console.warn(`Cloudinary misconfigured (${cloud.reason}). Uploads will save locally.`);
    }

    server.listen(PORT, () => {
      console.log(`CampusShelf running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('DB connection failed:', err.message);
    process.exit(1);
  });
