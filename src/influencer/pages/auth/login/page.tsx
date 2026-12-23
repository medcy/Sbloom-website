'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from '@inf/next-shims/link';
import { useSearchParams } from '@inf/next-shims/navigation';
import {
  Sparkles,
  Lock,
  Mail,
  CheckCircle2,
  User,
  Building2,
  ShieldAlert,
  Home,
} from 'lucide-react';
import { Button } from '@inf/components/ui/Button';
import { Card, CardContent } from '@inf/components/ui/Card';
import { DemoNotice } from '@inf/components/ui/DemoNotice';
import { InfluencerAppShell } from '@inf/components/InfluencerAppShell';
import type { UserRole } from '@inf/lib/auth.types';

function LoginForm() {
  const searchParams = useSearchParams();
  const initialRoleParam = searchParams.get('role');
  const initialRole: UserRole =
    initialRoleParam === 'admin'
      ? 'admin'
      : initialRoleParam === 'client'
      ? 'client'
      : 'influencer';

  const [role, setRole] = useState<UserRole>(initialRole);
  const [email, setEmail] = useState('influencer@influencerhub.platform');
  const [password, setPassword] = useState('demo123456');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (initialRoleParam === 'admin' || initialRoleParam === 'client' || initialRoleParam === 'influencer') {
      setRole(initialRoleParam);
    }
  }, [initialRoleParam]);

  useEffect(() => {
    if (role === 'influencer') {
      setEmail('influencer@influencerhub.platform');
      setPassword('demo123456');
    } else if (role === 'client') {
      setEmail('business@influencerhub.platform');
      setPassword('demo123456');
    } else {
      setEmail('admin@influencerhub.platform');
      setPassword('admin123456');
    }
  }, [role]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg(null);

    const target =
      role === 'admin'
        ? '/admin/dashboard'
        : role === 'client'
        ? '/client/dashboard'
        : '/dashboard';

    try {
      const response = await fetch('/api/auth/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role, email, password }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data?.success) {
        setErrorMsg(data?.error || 'Sign in failed. Please check your credentials.');
        setIsLoading(false);
        return;
      }
      setSuccess(true);
      window.location.assign(target);
    } catch {
      setErrorMsg('Network error while establishing secure session.');
      setIsLoading(false);
    }
  };

  const getTargetTitle = () => {
    if (role === 'admin') return 'Platform Admin Dashboard';
    if (role === 'client') return 'Business Portal';
    return 'Influencer Workspace';
  };

  const getRoleLabel = () => {
    if (role === 'admin') return 'Platform Administrator';
    if (role === 'client') return 'Business Account';
    return 'Influencer Account';
  };

  return (
    <div className="w-full max-w-md space-y-6">

      <div className="text-center space-y-2">
        {/* Direct Public Home link */}
        <div className="flex items-center justify-between pb-1">
          <Link
            href="/"
            prefetch={true}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 transition"
          >
            <Home className="h-3.5 w-3.5" />
            <span>Public Home</span>
          </Link>
          <span className="text-[11px] text-slate-400 font-mono">v1.0 Fixed-Fee</span>
        </div>

        <Link href="/" prefetch={true} className="inline-flex items-center gap-2.5 font-black text-slate-900 text-lg">
          <div className="h-9 w-9 rounded-xl bg-purple-600 text-white flex items-center justify-center shadow-xs">
            <Sparkles className="h-5 w-5" />
          </div>
          <div className="text-left leading-tight">
            <span className="block text-base font-extrabold text-slate-900">Influencer Hub</span>
            <span className="block text-[11px] font-medium text-purple-600">Unified Access Gateway</span>
          </div>
        </Link>
        <h2 className="text-2xl font-extrabold text-slate-900">Sign In to Your Account</h2>
        <p className="text-xs text-slate-500">
          Choose your role to access your dedicated workspace or dashboard.
        </p>
      </div>

      {/* 3-Role Access Level Switcher */}
      <div className="grid grid-cols-3 p-1 bg-slate-200/80 rounded-2xl gap-1 text-xs">
        <button
          type="button"
          onClick={() => setRole('influencer')}
          className={`flex flex-col sm:flex-row items-center justify-center gap-1.5 py-2 px-2 rounded-xl font-bold transition-all ${
            role === 'influencer'
              ? 'bg-white text-purple-700 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <User className="h-3.5 w-3.5" />
          <span>Influencer</span>
        </button>

        <button
          type="button"
          onClick={() => setRole('client')}
          className={`flex flex-col sm:flex-row items-center justify-center gap-1.5 py-2 px-2 rounded-xl font-bold transition-all ${
            role === 'client'
              ? 'bg-white text-purple-700 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Building2 className="h-3.5 w-3.5" />
          <span>Business</span>
        </button>

        <button
          type="button"
          onClick={() => setRole('admin')}
          className={`flex flex-col sm:flex-row items-center justify-center gap-1.5 py-2 px-2 rounded-xl font-bold transition-all ${
            role === 'admin'
              ? 'bg-white text-purple-700 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <ShieldAlert className="h-3.5 w-3.5" />
          <span>Admin</span>
        </button>
      </div>

      <DemoNotice
        message={`Login Credentials pre-filled for ${getRoleLabel()} (${role.toUpperCase()}).`}
        className="w-full justify-center"
      />

      <Card className="shadow-lg border-slate-200">
        <CardContent className="pt-4">
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <label className="font-semibold text-slate-700 block mb-1">
                {role === 'admin'
                  ? 'Administrator Work Email'
                  : role === 'client'
                  ? 'Business Work Email'
                  : 'Influencer Email Address'}
              </label>
              <div className="relative">
                <Mail className="h-4 w-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-slate-900 focus:border-purple-500 focus:ring-2 focus:ring-purple-100 text-xs transition"
                  placeholder="name@domain.com"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="font-semibold text-slate-700">Password</label>
                <Link href="/auth/forgot-password" prefetch={true} className="text-purple-600 hover:text-purple-700 hover:underline">
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="h-4 w-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-slate-900 focus:border-purple-500 focus:ring-2 focus:ring-purple-100 text-xs transition font-mono"
                  placeholder="••••••••"
                />
              </div>
            </div>

            {errorMsg && (
              <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
                {errorMsg}
              </div>
            )}

            {success && (
              <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>
                  Authenticated as {getRoleLabel()}. Opening {getTargetTitle()}...
                </span>
              </div>
            )}

            <Button type="submit" variant="primary" className="w-full py-2.5" isLoading={isLoading}>
              Sign In to {getTargetTitle()}
            </Button>
          </form>

          {role !== 'admin' && (
            <div className="mt-5 pt-4 border-t border-slate-100 text-center text-xs text-slate-500">
              Need an account?{' '}
              <Link
                href={`/auth/register?role=${role}`}
                prefetch={true}
                className="font-semibold text-purple-600 hover:text-purple-700 hover:underline"
              >
                Register as {role === 'influencer' ? 'Creator' : 'Brand Client'}
              </Link>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

export default function LoginPage() {
  return (
    <InfluencerAppShell>
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <Suspense fallback={<div className="text-center text-xs text-slate-500">Loading sign-in form...</div>}>
          <LoginForm />
        </Suspense>
      </div>
    </InfluencerAppShell>
  );
}
