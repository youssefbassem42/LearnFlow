import { Router } from 'express';
import { SectionsController } from './sections.controller';

const router = Router();
const controller = new SectionsController();

router.get('/', controller.list);
router.post('/', controller.create);

export { router as sectionsRoutes };
