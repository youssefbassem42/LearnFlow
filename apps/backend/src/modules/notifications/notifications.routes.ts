import { Router } from 'express';
import { NotificationsController } from './notifications.controller';

const router = Router();
const controller = new NotificationsController();

router.get('/', controller.list);
router.post('/', controller.create);

export { router as notificationsRoutes };
