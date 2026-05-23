import { z } from 'zod';

export const createLeadSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().email('Invalid email format'),
  status: z.enum(['new', 'contacted', 'qualified', 'lost']).default('new').optional(),
  source: z.enum(['website', 'instagram', 'referral']),
  assignedTo: z.string().optional(),
});

export const updateLeadSchema = z.object({
  name: z.string().min(2).max(100).optional(),
  email: z.string().email().optional(),
  status: z.enum(['new', 'contacted', 'qualified', 'lost']).optional(),
  source: z.enum(['website', 'instagram', 'referral']).optional(),
  assignedTo: z.string().optional(),
});

export const leadsFilterSchema = z.object({
  status: z.enum(['new', 'contacted', 'qualified', 'lost']).optional(),
  source: z.enum(['website', 'instagram', 'referral']).optional(),
  search: z.string().trim().max(100).optional().or(z.literal('')),
  sortBy: z.enum(['latest', 'oldest']).default('latest').optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
});

export type CreateLeadPayload = z.infer<typeof createLeadSchema>;
export type UpdateLeadPayload = z.infer<typeof updateLeadSchema>;
export type LeadsFilterPayload = z.infer<typeof leadsFilterSchema>;
