import { Request, Response } from 'express';
import { UserService } from '../services/user.service';

export class UserController {
  private userService: UserService;

  constructor() {
    this.userService = new UserService();
  }

  async register(req: Request, res: Response) {
    try {
      const { username, password } = req.body;
      if (!username || !password) {
        return res.status(400).json({ message: 'Faltan datos requeridos' });
      }
      console.log('UserController.register: attempting register for:', username);
      const result = await this.userService.register(username, password);
      console.log('UserController.register: result:', result);
      res.status(201).json(result);
    } catch (error: any) {
      console.log('UserController.register: error:', error.message);
      res.status(400).json({ message: error.message });
    }
  }

  async login(req: Request, res: Response) {
    try {
      const { username, password } = req.body;
      if (!username || !password) {
        return res.status(400).json({ message: 'Faltan datos requeridos' });
      }
      console.log('UserController.login: attempting login for:', username);
      const result = await this.userService.login(username, password);
      console.log('UserController.login: result:', result);
      res.json(result);
    } catch (error: any) {
      console.log('UserController.login: error:', error.message);
      res.status(401).json({ message: error.message });
    }
  }

  async getProfile(req: Request, res: Response) {
    try {
      const userId = (req as any).userId;
      const profile = await this.userService.getProfile(userId);
      if (!profile) {
        return res.status(404).json({ message: 'Usuario no encontrado' });
      }
      res.json(profile);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }
}
