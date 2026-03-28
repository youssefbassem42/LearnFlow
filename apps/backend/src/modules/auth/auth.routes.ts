import { Router } from 'express';
import { AuthController } from './auth.controller';
import { requireAuth } from '../../shared/middlewares/auth';

const router = Router();
const controller = new AuthController();

router.post('/login', controller.login);
router.post('/signup', controller.signup);
router.get('/me', requireAuth, controller.me);

export { router as authRoutes };
