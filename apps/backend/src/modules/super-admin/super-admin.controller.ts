import { Request, Response, NextFunction } from 'express';
import { SuperAdminService } from './super-admin.service';

export class SuperAdminController {
  private service = new SuperAdminService();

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
