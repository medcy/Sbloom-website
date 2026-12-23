'use client';

import React, { useState } from 'react';
import Link from '@inf/next-shims/link';
import { useRouter } from '@inf/next-shims/navigation';
import { Sparkles, Lock, CheckCircle2 } from 'lucide-react';
import { Button } from '@inf/components/ui/Button';
import { Card, CardContent } from '@inf/components/ui/Card';
import { InfluencerAppShell } from '@inf/components/InfluencerAppShell';

export default function ResetPasswordPage() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isResetting, setIsResetting] = useState(false);
  const [done, setDone] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert('Passwords do not match.');
      return;
    }
    setIsResetting(true);
    setDone(true);
    router.replace('/auth/login');
  };

  return (
    <InfluencerAppShell>
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      {/* Background prefetch to make login redirection immediate */}
      <div className="hidden" aria-hidden="true">
        <Link href="/auth/login" prefetch={true}>Login</Link>
      </div>
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <Link href="/" className="inline-flex items-center gap-2.5 font-black text-slate-900 text-lg">
            <div className="h-9 w-9 rounded-xl bg-purple-600 text-white flex items-center justify-center shadow-xs">
              <Sparkles className="h-5 w-5" />
            </div>
            <div className="text-left leading-tight">
              <span className="block text-base font-extrabold text-slate-900">Influencer Hub</span>
              <span className="block text-[11px] font-medium text-slate-400">Creator Workspace</span>
            </div>
          </Link>
          <h2 className="text-2xl font-extrabold text-slate-900">Set New Password</h2>
          <p className="text-xs text-slate-500">
            Create a secure password for your creator account.
          </p>
        </div>

        <Card className="shadow-lg border-slate-200">
          <CardContent className="pt-4">
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">New Password</label>
                <div className="relative">
                  <Lock className="h-4 w-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-slate-900 text-xs focus:border-purple-500 focus:ring-2 focus:ring-purple-100 transition"
                    placeholder="New password (min 8 chars)"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Confirm New Password</label>
                <div className="relative">
                  <Lock className="h-4 w-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-slate-900 text-xs focus:border-purple-500 focus:ring-2 focus:ring-purple-100 transition"
                    placeholder="Re-enter password"
                  />
                </div>
              </div>

              {done && (
                <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  <span>Password updated! Redirecting to login...</span>
                </div>
              )}

              <Button type="submit" variant="primary" className="w-full py-2.5" isLoading={isResetting}>
                Save Password &amp; Sign In
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
    </InfluencerAppShell>
  );
}

