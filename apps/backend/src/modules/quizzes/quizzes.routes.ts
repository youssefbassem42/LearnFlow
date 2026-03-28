import { Router } from 'express';
import { QuizzesController } from './quizzes.controller';

const router = Router();
const controller = new QuizzesController();

router.get('/', controller.list);
router.post('/', controller.create);

export { router as quizzesRoutes };
