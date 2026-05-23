import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { useAppContext } from '../../context/AppContext';
import type { Lead, LeadFormValues } from '../../types';
import { LeadForm } from './LeadForm';

const STATUS_STYLES: Record<string, string> = {
  new: 'bg-sky-500/15 text-sky-600 dark:text-sky-300',
  contacted: 'bg-amber-500/15 text-amber-600 dark:text-amber-300',
  qualified: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300',
  lost: 'bg-rose-500/15 text-rose-600 dark:text-rose-300',
};

const SOURCE_STYLES: Record<string, string> = {
  website: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-300',
  instagram: 'bg-fuchsia-500/10 text-fuchsia-600 dark:text-fuchsia-300',
  referral: 'bg-violet-500/10 text-violet-600 dark:text-violet-300',
};

export function DashboardPage() {
  const navigate = useNavigate();
  const {
    user,
    theme,
    toggleTheme,
    logout,
    leads,
    pagination,
    isLoading,
    error,
    filters,
    setFilters,
    createLead,
    updateLead,
    deleteLead,
    exportDashboardCsv,
  } = useAppContext();

  const [editingLead, setEditingLead] = useState<Lead | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const metrics = useMemo(() => {
    const total = leads.length;
    const newLeads = leads.filter((lead) => lead.status === 'new').length;
    const contacted = leads.filter((lead) => lead.status === 'contacted').length;
    const qualified = leads.filter((lead) => lead.status === 'qualified').length;

    return [
      { label: 'Total leads', value: total },
      { label: 'New', value: newLeads },
      { label: 'Contacted', value: contacted },
      { label: 'Qualified', value: qualified },
    ];
  }, [leads]);

  const handleCreate = async (values: LeadFormValues) => {
    setIsSaving(true);
    try {
      await createLead(values);
      setEditingLead(null);
    } finally {
      setIsSaving(false);
    }
  };

  const handleUpdate = async (values: LeadFormValues) => {
    if (!editingLead) {
      return;
    }

    setIsSaving(true);
    try {
      await updateLead(editingLead._id, values);
      setEditingLead(null);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (leadId: string) => {
    const confirmed = window.confirm('Delete this lead?');
    if (!confirmed) {
      return;
    }

    await deleteLead(leadId);
  };

  const handleExport = async () => {
    await exportDashboardCsv();
  };

  const isDark = theme === 'dark';

  return (
    <div className={isDark ? 'min-h-screen bg-slate-950 text-slate-100' : 'min-h-screen bg-slate-50 text-slate-900'}>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-semibold text-cyan-500">Smart Leads Dashboard</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight">Welcome back, {user?.name ?? 'operator'}.</h1>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">
              Track performance, refine filters, and keep the funnel moving from one elegant workspace.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button onClick={toggleTheme} className="rounded-xl border border-slate-200 px-4 py-2 font-semibold text-slate-600 dark:border-slate-700 dark:text-slate-100">
              {isDark ? 'Switch to light' : 'Switch to dark'}
            </button>
            <button onClick={handleExport} className="rounded-xl bg-cyan-500 px-4 py-2 font-semibold text-white transition hover:bg-cyan-400">
              Export CSV
            </button>
            <button onClick={() => { logout(); navigate('/auth'); }} className="rounded-xl border border-rose-200 px-4 py-2 font-semibold text-rose-500">
              Logout
            </button>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {metrics.map((metric) => (
            <div key={metric.label} className={isDark ? 'rounded-2xl border border-slate-800 bg-slate-900 p-5' : 'rounded-2xl border border-slate-200 bg-white p-5'}>
              <p className="text-sm text-slate-500 dark:text-slate-300">{metric.label}</p>
              <p className="mt-3 text-3xl font-bold">{metric.value}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
          <div className={isDark ? 'rounded-2xl border border-slate-800 bg-slate-900 p-5' : 'rounded-2xl border border-slate-200 bg-white p-5'}>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-cyan-500">Live pipeline</p>
                <h2 className="mt-1 text-xl font-semibold">Filter and search your leads</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                <select
                  value={filters.status ?? ''}
                  onChange={(event) => setFilters((current) => ({ ...current, status: event.target.value as Lead['status'] | undefined, page: 1 }))}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
                >
                  <option value="">All statuses</option>
                  <option value="new">New</option>
                  <option value="contacted">Contacted</option>
                  <option value="qualified">Qualified</option>
                  <option value="lost">Lost</option>
                </select>
                <select
                  value={filters.source ?? ''}
                  onChange={(event) => setFilters((current) => ({ ...current, source: event.target.value as Lead['source'] | undefined, page: 1 }))}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
                >
                  <option value="">All sources</option>
                  <option value="website">Website</option>
                  <option value="instagram">Instagram</option>
                  <option value="referral">Referral</option>
                </select>
                <select
                  value={filters.sortBy}
                  onChange={(event) => setFilters((current) => ({ ...current, sortBy: event.target.value as 'latest' | 'oldest', page: 1 }))}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
                >
                  <option value="latest">Newest first</option>
                  <option value="oldest">Oldest first</option>
                </select>
                <select
                  value={filters.limit}
                  onChange={(event) => setFilters((current) => ({ ...current, limit: Number(event.target.value), page: 1 }))}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
                >
                  <option value={5}>5 per page</option>
                  <option value={10}>10 per page</option>
                  <option value={25}>25 per page</option>
                </select>
              </div>
            </div>

            <div className="mt-4">
              <input
                type="search"
                placeholder="Search by name or email"
                value={filters.search ?? ''}
                onChange={(event) => setFilters((current) => ({ ...current, search: event.target.value, page: 1 }))}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-950"
              />
            </div>

            {error && <p className="mt-4 rounded-xl bg-rose-500/10 px-3 py-2 text-sm text-rose-500">{error}</p>}

            <div className="mt-5 overflow-x-auto">
              <table className="min-w-full text-left text-sm">
                <thead>
                  <tr className="text-slate-500 dark:text-slate-300">
                    <th className="pb-3 font-medium">Lead</th>
                    <th className="pb-3 font-medium">Status</th>
                    <th className="pb-3 font-medium">Source</th>
                    <th className="pb-3 font-medium">Updated</th>
                    <th className="pb-3 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {leads.map((lead) => (
                    <tr key={lead._id} className="border-t border-slate-200 dark:border-slate-800">
                      <td className="py-4">
                        <p className="font-semibold">{lead.name}</p>
                        <p className="text-slate-500 dark:text-slate-300">{lead.email}</p>
                      </td>
                      <td className="py-4">
                        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${STATUS_STYLES[lead.status]}`}>{lead.status}</span>
                      </td>
                      <td className="py-4">
                        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${SOURCE_STYLES[lead.source]}`}>{lead.source}</span>
                      </td>
                      <td className="py-4 text-slate-500 dark:text-slate-300">{new Date(lead.updatedAt).toLocaleDateString()}</td>
                      <td className="py-4">
                        <div className="flex flex-wrap gap-2">
                          <button onClick={() => setEditingLead(lead)} className="rounded-lg bg-slate-100 px-3 py-1.5 text-sm font-semibold dark:bg-slate-800">
                            Edit
                          </button>
                          <button onClick={() => void handleDelete(lead._id)} className="rounded-lg border border-rose-200 px-3 py-1.5 text-sm font-semibold text-rose-500">
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {!isLoading && leads.length === 0 && <p className="mt-4 text-sm text-slate-500 dark:text-slate-300">No leads match the current filters.</p>}
              {isLoading && <p className="mt-4 text-sm text-slate-500 dark:text-slate-300">Loading leads...</p>}
            </div>

            {pagination && (
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-slate-500 dark:text-slate-300">
                  Page {pagination.currentPage} of {pagination.totalPages} • {pagination.totalRecords} total records
                </p>
                <div className="flex gap-2">
                  <button
                    disabled={pagination.currentPage <= 1}
                    onClick={() => setFilters((current) => ({ ...current, page: current.page - 1 }))}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700"
                  >
                    Prev
                  </button>
                  <button
                    disabled={pagination.currentPage >= pagination.totalPages}
                    onClick={() => setFilters((current) => ({ ...current, page: current.page + 1 }))}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className={isDark ? 'rounded-2xl border border-slate-800 bg-slate-900 p-5' : 'rounded-2xl border border-slate-200 bg-white p-5'}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-cyan-500">Lead editor</p>
                  <h2 className="mt-1 text-xl font-semibold">{editingLead ? 'Update lead' : 'Create a new lead'}</h2>
                </div>
                {editingLead && (
                  <button onClick={() => setEditingLead(null)} className="text-sm font-semibold text-slate-500 dark:text-slate-300">
                    Clear
                  </button>
                )}
              </div>
              <div className="mt-4">
                <LeadForm
                  isAdmin={user?.role === 'admin'}
                  initialValues={editingLead ? {
                    name: editingLead.name,
                    email: editingLead.email,
                    status: editingLead.status,
                    source: editingLead.source,
                    assignedTo: editingLead.assignedTo ?? '',
                  } : undefined}
                  onSubmit={editingLead ? handleUpdate : handleCreate}
                  onCancel={editingLead ? () => setEditingLead(null) : undefined}
                  submitLabel={editingLead ? 'Update lead' : 'Create lead'}
                  isSubmitting={isSaving}
                />
              </div>
            </div>

            <div className={isDark ? 'rounded-2xl border border-slate-800 bg-slate-900 p-5' : 'rounded-2xl border border-slate-200 bg-white p-5'}>
              <p className="text-sm font-semibold text-cyan-500">Role access</p>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">
                {user?.role === 'admin' ? 'Admin privileges are active: you can assign leads across the team.' : 'Sales user privileges are active: your view is scoped to your assigned leads.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
