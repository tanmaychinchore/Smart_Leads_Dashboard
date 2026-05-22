import { Request, Response, NextFunction } from 'express';
import { CONSTANTS } from '../config/constants';

export const roleMiddleware = (allowedRoles: string[]) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({
        success: false,
        message: 'Unauthorized',
      });
      return;
    }

    if (!allowedRoles.includes(req.user.role)) {
      res.status(403).json({
        success: false,
        message: CONSTANTS.ERROR_MESSAGES.FORBIDDEN,
      });
      return;
    }

    next();
  };
};
