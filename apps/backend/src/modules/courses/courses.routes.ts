import { Router } from 'express';
import { CoursesController } from './courses.controller';

const router = Router();
const controller = new CoursesController();

router.get('/', controller.list);
router.post('/', controller.create);

export { router as coursesRoutes };
