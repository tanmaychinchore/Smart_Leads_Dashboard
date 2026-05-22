import bcrypt from 'bcryptjs';
import { CONSTANTS } from '../config/constants';

export const hashPassword = async (password: string): Promise<string> => {
  const salt = await bcrypt.genSalt(CONSTANTS.BCRYPT_ROUNDS);
  const hashed = await bcrypt.hash(password, salt);
  return hashed;
};

export const comparePassword = async (
  plainPassword: string,
  hashedPassword: string
): Promise<boolean> => {
  return bcrypt.compare(plainPassword, hashedPassword);
};
