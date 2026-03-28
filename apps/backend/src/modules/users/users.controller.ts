import { Request, Response, NextFunction } from 'express';
import { UsersService } from './users.service';

export class UsersController {
  private service = new UsersService();

  list = async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({ success: true, data: [] });
    } catch (err) { next(err); }
  };

  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.status(201).json({ success: true, data: {} });
    } catch (err) { next(err); }
  };
}
