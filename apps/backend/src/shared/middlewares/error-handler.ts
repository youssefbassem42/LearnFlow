import { Request, Response, NextFunction } from 'express';
import { ApiResponse } from '@learnflow/shared';

export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  console.error(err);

  const status = err.status || 500;
  const message = err.message || 'Internal Server Error';

  const response: ApiResponse = {
    success: false,
    error: {
      code: err.code || 'INTERNAL_ERROR',
      message
    }
  };

  res.status(status).json(response);
};
