'use client';

import React, { useState, Suspense } from 'react';
import Link from '@inf/next-shims/link';
import { useSearchParams } from '@inf/next-shims/navigation';
import { Sparkles, MailCheck, CheckCircle2 } from 'lucide-react';
import { Button } from '@inf/components/ui/Button';
import { Card, CardContent } from '@inf/components/ui/Card';
import { InfluencerAppShell } from '@inf/components/InfluencerAppShell';

function VerifyEmailInner() {
  const searchParams = useSearchParams();
  const role = searchParams.get('role') === 'client' ? 'client' : 'influencer';
  const email = searchParams.get('email') || 'your email address';
  const [code] = useState(['7', '2', '9', '4', '1', '8']);
  const [isVerifying, setIsVerifying] = useState(false);
  const [verified, setVerified] = useState(false);

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsVerifying(true);
    try {
      await fetch('/api/auth/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'verify-email', role, email }),
      });
    } catch {}
    setVerified(true);
    if (role === 'client') {
      window.location.assign('/client/dashboard');
    } else {
      window.location.assign('/dashboard');
    }
  };

  return (
    <div className="w-full max-w-md space-y-6">
      {/* Background prefetch for instant dashboard redirection */}
      <div className="hidden" aria-hidden="true">
        <Link href="/dashboard" prefetch={true}>Creator Dashboard</Link>
        <Link href="/client/dashboard" prefetch={true}>Client Dashboard</Link>
      </div>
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
        <div className="h-12 w-12 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center mx-auto my-2">
          <MailCheck className="h-6 w-6" />
        </div>
        <h2 className="text-2xl font-extrabold text-slate-900">Verify Your Email Address</h2>
        <p className="text-xs text-slate-500">
          We sent a 6-digit confirmation code to <strong className="text-slate-700">{email}</strong>.
        </p>
      </div>

      <Card className="shadow-lg border-slate-200">
        <CardContent className="pt-4">
          <form onSubmit={handleVerify} className="space-y-5 text-xs text-center">
            <div className="flex justify-center gap-2">
              {code.map((digit, i) => (
                <input
                  key={i}
                  type="text"
                  maxLength={1}
                  value={digit}
                  readOnly
                  className="w-10 h-12 text-center text-lg font-bold border border-slate-200 rounded-xl bg-slate-50 text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-200"
                />
              ))}
            </div>

            {verified && (
              <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center justify-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span>Account verified! Loading your dashboard...</span>
              </div>
            )}

            <Button type="submit" variant="primary" className="w-full py-2.5" isLoading={isVerifying}>
              Verify &amp; Enter Workspace
            </Button>

            <div className="text-[11px] text-slate-400">
              Didn't receive the code?{' '}
              <button type="button" className="text-purple-600 font-semibold hover:underline" onClick={() => alert('Verification code re-sent.')}>
                Resend Code
              </button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <InfluencerAppShell>
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <Suspense fallback={<div className="text-xs text-slate-500">Loading verification...</div>}>
          <VerifyEmailInner />
        </Suspense>
      </div>
    </InfluencerAppShell>
  );
}

