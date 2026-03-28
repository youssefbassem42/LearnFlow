import { Router } from 'express';
import { LessonsController } from './lessons.controller';

const router = Router();
const controller = new LessonsController();

router.get('/', controller.list);
router.post('/', controller.create);

export { router as lessonsRoutes };
