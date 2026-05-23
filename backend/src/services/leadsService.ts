import { FilterQuery } from 'mongoose';
import { ILead, ILeadCreate, ILeadFilter, ILeadResponse, ILeadsListResponse, ILeadUpdate } from '../interfaces/ILead';
import { IUserPayload } from '../interfaces/IUser';
import { Lead } from '../models/Lead';

const DEFAULT_PAGE_LIMIT = Number(process.env.DEFAULT_PAGE_LIMIT || 10);

const buildLeadResponse = (lead: ILead): ILeadResponse => ({
  _id: lead._id.toString(),
  name: lead.name,
  email: lead.email,
  status: lead.status,
  source: lead.source,
  assignedTo: lead.assignedTo?.toString(),
  createdBy: lead.createdBy.toString(),
  createdAt: lead.createdAt,
  updatedAt: lead.updatedAt,
});

const buildLeadQuery = (user: IUserPayload, filters: ILeadFilter): FilterQuery<ILead> => {
  const query: FilterQuery<ILead> = user.role === 'admin' ? {} : { assignedTo: user.userId };

  if (filters.status) {
    query.status = filters.status;
  }

  if (filters.source) {
    query.source = filters.source;
  }

  if (filters.search) {
    query.$or = [
      { name: { $regex: filters.search, $options: 'i' } },
      { email: { $regex: filters.search, $options: 'i' } },
    ];
  }

  return query;
};

const makeNotFoundError = (leadId: string): Error & { statusCode: number } => {
  const error = new Error(`Lead with id ${leadId} not found`) as Error & { statusCode: number };
  error.statusCode = 404;
  return error;
};

const makeForbiddenError = (): Error & { statusCode: number } => {
  const error = new Error('You do not have access to this lead') as Error & { statusCode: number };
  error.statusCode = 403;
  return error;
};

export const getLeads = async (
  user: IUserPayload,
  filters: ILeadFilter
): Promise<ILeadsListResponse> => {
  const page = Math.max(filters.page || 1, 1);
  const limit = Math.max(filters.limit || DEFAULT_PAGE_LIMIT, 1);
  const skip = (page - 1) * limit;
  const query = buildLeadQuery(user, filters);

  const [leads, totalRecords] = await Promise.all([
    Lead.find(query)
      .sort({ createdAt: filters.sortBy === 'oldest' ? 1 : -1 })
      .skip(skip)
      .limit(limit),
    Lead.countDocuments(query),
  ]);

  return {
    leads: leads.map(buildLeadResponse),
    pagination: {
      currentPage: page,
      totalPages: Math.ceil(totalRecords / limit),
      totalRecords,
      recordsPerPage: limit,
    },
  };
};

export const getExportLeads = async (user: IUserPayload, filters: ILeadFilter): Promise<ILeadResponse[]> => {
  const query = buildLeadQuery(user, filters);
  const leads = await Lead.find(query).sort({ createdAt: filters.sortBy === 'oldest' ? 1 : -1 });

  return leads.map(buildLeadResponse);
};

export const createLead = async (
  user: IUserPayload,
  payload: ILeadCreate
): Promise<ILeadResponse> => {
  const assignedTo = user.role === 'admin' ? payload.assignedTo : user.userId;

  const lead = await Lead.create({
    ...payload,
    status: payload.status || 'new',
    assignedTo,
    createdBy: user.userId,
  });

  return buildLeadResponse(lead);
};

export const getLeadById = async (user: IUserPayload, leadId: string): Promise<ILeadResponse> => {
  const lead = await Lead.findById(leadId);

  if (!lead) {
    throw makeNotFoundError(leadId);
  }

  if (user.role !== 'admin' && lead.assignedTo?.toString() !== user.userId) {
    throw makeForbiddenError();
  }

  return buildLeadResponse(lead);
};

export const updateLead = async (
  user: IUserPayload,
  leadId: string,
  payload: ILeadUpdate
): Promise<ILeadResponse> => {
  const lead = await Lead.findById(leadId);

  if (!lead) {
    throw makeNotFoundError(leadId);
  }

  if (user.role !== 'admin' && lead.assignedTo?.toString() !== user.userId) {
    throw makeForbiddenError();
  }

  if (user.role !== 'admin' && payload.assignedTo && payload.assignedTo !== user.userId) {
    throw makeForbiddenError();
  }

  const updatedLead = await Lead.findByIdAndUpdate(leadId, payload, {
    new: true,
    runValidators: true,
  });

  if (!updatedLead) {
    throw makeNotFoundError(leadId);
  }

  return buildLeadResponse(updatedLead);
};

export const deleteLead = async (user: IUserPayload, leadId: string): Promise<void> => {
  const lead = await Lead.findById(leadId);

  if (!lead) {
    throw makeNotFoundError(leadId);
  }

  if (user.role !== 'admin' && lead.assignedTo?.toString() !== user.userId) {
    throw makeForbiddenError();
  }

  await Lead.deleteOne({ _id: leadId });
};
