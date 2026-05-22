import { Document } from 'mongoose';

export interface IUser extends Document {
  _id: string;
  name: string;
  email: string;
  password: string;
  role: 'admin' | 'sales_user';
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface IUserPayload {
  userId: string;
  email: string;
  role: 'admin' | 'sales_user';
}

export interface IUserRegister {
  name: string;
  email: string;
  password: string;
  role: 'admin' | 'sales_user';
}

export interface IUserLogin {
  email: string;
  password: string;
}

export interface IUserResponse {
  _id: string;
  name: string;
  email: string;
  role: 'admin' | 'sales_user';
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}
