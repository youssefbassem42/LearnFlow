import { Request, Response, NextFunction } from 'express';

declare global {
  namespace Express {
    interface Request {
      tenantId?: string;
    }
  }
}

export const tenantResolver = (req: Request, res: Response, next: NextFunction) => {
  const host = req.hostname; // e.g. acme.lvh.me
  
  // Ignore IP addresses, localhost, or root domains
  if (host === 'localhost' || host === '127.0.0.1' || host === 'lvh.me') {
    return next();
  }

  // Parse subdomain
  const parts = host.split('.');
  if (parts.length >= 3) {
    const subdomain = parts[0];
    if (subdomain !== 'admin') {
      req.tenantId = subdomain;
    }
  }
  
  next();
};
