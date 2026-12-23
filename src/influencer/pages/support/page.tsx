'use client';

import React, { useState } from 'react';
import { InfluencerLayout } from '@inf/components/layout/InfluencerLayout';
import {
  HelpCircle,
  FileQuestion,
  ShieldCheck,
  MessageCircle,
  Send,
  Check,
  ChevronDown,
  ChevronUp,
  AlertCircle,
  Clock,
  Mail,
  FileText,
} from 'lucide-react';

interface FAQ {
  q: string;
  a: string;
  category: string;
}

const FAQS: FAQ[] = [
  {
    category: 'Compensation & Payments',
    q: 'How does the Fixed-Fee compensation model work for Influencers?',
    a: 'In this marketplace, influencer collaborations operate strictly on fixed-fee compensation. When you submit a proposal and the client accepts, the agreed fixed fee is confirmed in the Booking Agreement. Creators are compensated for their agreed creative deliverables regardless of lead volume, sales, or clicks.',
  },
  {
    category: 'Compensation & Payments',
    q: 'How is payment processed and disbursed?',
    a: 'Payment processing architecture remains an OPEN business decision (Section 13 & 20 of product architecture). Whether clients pay influencers directly or through a platform/payment provider is awaiting final confirmation. The platform displays milestone schedules and records payment statuses as agreed.',
  },
  {
    category: 'Deliverables & Revisions',
    q: 'What is the platform policy regarding revisions on draft submissions?',
    a: 'Revision limits and turnaround windows are not fixed to a universal default. Instead, the revision count and turnaround expectations are negotiated terms confirmed in each specific Booking Agreement. Clients and influencers follow the exact limits documented in their locked agreement snapshot.',
  },
  {
    category: 'Agreement Terms',
    q: 'Can collaboration terms be altered after a booking is confirmed?',
    a: 'Once both parties confirm the booking, the agreement terms (including deliverables, deadlines, revision limits, and fixed fees) are locked. Any subsequent changes require mutual agreement and a formal addendum.',
  },
  {
    category: 'Platform Architecture',
    q: 'Can an Influencer also participate as an Affiliate Promoter?',
    a: 'The platform architecture keeps creator fixed-fee collaborations separate from affiliate promoter commission tracks. The Influencer Module focuses exclusively on fixed-fee collaborations for content creators.',
  },
];

export default function SupportPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [subject, setSubject] = useState('');
  const [category, setCategory] = useState('Payment Query');
  const [message, setMessage] = useState('');
  const [ticketSent, setTicketSent] = useState(false);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleSendTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) return;
    setTicketSent(true);
    setTimeout(() => {
      setSubject('');
      setMessage('');
      setTicketSent(false);
    }, 4000);
  };

  return (
    <InfluencerLayout>
      <div className="space-y-8 max-w-4xl">
        {/* Header */}
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-200">
              <HelpCircle className="h-3.5 w-3.5" /> Help Center
            </span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Support &amp; FAQ</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Answers on fixed-fee collaborations, deliverable reviews, and support inquiry submission.
          </p>
        </div>

        {/* Confirmed Architecture Principles Banner */}
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-purple-600 text-white shrink-0">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900">
                Agreed Collaboration Terms Govern Every Booking
              </h4>
              <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                Deliverable specifications, milestone payment schedules, and revision counts are determined by the specific terms accepted in each Booking Agreement.
              </p>
            </div>
          </div>
          <div className="shrink-0 text-xs font-semibold bg-white text-slate-700 px-3 py-1.5 rounded-lg border border-slate-300">
            Terms Governed by Agreement
          </div>
        </div>

        {/* FAQs Section */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <FileQuestion className="h-5 w-5 text-purple-600" /> Frequently Asked Questions
          </h2>

          <div className="space-y-2">
            {FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden transition"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full p-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition"
                  >
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-purple-600 block mb-0.5">
                        {faq.category}
                      </span>
                      <span className="font-bold text-slate-900 text-xs sm:text-sm">
                        {faq.q}
                      </span>
                    </div>
                    <div className="text-slate-400">
                      {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-4 pt-1 text-xs text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Support Ticket Submission */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <MessageCircle className="h-5 w-5 text-purple-600" />
            <h2 className="text-base font-bold text-slate-900">Submit a Support Inquiry</h2>
          </div>
          <p className="text-xs text-slate-500">
            Reach out to platform support regarding active bookings or milestone reviews.
          </p>

          {ticketSent ? (
            <div className="p-6 rounded-xl bg-emerald-50 border border-emerald-200 text-center space-y-2 animate-fade-in">
              <div className="h-10 w-10 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
                <Check className="h-5 w-5" />
              </div>
              <h4 className="text-sm font-bold text-emerald-900">Support Inquiry Submitted</h4>
              <p className="text-xs text-emerald-700 max-w-md mx-auto">
                Your inquiry has been logged for support review.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSendTicket} className="space-y-4 pt-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Inquiry Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs bg-white outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="Payment Query">Milestone Payment Status Query</option>
                    <option value="Deliverable Scope">Deliverable Scope &amp; Revision Terms</option>
                    <option value="Booking Cancellation">Agreement Cancellation Query</option>
                    <option value="Profile Verification">Profile Information Query</option>
                    <option value="General">General Inquiry</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Subject / Campaign Booking ID</label>
                  <input
                    type="text"
                    placeholder="e.g. Question regarding booking milestone"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs outline-none focus:ring-2 focus:ring-purple-500"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Detailed Explanation</label>
                <textarea
                  rows={4}
                  placeholder="Describe the issue, deliverable timeline, or question in detail..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs outline-none focus:ring-2 focus:ring-purple-500 resize-none leading-relaxed"
                  required
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-bold inline-flex items-center gap-2 shadow-sm transition"
                >
                  <Send className="h-4 w-4" /> Submit Inquiry
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </InfluencerLayout>
  );
}
