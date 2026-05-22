import { Request, Response } from 'express';
import { AuthService } from '../services/authService';
import { registerSchema, loginSchema } from '../validators/authValidator';
import { asyncHandler } from '../utils/asyncHandler';
import { IApiResponse } from '../interfaces/index';

export const register = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const validationResult = registerSchema.safeParse(req.body);

  if (!validationResult.success) {
    res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: validationResult.error.errors,
    } as IApiResponse);
    return;
  }

  const { user, token } = await AuthService.register(validationResult.data);

  res.status(201).json({
    success: true,
    message: 'User registered successfully',
    data: { user, token },
  } as IApiResponse);
});

export const login = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const validationResult = loginSchema.safeParse(req.body);

  if (!validationResult.success) {
    res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: validationResult.error.errors,
    } as IApiResponse);
    return;
  }

  const { user, token } = await AuthService.login(validationResult.data);

  res.status(200).json({
    success: true,
    message: 'Login successful',
    data: { user, token },
  } as IApiResponse);
});
