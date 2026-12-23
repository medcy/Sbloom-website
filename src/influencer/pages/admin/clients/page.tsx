'use client';

import React, { useState, useEffect } from 'react';
import Link from '@inf/next-shims/link';
import {
  Building2,
  Search,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Mail,
  MapPin,
  DollarSign,
  ArrowRight,
  ShieldCheck,
  Home,
  User,
  Calendar,
  Layers,
  Clock,
  X,
  ShieldAlert,
} from 'lucide-react';
import { AdminLayout } from '@inf/components/layout/AdminLayout';
import { adminDataStore, type AdminClientItem } from '@inf/lib/adminDataStore';

export default function AdminClientsPage() {
  const [clients, setClients] = useState<AdminClientItem[]>([]);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/admin/clients')
      .then((r) => (r.ok ? r.json() : null))
      .then((res) => {
        if (!cancelled && res?.success && Array.isArray(res.data)) {
          setClients(res.data);
        }
      })
      .catch(() => {
        if (!cancelled) setClients(adminDataStore.getClients());
      });
    return () => {
      cancelled = true;
    };
  }, []);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'ACTIVE' | 'PENDING_VERIFICATION' | 'SUSPENDED'>('ALL');
  const [toast, setToast] = useState<string | null>(null);
  const [selectedClient, setSelectedClient] = useState<AdminClientItem | null>(null);

  const handleToggleStatus = (clientId: string) => {
    const updated = adminDataStore.toggleClientStatus(clientId);
    if (updated) {
      setClients([...adminDataStore.getClients()]);
      if (selectedClient && selectedClient.id === clientId) {
        setSelectedClient({ ...updated });
      }
      setToast(`Client organization ${updated.companyName} status set to ${updated.status}.`);
      setTimeout(() => setToast(null), 3500);
    }
  };

  const filteredClients = clients.filter((c) => {
    const matchesSearch =
      !search.trim() ||
      c.companyName.toLowerCase().includes(search.toLowerCase()) ||
      c.brandName.toLowerCase().includes(search.toLowerCase()) ||
      c.registeredUser.toLowerCase().includes(search.toLowerCase()) ||
      c.contactEmail.toLowerCase().includes(search.toLowerCase()) ||
      c.industry.toLowerCase().includes(search.toLowerCase()) ||
      c.billingCity.toLowerCase().includes(search.toLowerCase());

    const matchesStatus = statusFilter === 'ALL' || c.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <AdminLayout>
      <div className="space-y-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Businesses Management
              </h1>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-purple-50 text-[#7C3AED] border border-purple-200">
                <Building2 className="h-3.5 w-3.5" /> Multi-Tenant Roster
              </span>
            </div>
            <p className="text-sm text-slate-500">
              Platform-wide administration of registered client corporate entities, tenant status, and campaign oversight.
            </p>
          </div>

          <Link
            href="/"
            prefetch={true}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-purple-50 text-slate-700 hover:text-[#7C3AED] text-xs font-semibold transition shadow-2xs self-start sm:self-center"
          >
            <Home className="h-4 w-4" />
            <span>Public Home</span>
          </Link>
        </div>

        {/* Isolation Policy Alert */}
        <div className="p-4 rounded-xl bg-purple-50/60 border border-purple-200 text-xs text-purple-950 flex items-start gap-3 shadow-2xs">
          <ShieldCheck className="h-4 w-4 text-[#7C3AED] shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <p className="font-bold">Strict Tenant Data Isolation Policy</p>
            <p className="text-purple-800">
              Each client organization operates as an isolated tenant. Non-admin users cannot access cross-organization records.
            </p>
          </div>
        </div>

        {/* Feedback Alert */}
        {toast && (
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs sm:text-sm text-emerald-800 flex items-center justify-between gap-3 shadow-2xs">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>{toast}</span>
            </div>
            <button
              type="button"
              onClick={() => setToast(null)}
              className="font-bold text-emerald-900 hover:underline"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Search & Filters */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <div className="relative w-full md:max-w-md">
            <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by company, brand, user, or email..."
              className="w-full pl-10 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 focus:border-[#7C3AED]"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
            {(['ALL', 'ACTIVE', 'PENDING_VERIFICATION', 'SUSPENDED'] as const).map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setStatusFilter(filter)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                  statusFilter === filter
                    ? 'bg-purple-600 text-white shadow-2xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {filter === 'ALL'
                  ? 'All Statuses'
                  : filter === 'PENDING_VERIFICATION'
                  ? 'Pending'
                  : filter.charAt(0) + filter.slice(1).toLowerCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Client Organizations Table */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50/80 text-slate-500 font-medium">
                <tr>
                  <th className="px-6 py-3.5">Organization &amp; Brand</th>
                  <th className="px-6 py-3.5">Registered User</th>
                  <th className="px-6 py-3.5">Email Contact</th>
                  <th className="px-6 py-3.5">Reg. Date</th>
                  <th className="px-6 py-3.5">Campaigns</th>
                  <th className="px-6 py-3.5">Last Login</th>
                  <th className="px-6 py-3.5">Status</th>
                  <th className="px-6 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {filteredClients.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="px-6 py-8 text-center text-slate-400">
                      No client organizations matching filter criteria.
                    </td>
                  </tr>
                ) : (
                  filteredClients.map((client) => (
                    <tr key={client.id} className="hover:bg-slate-50/60 transition">
                      {/* Organization Name & Brand */}
                      <td className="px-6 py-4">
                        <div className="font-bold text-slate-900 flex items-center gap-1.5">
                          {client.companyName}
                          {client.isDemo && (
                            <span className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-slate-100 text-slate-500 border border-slate-200">
                              Demo
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-slate-500 font-medium">
                          {client.brandName} • {client.industry}
                        </div>
                      </td>

                      {/* Registered User */}
                      <td className="px-6 py-4">
                        <div className="font-medium text-slate-800 flex items-center gap-1.5">
                          <User className="h-3.5 w-3.5 text-slate-400" />
                          <span>{client.registeredUser}</span>
                        </div>
                        <div className="text-[10px] text-slate-400">Primary Administrator</div>
                      </td>

                      {/* Email */}
                      <td className="px-6 py-4 font-mono text-slate-600">
                        {client.contactEmail}
                      </td>

                      {/* Registration Date */}
                      <td className="px-6 py-4 text-slate-500 whitespace-nowrap">
                        {new Date(client.registrationDate).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </td>

                      {/* Campaign Count */}
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center gap-1 font-bold text-slate-900">
                          <Layers className="h-3.5 w-3.5 text-purple-600" />
                          {client.campaignsCount} active
                        </span>
                      </td>

                      {/* Last Login */}
                      <td className="px-6 py-4 text-slate-500">
                        {client.lastLogin ? (
                          <div className="flex items-center gap-1 text-emerald-700 font-mono text-[11px]">
                            <Clock className="h-3 w-3" />
                            <span>{new Date(client.lastLogin).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                          </div>
                        ) : (
                          <span className="text-slate-400 italic text-[11px]">None recorded</span>
                        )}
                      </td>

                      {/* Status */}
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-semibold ${
                            client.status === 'ACTIVE'
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : client.status === 'PENDING_VERIFICATION'
                              ? 'bg-amber-50 text-amber-700 border border-amber-200'
                              : 'bg-red-50 text-red-700 border border-red-200'
                          }`}
                        >
                          {client.status}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="px-6 py-4 text-right space-x-2">
                        <button
                          type="button"
                          onClick={() => setSelectedClient(client)}
                          className="px-2.5 py-1 rounded-lg border border-slate-200 bg-white hover:bg-purple-50 text-slate-700 hover:text-[#7C3AED] font-semibold transition"
                        >
                          View Profile
                        </button>
                        <button
                          type="button"
                          onClick={() => handleToggleStatus(client.id)}
                          className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition ${
                            client.status === 'ACTIVE'
                              ? 'bg-red-50 text-red-600 hover:bg-red-100 border border-red-200'
                              : 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100 border border-emerald-200'
                          }`}
                        >
                          {client.status === 'ACTIVE' ? 'Suspend' : 'Activate'}
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Detailed Client Profile Modal */}
        {selectedClient && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
            <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-xl w-full p-6 space-y-6 relative animate-in fade-in zoom-in-95 duration-200">
              {/* Modal Header */}
              <div className="flex items-start justify-between border-b border-slate-100 pb-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Building2 className="h-5 w-5 text-[#7C3AED]" />
                    <h2 className="text-xl font-extrabold text-slate-900">
                      {selectedClient.companyName}
                    </h2>
                  </div>
                  <p className="text-xs text-slate-500">
                    Tenant ID: <code className="font-mono text-[#7C3AED]">{selectedClient.id}</code>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedClient(null)}
                  className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="space-y-4 text-xs">
                {/* Details Grid */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                    <span className="text-slate-400 font-medium">Brand Name</span>
                    <div className="font-bold text-slate-900">{selectedClient.brandName}</div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                    <span className="text-slate-400 font-medium">Industry</span>
                    <div className="font-bold text-slate-900">{selectedClient.industry}</div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                    <span className="text-slate-400 font-medium">Billing Location</span>
                    <div className="font-bold text-slate-900">{selectedClient.billingCity}, India</div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                    <span className="text-slate-400 font-medium">Committed Budget</span>
                    <div className="font-bold text-slate-900 font-mono">
                      ₹{selectedClient.totalCommittedBudget.toLocaleString('en-IN')} INR
                    </div>
                  </div>
                </div>

                {/* Primary Registered User */}
                <div className="p-4 rounded-2xl bg-purple-50/50 border border-purple-100 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#7C3AED]">Primary Organization Owner</span>
                    <span className="px-2 py-0.5 rounded-full bg-purple-100 text-[#7C3AED] text-[10px] font-bold">
                      OWNER Role
                    </span>
                  </div>
                  <div className="space-y-0.5 text-slate-800">
                    <p className="font-semibold text-slate-900">{selectedClient.registeredUser}</p>
                    <p className="font-mono text-slate-600">{selectedClient.contactEmail}</p>
                    <p className="text-slate-500 text-[11px]">
                      Registered on {new Date(selectedClient.registrationDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                {/* Security and Tenant Boundary Note */}
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-600 space-y-1">
                  <div className="flex items-center gap-1.5 font-semibold text-slate-800">
                    <ShieldCheck className="h-4 w-4 text-[#7C3AED]" />
                    <span>Tenant Boundary Protection</span>
                  </div>
                  <p className="text-[11px] leading-relaxed">
                    This organization operates under strict multi-tenant boundary isolation. No other client organization can query its campaigns, proposals, or payments.
                  </p>
                </div>
              </div>

              {/* Modal Actions */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => handleToggleStatus(selectedClient.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
                    selectedClient.status === 'ACTIVE'
                      ? 'bg-red-50 text-red-700 hover:bg-red-100 border border-red-200'
                      : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200'
                  }`}
                >
                  {selectedClient.status === 'ACTIVE' ? 'Suspend Organization' : 'Reactivate Organization'}
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedClient(null)}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition"
                >
                  Close Profile
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
