import { Request, Response, NextFunction } from 'express';

type Source = 'body' | 'query' | 'params';

export const validateRequest = (requiredFields: string[],source: Source = 'body') => {
  return (req: Request, res: Response, next: NextFunction) => {
    const data = req[source];

    const missingFields = requiredFields.filter(field => {
      const value = data?.[field];
      return value === undefined || value === null;
    });

    if (missingFields.length > 0) {
      return res.status(400).json({
        error: `Missing or null required ${source} fields`,
        missingFields,
      });
    }

    next();
  };
};