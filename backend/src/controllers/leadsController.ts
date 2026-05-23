import { Request, Response } from 'express';
import { IApiResponse } from '../interfaces/index';
import { IUserPayload } from '../interfaces/IUser';
import { createLeadSchema, leadsFilterSchema, updateLeadSchema } from '../validators/leadsValidator';
import { asyncHandler } from '../utils/asyncHandler';
import * as leadsService from '../services/leadsService';

const getAuthenticatedUser = (req: Request): IUserPayload => {
  if (!req.user) {
    const error = new Error('Unauthorized') as Error & { statusCode: number };
    error.statusCode = 401;
    throw error;
  }

  return req.user;
};

export const listLeads = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const validationResult = leadsFilterSchema.safeParse(req.query);

  if (!validationResult.success) {
    res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: validationResult.error.errors,
    } as IApiResponse);
    return;
  }

  const leads = await leadsService.getLeads(getAuthenticatedUser(req), validationResult.data);

  res.status(200).json({
    success: true,
    message: 'Leads fetched successfully',
    data: leads,
  } as IApiResponse);
});

export const createLead = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const validationResult = createLeadSchema.safeParse(req.body);

  if (!validationResult.success) {
    res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: validationResult.error.errors,
    } as IApiResponse);
    return;
  }

  const lead = await leadsService.createLead(getAuthenticatedUser(req), validationResult.data);

  res.status(201).json({
    success: true,
    message: 'Lead created successfully',
    data: lead,
  } as IApiResponse);
});

export const getLead = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const lead = await leadsService.getLeadById(getAuthenticatedUser(req), req.params.id);

  res.status(200).json({
    success: true,
    message: 'Lead fetched successfully',
    data: lead,
  } as IApiResponse);
});

export const updateLead = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const validationResult = updateLeadSchema.safeParse(req.body);

  if (!validationResult.success) {
    res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: validationResult.error.errors,
    } as IApiResponse);
    return;
  }

  const lead = await leadsService.updateLead(getAuthenticatedUser(req), req.params.id, validationResult.data);

  res.status(200).json({
    success: true,
    message: 'Lead updated successfully',
    data: lead,
  } as IApiResponse);
});

export const deleteLead = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  await leadsService.deleteLead(getAuthenticatedUser(req), req.params.id);

  res.status(200).json({
    success: true,
    message: 'Lead deleted successfully',
  } as IApiResponse);
});
