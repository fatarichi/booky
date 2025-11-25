import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { backend } from '../../lib/backend';
import type {
  AuthResponse,
  RegisterRequest,
  LoginRequest,
} from '../../types/auth';

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({ baseUrl: import.meta.env.VITE_API_BASE_URL }),
  endpoints: (builder) => ({
    register: builder.mutation<AuthResponse, RegisterRequest>({
      query: (body) => ({
        url: backend.AUTH.REGISTER,
        method: 'POST',
        body,
      }),
    }),
    login: builder.mutation<AuthResponse, LoginRequest>({
      query: (body) => ({
        url: backend.AUTH.LOGIN,
        method: 'POST',
        body,
      }),
    }),
  }),
});

export const { useRegisterMutation, useLoginMutation } = authApi;
