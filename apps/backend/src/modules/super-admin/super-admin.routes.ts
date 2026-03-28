import { Router } from 'express';
import { SuperAdminController } from './super-admin.controller';

const router = Router();
const controller = new SuperAdminController();

router.get('/', controller.list);
router.post('/', controller.create);

export { router as superAdminRoutes };
