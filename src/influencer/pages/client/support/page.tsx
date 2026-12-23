'use client';

import React, { useState } from 'react';
import {
  HelpCircle,
  MessageSquare,
  ShieldAlert,
  FileCheck,
  Send,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { ClientLayout } from '@inf/components/layout/ClientLayout';
import { Card, CardContent } from '@inf/components/ui/Card';
import { Button } from '@inf/components/ui/Button';
import { Badge } from '@inf/components/ui/Badge';

export default function ClientSupportPage() {
  const [subject, setSubject] = useState('');
  const [category, setCategory] = useState('deliverable_dispute');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // FAQs
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: 'How does the fixed-fee deliverable sign-off work?',
      a: 'When you accept a creator’s proposal, the agreed fixed budget is locked in a Booking Agreement. Once the creator uploads the draft and you click "Approve Deliverable", the milestone is confirmed and an official disbursement receipt is generated.',
    },
    {
      q: 'What happens if a creator exceeds agreed revision limits?',
      a: 'Each booking specifies a maximum agreed revision limit (default: 2 revisions). Once those revisions are used, additional changes require a mutually agreed scope amendment or final sign-off. This protects creators from endless rework while ensuring brands receive compliant content.',
    },
    {
      q: 'How are commercial usage rights and whitelisting handled?',
      a: 'Standard contracts grant 12 months organic and paid digital distribution rights unless custom terms were explicitly stated in your campaign requirements.',
    },
    {
      q: 'What is the contractual dispute resolution procedure?',
      a: 'If a creator fails to deliver within agreed deadlines or content deviates significantly from agreed specifications, open a ticket under "Deliverable Non-Compliance" to freeze milestone settlement while our mediation team reviews the campaign audit trail.',
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setSubject('');
    setMessage('');
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <ClientLayout
      title="Client Support &amp; Dispute Desk"
      description="Access priority assistance, review contractual dispute policies, and submit mediation tickets for active creator agreements."
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Submit Support Ticket */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-slate-100 shadow-xs">
            <CardContent className="p-6 space-y-4 text-xs">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <div className="flex items-center gap-2">
                  <MessageSquare className="h-4 w-4 text-purple-600" />
                  <h3 className="text-sm font-bold text-slate-900">Open Priority Enterprise Ticket</h3>
                </div>
                <Badge variant="purple" size="sm">
                  Response within 4 hours
                </Badge>
              </div>

              {submitted ? (
                <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-2">
                  <CheckCircle2 className="h-8 w-8 text-emerald-600 mx-auto" />
                  <h4 className="text-sm font-bold text-slate-900">Support Ticket Created (#TKT-2026-904)</h4>
                  <p className="text-xs text-slate-600 max-w-sm mx-auto">
                    Our platform mediation team has received your inquiry. A case specialist has been assigned to your active agreement.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="font-semibold text-slate-700 block mb-1">Inquiry Category *</label>
                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-slate-900 bg-white text-xs outline-none focus:border-purple-500"
                      >
                        <option value="deliverable_dispute">Deliverable Non-Compliance</option>
                        <option value="creator_communication">Creator Communication Delay</option>
                        <option value="invoice_billing">GST Tax Invoice Question</option>
                        <option value="contract_amendment">Contract Scope Amendment</option>
                        <option value="general">General Platform Inquiry</option>
                      </select>
                    </div>

                    <div>
                      <label className="font-semibold text-slate-700 block mb-1">Ticket Subject *</label>
                      <input
                        type="text"
                        required
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="e.g. Deliverable 1 deadline missed on Cloud Accounting campaign"
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-slate-900 text-xs outline-none focus:border-purple-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">Issue Details &amp; Booking Reference *</label>
                    <textarea
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Include the Booking ID, deliverable name, and a factual summary of the issue..."
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-slate-900 text-xs outline-none focus:border-purple-500"
                    />
                  </div>

                  <div className="pt-2 flex justify-end">
                    <Button type="submit" variant="primary" size="sm" rightIcon={<Send className="h-3.5 w-3.5" />}>
                      Submit Ticket
                    </Button>
                  </div>
                </form>
              )}
            </CardContent>
          </Card>

          {/* Client FAQs Accordion */}
          <Card className="border-slate-100 shadow-xs">
            <CardContent className="p-6 space-y-4 text-xs">
              <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">
                Frequently Answered Contract Questions
              </h3>

              <div className="divide-y divide-slate-100">
                {faqs.map((faq, idx) => (
                  <div key={idx} className="py-3">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                      className="w-full flex items-center justify-between text-left font-bold text-slate-800 hover:text-purple-700 transition"
                    >
                      <span>{faq.q}</span>
                      {openFaq === idx ? (
                        <ChevronUp className="h-4 w-4 text-purple-600 shrink-0" />
                      ) : (
                        <ChevronDown className="h-4 w-4 text-slate-400 shrink-0" />
                      )}
                    </button>
                    {openFaq === idx && (
                      <p className="mt-2 text-slate-600 leading-relaxed text-xs pl-0 sm:pl-2">
                        {faq.a}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right 1 Col: Contract Policies */}
        <div className="space-y-6">
          <Card className="border-slate-100 shadow-xs">
            <CardContent className="p-6 space-y-4 text-xs">
              <div className="flex items-center gap-2">
                <ShieldAlert className="h-5 w-5 text-purple-600" />
                <h3 className="text-sm font-bold text-slate-900">Contractual Safeguards</h3>
              </div>

              <div className="space-y-3 text-slate-600">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                  <span className="font-bold text-slate-800 block">1. Locked Deliverable Milestones</span>
                  <p className="text-[11px] leading-relaxed">
                    Work commences only after both brand and creator mutually accept terms. Deliverables and fees are locked.
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                  <span className="font-bold text-slate-800 block">2. Structured Revision Audit Log</span>
                  <p className="text-[11px] leading-relaxed">
                    All revision requests are logged with timestamped feedback to protect both parties from scope creep.
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                  <span className="font-bold text-slate-800 block">3. Direct Milestone Settlement</span>
                  <p className="text-[11px] leading-relaxed">
                    Compensation releases only when you approve the deliverable draft or verify live published evidence.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </ClientLayout>
  );
}

