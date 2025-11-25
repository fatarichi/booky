import { z } from 'zod';
import { loginSchema, registerSchema } from '../validation/auth';

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;

export interface User {
  name: string;
  email: string;
}

export interface AuthState {
  token: string | null;
  user: User | null;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}
