import { Request, Response, NextFunction } from 'express';
import { AuthService } from './auth.service';

export class AuthController {
  private authService = new AuthService();

  login = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { email, password } = req.body;
      const data = await this.authService.login(email, password, req.tenantId);
      res.json({ success: true, data });
    } catch (err) {
      next(err);
    }
  };

  signup = async (req: Request, res: Response, next: NextFunction) => {
    try {
      // Mock signup
      res.json({ success: true, data: { message: 'Signed up successfully' } });
    } catch (err) {
      next(err);
    }
  };

  me = async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({ success: true, data: { user: req.user } });
    } catch (err) {
      next(err);
    }
  };
}
