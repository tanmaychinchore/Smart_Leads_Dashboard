import { ILeadResponse } from '../interfaces/ILead';

export const generateCsv = (leads: ILeadResponse[]): string => {
  const headers = ['_id', 'name', 'email', 'status', 'source', 'assignedTo', 'createdBy', 'createdAt', 'updatedAt'];

  const rows = leads.map((lead) => [
    lead._id,
    lead.name,
    lead.email,
    lead.status,
    lead.source,
    lead.assignedTo || '',
    lead.createdBy,
    new Date(lead.createdAt).toISOString(),
    new Date(lead.updatedAt).toISOString(),
  ]);

  const csvRows = [headers.join(','), ...rows.map((row) => row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(','))];

  return csvRows.join('\n');
};
