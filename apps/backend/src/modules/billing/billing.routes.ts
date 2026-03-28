import { Router } from 'express';
import { BillingController } from './billing.controller';

const router = Router();
const controller = new BillingController();

router.get('/', controller.list);
router.post('/', controller.create);

export { router as billingRoutes };
