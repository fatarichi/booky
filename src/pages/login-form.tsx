import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from 'react-router-dom';

import { loginSchema } from '../validation/auth';
import type { LoginInput } from '../types/auth';
import { useLoginMutation } from '../redux/api/authApi';

import { Input } from '../components/ui/input';
import { PasswordInput } from '../components/ui/password-input';
import { Button } from '../components/ui/button';
import { SimpleToast } from '../components/ui/simple-toast';

export default function LoginForm() {
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
  });

  const [login, { isLoading }] = useLoginMutation();

  const onSubmit = async (data: LoginInput) => {
    try {
      await login(data).unwrap();
      console.log('Login berhasil');
    } catch (err) {
      console.error('Login gagal', err);

      // ⛔ Tampilkan toast error
      setToastMessage('Email atau password salah. Silakan coba lagi.');
    }
  };

  return (
    <div className='flex min-h-screen w-full items-center justify-center bg-gray-50'>
      {/* Toast */}
      {toastMessage && (
        <SimpleToast
          message={toastMessage}
          type='error'
          onClose={() => setToastMessage(null)}
        />
      )}

      <div className='flex w-[400px] flex-col gap-5 rounded-lg bg-white p-8 shadow-md'>
        {/* Logo */}
        <div className='flex items-center gap-3'>
          <img
            src='/src/assets/images/logo.png'
            alt='Logo Booky'
            className='h-[33px] w-[33px]'
          />
          <h1 className='display-sm-bold tracking-[-0.02em] text-neutral-950'>
            Booky
          </h1>
        </div>

        {/* Title */}
        <h2 className='display-sm-bold tracking-[-0.02em] text-neutral-950'>
          login
        </h2>

        <p className='text-sm text-gray-600'>
          Sign in to manage your library account.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-4'>
          {/* Email */}
          <div className='flex flex-col gap-1'>
            <label
              htmlFor='email'
              className='text-xs font-medium text-gray-700'
            >
              Email
            </label>

            <Input
              id='email'
              type='email'
              {...register('email')}
              className='h-10 text-sm text-black'
            />

            {errors.email && (
              <p className='text-xs text-red-500'>{errors.email.message}</p>
            )}
          </div>

          {/* Password */}
          <div className='flex flex-col gap-1'>
            <label
              htmlFor='password'
              className='text-xs font-medium text-gray-700'
            >
              Password
            </label>

            <PasswordInput
              id='password'
              {...register('password')}
              className='h-10 text-sm text-black'
            />

            {errors.password && (
              <p className='text-xs text-red-500'>{errors.password.message}</p>
            )}
          </div>

          <Button
            type='submit'
            disabled={isLoading}
            className='h-10 w-full rounded-full bg-blue-600 text-sm hover:bg-blue-700'
          >
            {isLoading ? 'Loading...' : 'Login'}
          </Button>
        </form>

        <p className='text-center text-sm text-gray-600'>
          Don't have an account?{' '}
          <Link
            to='/register'
            className='font-semibold text-blue-600 hover:underline'
          >
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}
