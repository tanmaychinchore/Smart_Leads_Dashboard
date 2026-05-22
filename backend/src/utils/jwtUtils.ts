import jwt, { SignOptions } from 'jsonwebtoken';
import { IJwtPayload } from '../interfaces/index';

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-key';

export const generateToken = (payload: IJwtPayload): string => {
  const signOptions: SignOptions = {
    expiresIn: '7d',
    algorithm: 'HS256',
  };
  return jwt.sign(payload, JWT_SECRET, signOptions);
};

export const verifyToken = (token: string): IJwtPayload => {
  try {
    const decoded = jwt.verify(token, JWT_SECRET, {
      algorithms: ['HS256'],
    }) as IJwtPayload;
    return decoded;
  } catch (error) {
    throw new Error('Invalid or expired token');
  }
};

export const extractTokenFromHeader = (authHeader: string | undefined): string => {
  if (!authHeader) {
    throw new Error('No authorization header provided');
  }

  const parts = authHeader.split(' ');
  if (parts.length !== 2 || parts[0] !== 'Bearer') {
    throw new Error('Invalid authorization header format');
  }

  return parts[1];
};
