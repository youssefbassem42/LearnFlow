import { Request, Response, NextFunction } from 'express';
import { QuizzesService } from './quizzes.service';

export class QuizzesController {
  private service = new QuizzesService();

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
