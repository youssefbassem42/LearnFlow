import { Router } from 'express';
import { UsersController } from './users.controller';

const router = Router();
const controller = new UsersController();

router.get('/', controller.list);
router.post('/', controller.create);

export { router as usersRoutes };
