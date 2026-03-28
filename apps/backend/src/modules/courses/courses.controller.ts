import { Request, Response, NextFunction } from 'express';
import { CoursesService } from './courses.service';

export class CoursesController {
  private service = new CoursesService();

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
