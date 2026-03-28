import { Request, Response, NextFunction } from 'express';
import { TenantsService } from './tenants.service';

export class TenantsController {
  private tenantsService = new TenantsService();

  listTenants = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await this.tenantsService.list();
      res.json({ success: true, data });
    } catch (err) {
      next(err);
    }
  };

  createTenant = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await this.tenantsService.create(req.body);
      res.status(201).json({ success: true, data });
    } catch (err) {
      next(err);
    }
  };

  getCurrentTenant = async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (!req.tenantId) throw Object.assign(new Error('No tenant context'), { status: 400 });
      const data = await this.tenantsService.getById(req.tenantId);
      res.json({ success: true, data });
    } catch (err) {
      next(err);
    }
  };

  updateCurrentTenant = async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (!req.tenantId) throw Object.assign(new Error('No tenant context'), { status: 400 });
      const data = await this.tenantsService.update(req.tenantId, req.body);
      res.json({ success: true, data });
    } catch (err) {
      next(err);
    }
  };
}
