import 'reflect-metadata';
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { initDatabase } from './config/database';
import { UserRoutes } from './routes/user.routes';

dotenv.config();

const app = express();
const PORT = process.env.AUTH_PORT || 3001;

app.use(cors());
app.use(express.json());

const userRoutes = new UserRoutes();
app.use('/api/auth', userRoutes.getRouter());

app.get('/health', (req, res) => {
  res.json({ service: 'auth', status: 'ok' });
});

const start = async () => {
  await initDatabase();
  app.listen(PORT, () => {
    console.log(`🔐 Auth Service running on port ${PORT}`);
  });
};

start();
