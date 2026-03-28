import { Router } from 'express';
import { ApiResponse } from '@learnflow/shared';

const router = Router();

router.get('/', (req, res) => {
  const response: ApiResponse = {
    success: true,
    data: {
      status: 'UP',
      tenantId: req.tenantId || null
    }
  };
  res.json(response);
});

export { router as healthRoutes };
