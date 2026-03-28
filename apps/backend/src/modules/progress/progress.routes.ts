import { Router } from 'express';
import { ProgressController } from './progress.controller';

const router = Router();
const controller = new ProgressController();

router.get('/', controller.list);
router.post('/', controller.create);

export { router as progressRoutes };
