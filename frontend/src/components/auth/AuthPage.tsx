import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, Navigate } from 'react-router-dom';

import { useAppContext } from '../../context/AppContext';
import { loginSchema, registerSchema } from '../../lib/validators';
import type { LoginFormValues, RegisterFormValues } from '../../types';

export function AuthPage() {
  const { isAuthenticated, login, register, error, theme } = useAppContext();
  const [mode, setMode] = useState<'login' | 'register'>('login');

  const loginForm = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const registerForm = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: '', email: '', password: '', role: 'sales_user' },
  });

  useEffect(() => {
    loginForm.reset();
    registerForm.reset();
  }, [mode, loginForm, registerForm]);

  const isDark = theme === 'dark';

  const shellClass = useMemo(() =>
    isDark
      ? 'min-h-screen bg-slate-950 text-slate-100'
      : 'min-h-screen bg-slate-50 text-slate-900',
  [isDark]);

  const cardClass = useMemo(() =>
    isDark
      ? 'rounded-3xl border border-slate-800 bg-slate-900/90 p-6 shadow-[0_24px_80px_rgba(15,23,42,0.45)]'
      : 'rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_24px_80px_rgba(15,23,42,0.12)]',
  [isDark]);

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const handleLogin = async (values: LoginFormValues) => {
    await login(values);
  };

  const handleRegister = async (values: RegisterFormValues) => {
    await register(values);
  };

  return (
    <div className={shellClass}>
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-12 lg:flex-row lg:items-center lg:gap-12">
        <div className="max-w-xl">
          <p className="mb-4 inline-flex rounded-full border border-cyan-500/40 bg-cyan-500/10 px-4 py-1 text-sm font-semibold text-cyan-500">
            Smart Leads Dashboard
          </p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Convert more opportunities with a focused sales command center.
          </h1>
          <p className="mt-4 text-base leading-7 text-slate-500 dark:text-slate-300">
            A production-ready workspace with authentication, lead management, filtering, search, export, and a polished responsive UI.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white/80 p-4 dark:border-slate-800 dark:bg-slate-900/80">
              <p className="text-sm font-semibold text-cyan-600">Role-aware access</p>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">Admins and sales users work from one shared lead pipeline.</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white/80 p-4 dark:border-slate-800 dark:bg-slate-900/80">
              <p className="text-sm font-semibold text-cyan-600">Fast exports</p>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">Export filtered leads as CSV in a single click.</p>
            </div>
          </div>
        </div>

        <div className="w-full max-w-md">
          <div className={cardClass}>
            <div className="mb-6 flex rounded-full bg-slate-100 p-1 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => setMode('login')}
                className={`flex-1 rounded-full px-4 py-2 text-sm font-semibold ${mode === 'login' ? 'bg-cyan-500 text-white' : 'text-slate-500 dark:text-slate-300'}`}
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => setMode('register')}
                className={`flex-1 rounded-full px-4 py-2 text-sm font-semibold ${mode === 'register' ? 'bg-cyan-500 text-white' : 'text-slate-500 dark:text-slate-300'}`}
              >
                Register
              </button>
            </div>

            {mode === 'login' ? (
              <form onSubmit={loginForm.handleSubmit(handleLogin)} className="space-y-4">
                <div>
                  <label className="mb-1 block text-sm font-medium">Email</label>
                  <input
                    type="email"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none ring-0 transition focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-950"
                    {...loginForm.register('email')}
                  />
                  {loginForm.formState.errors.email && <p className="mt-1 text-sm text-rose-500">{loginForm.formState.errors.email.message}</p>}
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium">Password</label>
                  <input
                    type="password"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none ring-0 transition focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-950"
                    {...loginForm.register('password')}
                  />
                  {loginForm.formState.errors.password && <p className="mt-1 text-sm text-rose-500">{loginForm.formState.errors.password.message}</p>}
                </div>
                {error && <p className="rounded-xl bg-rose-500/10 px-3 py-2 text-sm text-rose-500">{error}</p>}
                <button type="submit" className="w-full rounded-xl bg-cyan-500 px-4 py-3 font-semibold text-white transition hover:bg-cyan-400">
                  Continue to dashboard
                </button>
              </form>
            ) : (
              <form onSubmit={registerForm.handleSubmit(handleRegister)} className="space-y-4">
                <div>
                  <label className="mb-1 block text-sm font-medium">Name</label>
                  <input
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-950"
                    {...registerForm.register('name')}
                  />
                  {registerForm.formState.errors.name && <p className="mt-1 text-sm text-rose-500">{registerForm.formState.errors.name.message}</p>}
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium">Email</label>
                  <input
                    type="email"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-950"
                    {...registerForm.register('email')}
                  />
                  {registerForm.formState.errors.email && <p className="mt-1 text-sm text-rose-500">{registerForm.formState.errors.email.message}</p>}
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium">Password</label>
                  <input
                    type="password"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-950"
                    {...registerForm.register('password')}
                  />
                  {registerForm.formState.errors.password && <p className="mt-1 text-sm text-rose-500">{registerForm.formState.errors.password.message}</p>}
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium">Role</label>
                  <select
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-950"
                    {...registerForm.register('role')}
                  >
                    <option value="sales_user">Sales user</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
                {error && <p className="rounded-xl bg-rose-500/10 px-3 py-2 text-sm text-rose-500">{error}</p>}
                <button type="submit" className="w-full rounded-xl bg-cyan-500 px-4 py-3 font-semibold text-white transition hover:bg-cyan-400">
                  Create account
                </button>
              </form>
            )}

            <p className="mt-4 text-sm text-slate-500 dark:text-slate-300">
              Need a quick preview? Use the demo account from your backend setup after launching the API.
            </p>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">
              <Link to="/" className="font-semibold text-cyan-500">Back to dashboard</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
