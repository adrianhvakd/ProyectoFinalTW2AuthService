import { Router } from 'express';
import type { Router as ExpressRouter } from 'express';
import { UserController } from '../controllers/user.controller';
import { authMiddleware } from '../middleware/auth.middleware';

export class UserRoutes {
  private router: ExpressRouter = Router();
  private controller = new UserController();

  constructor() {
    this.router.post('/register', (req, res) => this.controller.register(req, res));
    this.router.post('/login', (req, res) => this.controller.login(req, res));
    this.router.get('/profile', authMiddleware, (req, res) => this.controller.getProfile(req, res));
  }

  getRouter(): ExpressRouter {
    return this.router;
  }
}
