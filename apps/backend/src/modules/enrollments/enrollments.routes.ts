import { Router } from 'express';
import { EnrollmentsController } from './enrollments.controller';

const router = Router();
const controller = new EnrollmentsController();

router.get('/', controller.list);
router.post('/', controller.create);

export { router as enrollmentsRoutes };
