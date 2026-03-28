import { Router } from 'express';
import { TenantsController } from './tenants.controller';
import { requireAuth } from '../../shared/middlewares/auth';
import { requireRoles } from '../../shared/middlewares/rbac';
import { Role } from '@learnflow/shared';

const router = Router();
const controller = new TenantsController();

// Super admin routes
router.get('/', requireAuth, requireRoles([Role.SUPER_ADMIN]), controller.listTenants);
router.post('/', requireAuth, requireRoles([Role.SUPER_ADMIN]), controller.createTenant);

// Tenant admin routes
router.get('/current', requireAuth, requireRoles([Role.TENANT_ADMIN]), controller.getCurrentTenant);
router.put('/current', requireAuth, requireRoles([Role.TENANT_ADMIN]), controller.updateCurrentTenant);

export { router as tenantRoutes };
