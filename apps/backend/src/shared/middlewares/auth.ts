import { Request, Response, NextFunction } from 'express';
import { UserContext } from '@learnflow/shared';

declare global {
  namespace Express {
    interface Request {
      user?: UserContext;
    }
  }
}

export const requireAuth = (req: Request, res: Response, next: NextFunction) => {
  // Mock authentication logic
  const authHeader = req.headers.authorization;
  
  if (!authHeader) {
    return res.status(401).json({ success: false, error: { code: 'UNAUTHORIZED', message: 'Missing token' } });
  }

  // Inject mock user context
  req.user = {
    userId: 'mock-user-id',
    role: 'student',
    tenantId: req.tenantId // Usually validated against DB
  };
  
  next();
};
