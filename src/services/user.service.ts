import { User } from '../models/user.model';
import { AppDataSource } from '../config/database';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { ObjectId } from 'mongodb';

export class UserService {
  private userRepo = AppDataSource.getRepository(User);

  async register(username: string, password: string) {
    const existing = await this.userRepo.findOne({ where: { username } });
    if (existing) {
      throw new Error('El usuario ya existe');
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User();
    user.username = username;
    user.password = hashedPassword;
    user.gamesPlayed = 0;
    user.gamesWon = 0;
    user.totalScore = 0;

    const savedUser = await this.userRepo.save(user);
    return { id: savedUser._id, username: savedUser.username };
  }

  async login(username: string, password: string) {
    const user = await this.userRepo.findOne({ where: { username } });
    if (!user) {
      throw new Error('Usuario o contraseña incorrectos');
    }

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      throw new Error('Usuario o contraseña incorrectos');
    }

    const userId = user._id;
    const token = jwt.sign(
      { id: userId, username: user.username },
      process.env.JWT_SECRET || 'secret_key',
      { expiresIn: '7d' }
    );

    return { token, user: { id: userId, username: user.username } };
  }

  async getProfile(userId: string) {
    try {
      const objectId = new ObjectId(userId);
      const user = await this.userRepo.findOne({ where: { _id: objectId } as any });
      if (!user) return null;
      
      return {
        id: user._id,
        username: user.username,
        gamesPlayed: user.gamesPlayed,
        gamesWon: user.gamesWon,
        totalScore: user.totalScore,
      };
    } catch (error) {
      console.error('Error getting profile:', error);
      return null;
    }
  }

  async updateStats(userId: string, won: boolean, score: number) {
    try {
      const objectId = new ObjectId(userId);
      const user = await this.userRepo.findOne({ where: { _id: objectId } as any });
      if (!user) return;

      user.gamesPlayed += 1;
      if (won) user.gamesWon += 1;
      user.totalScore += score;
      await this.userRepo.save(user);
    } catch (error) {
      console.error('Error updating stats:', error);
    }
  }
}