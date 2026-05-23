import { Request, Response } from 'express';
import { IApiResponse } from '../interfaces/index';
import { IUserPayload } from '../interfaces/IUser';
import { leadsFilterSchema } from '../validators/leadsValidator';
import { asyncHandler } from '../utils/asyncHandler';
import * as leadsService from '../services/leadsService';
import { generateCsv } from '../utils/csvExport';

const getAuthenticatedUser = (req: Request): IUserPayload => {
  if (!req.user) {
    const error = new Error('Unauthorized') as Error & { statusCode: number };
    error.statusCode = 401;
    throw error;
  }

  return req.user;
};

export const exportLeadsCsv = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const validationResult = leadsFilterSchema.safeParse(req.query);

  if (!validationResult.success) {
    res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: validationResult.error.errors,
    } as IApiResponse);
    return;
  }

  const { leads } = await leadsService.getLeads(getAuthenticatedUser(req), {
    ...validationResult.data,
    limit: 1000,
    page: 1,
  });

  const csv = generateCsv(leads);

  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename="leads.csv"');
  res.status(200).send(csv);
});
