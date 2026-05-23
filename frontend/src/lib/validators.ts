import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().trim().email('Enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const registerSchema = loginSchema.extend({
  name: z.string().trim().min(2, 'Name must be at least 2 characters'),
  role: z.enum(['admin', 'sales_user']),
});

export const leadSchema = z.object({
  name: z.string().trim().min(2, 'Lead name is required'),
  email: z.string().trim().email('Enter a valid email address'),
  status: z.enum(['new', 'contacted', 'qualified', 'lost']),
  source: z.enum(['website', 'instagram', 'referral']),
  assignedTo: z.string().trim().optional().or(z.literal('')),
});

export const filterSchema = z.object({
  status: z.enum(['new', 'contacted', 'qualified', 'lost']).optional(),
  source: z.enum(['website', 'instagram', 'referral']).optional(),
  search: z.string().trim().max(100).optional().or(z.literal('')),
  sortBy: z.enum(['latest', 'oldest']).default('latest'),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
});

export type LoginSchema = z.infer<typeof loginSchema>;
export type RegisterSchema = z.infer<typeof registerSchema>;
export type LeadFormSchema = z.infer<typeof leadSchema>;
export type FilterSchema = z.infer<typeof filterSchema>;
