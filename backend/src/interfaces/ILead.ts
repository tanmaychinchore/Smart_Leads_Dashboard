import { Document } from 'mongoose';

export type LeadStatus = 'new' | 'contacted' | 'qualified' | 'lost';
export type LeadSource = 'website' | 'instagram' | 'referral';

export interface ILead extends Document {
  _id: string;
  name: string;
  email: string;
  status: LeadStatus;
  source: LeadSource;
  assignedTo?: string;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ILeadCreate {
  name: string;
  email: string;
  status?: LeadStatus;
  source: LeadSource;
  assignedTo?: string;
}

export interface ILeadUpdate {
  name?: string;
  email?: string;
  status?: LeadStatus;
  source?: LeadSource;
  assignedTo?: string;
}

export interface ILeadFilter {
  status?: LeadStatus;
  source?: LeadSource;
  search?: string;
  sortBy?: 'latest' | 'oldest';
  page?: number;
  limit?: number;
}

export interface ILeadResponse {
  _id: string;
  name: string;
  email: string;
  status: LeadStatus;
  source: LeadSource;
  assignedTo?: string;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IPaginationMeta {
  currentPage: number;
  totalPages: number;
  totalRecords: number;
  recordsPerPage: number;
}

export interface ILeadsListResponse {
  leads: ILeadResponse[];
  pagination: IPaginationMeta;
}
