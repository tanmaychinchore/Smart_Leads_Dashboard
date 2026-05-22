export interface IApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  errors?: any;
}

export interface IJwtPayload {
  userId: string;
  email: string;
  role: 'admin' | 'sales_user';
  iat?: number;
  exp?: number;
}
