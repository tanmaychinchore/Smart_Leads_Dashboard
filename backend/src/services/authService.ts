import { User } from '../models/User';
import { IUserRegister, IUserLogin, IUserResponse } from '../interfaces/IUser';
import { hashPassword, comparePassword } from '../utils/passwordUtils';
import { generateToken } from '../utils/jwtUtils';
import { CONSTANTS } from '../config/constants';

export class AuthService {
  static async register(data: IUserRegister): Promise<{ user: IUserResponse; token: string }> {
    const existingUser = await User.findOne({ email: data.email });
    if (existingUser) {
      throw new Error(CONSTANTS.ERROR_MESSAGES.EMAIL_EXISTS);
    }

    const hashedPassword = await hashPassword(data.password);

    const user = await User.create({
      name: data.name,
      email: data.email,
      password: hashedPassword,
      role: data.role,
    });

    const token = generateToken({
      userId: user._id.toString(),
      email: user.email,
      role: user.role,
    });

    const userResponse: IUserResponse = {
      _id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
      isActive: user.isActive,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };

    return { user: userResponse, token };
  }

  static async login(data: IUserLogin): Promise<{ user: IUserResponse; token: string }> {
    const user = await User.findOne({ email: data.email }).select('+password');

    if (!user) {
      throw new Error(CONSTANTS.ERROR_MESSAGES.INVALID_CREDENTIALS);
    }

    const isPasswordValid = await comparePassword(data.password, user.password);
    if (!isPasswordValid) {
      throw new Error(CONSTANTS.ERROR_MESSAGES.INVALID_CREDENTIALS);
    }

    const token = generateToken({
      userId: user._id.toString(),
      email: user.email,
      role: user.role,
    });

    const userResponse: IUserResponse = {
      _id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
      isActive: user.isActive,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };

    return { user: userResponse, token };
  }
}
