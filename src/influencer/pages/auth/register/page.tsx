'use client';

import React, { useState, Suspense } from 'react';
import Link from '@inf/next-shims/link';
import { useRouter, useSearchParams } from '@inf/next-shims/navigation';
import { Sparkles, Lock, Mail, User, Phone, Building2, Globe } from 'lucide-react';
import { Button } from '@inf/components/ui/Button';
import { Card, CardContent } from '@inf/components/ui/Card';
import { InfluencerAppShell } from '@inf/components/InfluencerAppShell';

function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialRole = searchParams.get('role') === 'client' ? 'client' : 'influencer';

  const [role, setRole] = useState<'influencer' | 'client'>(initialRole);
  const [name, setName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [website, setWebsite] = useState('');
  const [password, setPassword] = useState('');
  const [category, setCategory] = useState<'influencer' | 'content_creator' | 'ugc_specialist'>('influencer');
  const [agreed, setAgreed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed) {
      setErrorMsg('Please agree to the platform collaboration terms and privacy notice.');
      return;
    }
    setErrorMsg(null);
    setIsLoading(true);
    try {
      const response = await fetch('/api/auth/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'register',
          role,
          fullName: name,
          companyName,
          email,
          password,
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data?.success) {
        setErrorMsg(data?.error || 'Could not register account.');
        setIsLoading(false);
        return;
      }
      router.replace(`/auth/verify-email?email=${encodeURIComponent(email)}&role=${role}`);
    } catch {
      setErrorMsg('Network error during registration.');
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-lg space-y-6">
      {/* Background prefetch to make email verification redirection instant */}
      <div className="hidden" aria-hidden="true">
        <Link href="/auth/verify-email" prefetch={true}>Verify Email</Link>
      </div>
      <div className="text-center space-y-2">
        <Link href="/" className="inline-flex items-center gap-2.5 font-black text-slate-900 text-lg">
          <div className="h-9 w-9 rounded-xl bg-purple-600 text-white flex items-center justify-center shadow-xs">
            <Sparkles className="h-5 w-5" />
          </div>
          <div className="text-left leading-tight">
            <span className="block text-base font-extrabold text-slate-900">Influencer Hub</span>
            <span className="block text-[11px] font-medium text-slate-400">Two-Sided Platform</span>
          </div>
        </Link>
        <h2 className="text-2xl font-extrabold text-slate-900">
          {role === 'influencer' ? 'Influencer Account Registration' : 'Business Account Registration'}
        </h2>
        <p className="text-xs text-slate-500">
          {role === 'influencer'
            ? 'Join the fixed-fee collaboration marketplace as a verified influencer.'
            : 'Post marketing campaigns and hire verified influencers on locked milestone terms.'}
        </p>
      </div>

      {/* Role Toggle Switcher */}
      <div className="grid grid-cols-2 p-1 bg-slate-200/70 rounded-2xl gap-1">
        <button
          type="button"
          onClick={() => setRole('influencer')}
          className={`flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-bold transition-all ${
            role === 'influencer'
              ? 'bg-white text-purple-700 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <User className="h-3.5 w-3.5" />
          <span>I am an Influencer</span>
        </button>
        <button
          type="button"
          onClick={() => setRole('client')}
          className={`flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-bold transition-all ${
            role === 'client'
              ? 'bg-white text-purple-700 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Building2 className="h-3.5 w-3.5" />
          <span>I am a Business</span>
        </button>
      </div>

      <Card className="shadow-lg border-slate-200">
        <CardContent className="pt-4">
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            {role === 'influencer' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Full Name</label>
                  <div className="relative">
                    <User className="h-4 w-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-slate-900 focus:border-purple-500 focus:ring-2 focus:ring-purple-100 text-xs transition"
                      placeholder="Example: Your Full Name"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Influencer Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900 bg-white text-xs focus:border-purple-500 focus:ring-2 focus:ring-purple-100 transition"
                  >
                    <option value="influencer">Influencer</option>
                    <option value="content_creator">Content Creator</option>
                    <option value="ugc_specialist">UGC Specialist</option>
                  </select>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Company / Business Name</label>
                  <div className="relative">
                    <Building2 className="h-4 w-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      required
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-slate-900 focus:border-purple-500 focus:ring-2 focus:ring-purple-100 text-xs transition"
                      placeholder="Example: Your Business Pvt Ltd"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Official Website</label>
                  <div className="relative">
                    <Globe className="h-4 w-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="url"
                      required
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-slate-900 focus:border-purple-500 focus:ring-2 focus:ring-purple-100 text-xs transition"
                      placeholder="Example: https://yourbusiness.com"
                    />
                  </div>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">
                  {role === 'influencer' ? 'Email Address' : 'Work Email Address'}
                </label>
                <div className="relative">
                  <Mail className="h-4 w-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-slate-900 focus:border-purple-500 focus:ring-2 focus:ring-purple-100 text-xs transition"
                    placeholder={role === 'influencer' ? 'you@creator.com' : 'contact@company.com'}
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Phone Number</label>
                <div className="relative">
                  <Phone className="h-4 w-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-slate-900 focus:border-purple-500 focus:ring-2 focus:ring-purple-100 text-xs transition"
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">Account Password</label>
              <div className="relative">
                <Lock className="h-4 w-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-slate-900 focus:border-purple-500 focus:ring-2 focus:ring-purple-100 text-xs transition"
                  placeholder="Minimum 8 characters"
                />
              </div>
            </div>

            <div className="flex items-start gap-2.5 pt-1">
              <input
                type="checkbox"
                id="agree"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="mt-0.5 rounded border-slate-300 text-purple-600 focus:ring-purple-500 h-4 w-4"
              />
              <label htmlFor="agree" className="text-[11px] text-slate-600 leading-normal">
                I agree to the <strong>Fixed-Fee Collaboration Terms</strong>, deliverable milestone guidelines, and acknowledge the privacy policy.
              </label>
            </div>

            {errorMsg && (
              <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
                {errorMsg}
              </div>
            )}

            <Button type="submit" variant="primary" className="w-full py-2.5" isLoading={isLoading}>
              Register as {role === 'influencer' ? 'Creator' : 'Brand Client'}
            </Button>
          </form>

          <div className="mt-5 pt-4 border-t border-slate-100 text-center text-xs text-slate-500">
            Already have an account?{' '}
            <Link href={`/auth/login?role=${role}`} className="font-semibold text-purple-600 hover:text-purple-700 hover:underline">
              Sign In
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <InfluencerAppShell>
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <Suspense fallback={<div className="text-center text-xs text-slate-500">Loading registration form...</div>}>
          <RegisterForm />
        </Suspense>
      </div>
    </InfluencerAppShell>
  );
}
