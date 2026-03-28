import { Router } from 'express';
import { AssignmentsController } from './assignments.controller';

const router = Router();
const controller = new AssignmentsController();

router.get('/', controller.list);
router.post('/', controller.create);

export { router as assignmentsRoutes };
