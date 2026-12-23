'use client';

import React, { useState } from 'react';
import Link from '@inf/next-shims/link';
import { Sparkles, Mail, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { Button } from '@inf/components/ui/Button';
import { Card, CardContent } from '@inf/components/ui/Card';
import { InfluencerAppShell } from '@inf/components/InfluencerAppShell';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(false);
    setSubmitted(true);
  };

  return (
    <InfluencerAppShell>
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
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
          <h2 className="text-2xl font-extrabold text-slate-900">Reset Your Password</h2>
          <p className="text-xs text-slate-500">
            Enter your creator email address and we'll send a password recovery link.
          </p>
        </div>

        <Card className="shadow-lg border-slate-200">
          <CardContent className="pt-4">
            {submitted ? (
              <div className="space-y-4 text-center text-xs">
                <div className="h-12 w-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h3 className="text-sm font-bold text-slate-900">Recovery Link Dispatched</h3>
                <p className="text-slate-600 leading-relaxed">
                  We sent password reset instructions to <strong>{email}</strong>.
                </p>
                <div className="pt-2">
                  <Link
                    href="/auth/reset-password"
                    prefetch={true}
                    className="w-full inline-flex items-center justify-center py-2 px-3 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-semibold transition shadow-xs"
                  >
                    Proceed to Reset Password Screen
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Creator Email Address</label>
                  <div className="relative">
                    <Mail className="h-4 w-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-slate-900 focus:border-purple-500 focus:ring-2 focus:ring-purple-100 text-xs transition"
                      placeholder="you@creator.com"
                    />
                  </div>
                </div>

                <Button type="submit" variant="primary" className="w-full py-2.5" isLoading={isLoading}>
                  Send Password Reset Link
                </Button>
              </form>
            )}

            <div className="mt-5 pt-4 border-t border-slate-100 text-center text-xs">
              <Link href="/auth/login" className="inline-flex items-center gap-1 font-semibold text-purple-600 hover:text-purple-700 hover:underline">
                <ArrowLeft className="h-3.5 w-3.5" /> Back to Creator Sign In
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
    </InfluencerAppShell>
  );
}

