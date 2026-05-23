import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';

import { leadSchema } from '../../lib/validators';
import type { LeadFormValues } from '../../types';

interface LeadFormProps {
  isAdmin: boolean;
  initialValues?: LeadFormValues;
  onSubmit: (values: LeadFormValues) => Promise<void>;
  onCancel?: () => void;
  submitLabel?: string;
  isSubmitting?: boolean;
}

const defaultValues: LeadFormValues = {
  name: '',
  email: '',
  status: 'new',
  source: 'website',
  assignedTo: '',
};

export function LeadForm({
  isAdmin,
  initialValues,
  onSubmit,
  onCancel,
  submitLabel = 'Save lead',
  isSubmitting = false,
}: LeadFormProps) {
  const form = useForm<LeadFormValues>({
    resolver: zodResolver(leadSchema),
    defaultValues,
  });

  useEffect(() => {
    form.reset(initialValues ?? defaultValues);
  }, [form, initialValues]);

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium">Lead name</label>
          <input className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-950" {...form.register('name')} />
          {form.formState.errors.name && <p className="mt-1 text-sm text-rose-500">{form.formState.errors.name.message}</p>}
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Email</label>
          <input type="email" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-950" {...form.register('email')} />
          {form.formState.errors.email && <p className="mt-1 text-sm text-rose-500">{form.formState.errors.email.message}</p>}
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Status</label>
          <select className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-950" {...form.register('status')}>
            <option value="new">New</option>
            <option value="contacted">Contacted</option>
            <option value="qualified">Qualified</option>
            <option value="lost">Lost</option>
          </select>
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Source</label>
          <select className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-950" {...form.register('source')}>
            <option value="website">Website</option>
            <option value="instagram">Instagram</option>
            <option value="referral">Referral</option>
          </select>
        </div>
      </div>

      {isAdmin && (
        <div>
          <label className="mb-1 block text-sm font-medium">Assign to user ID</label>
          <input
            placeholder="Optional user id"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-950"
            {...form.register('assignedTo')}
          />
        </div>
      )}

      <div className="flex flex-wrap gap-3 pt-2">
        <button type="submit" disabled={isSubmitting} className="rounded-xl bg-cyan-500 px-4 py-3 font-semibold text-white transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:bg-cyan-300">
          {isSubmitting ? 'Saving...' : submitLabel}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="rounded-xl border border-slate-200 px-4 py-3 font-semibold text-slate-500 dark:border-slate-700 dark:text-slate-200">
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
