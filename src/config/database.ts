import { DataSource } from 'typeorm';
import { User } from '../models/user.model';
import dotenv from 'dotenv';

dotenv.config();

export const AppDataSource = new DataSource({
  type: 'mongodb',
  url: process.env.MONGODB_URI,
  database: process.env.MONGODB_AUTH_DB || 'quickmath_auth',
  synchronize: true,
  logging: true,
  entities: [User],
});

export const initDatabase = async () => {
  try {
    await AppDataSource.initialize();
    console.log('📦 Auth Service DB connected');
    
    const repo = AppDataSource.getRepository(User);
    const count = await repo.count();
    console.log('Users in DB:', count);
  } catch (error) {
    console.error('Error connecting to Auth DB:', error);
  }
};
