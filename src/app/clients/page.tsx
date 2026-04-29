"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { 
  Users, 
  Search, 
  Plus, 
  MoreHorizontal, 
  Mail, 
  Phone,
  Briefcase,
  MapPin,
  X,
  CheckCircle2,
  Clock
} from "lucide-react";
import { cn } from "@/lib/utils";

const clients = [
  { id: 1, name: "Global Tech Inc.", contact: "Sarah Chen", email: "sarah@globaltech.com", location: "San Francisco, CA", status: "Active", bookings: 42, spent: "$124,500" },
  { id: 2, name: "NexGen Solutions", contact: "Mike Johnson", email: "mike@nexgen.io", location: "Austin, TX", status: "Active", bookings: 18, spent: "$45,200" },
  { id: 3, name: "Summit Partners", contact: "Emma Wilson", email: "emma@summit.com", location: "New York, NY", status: "Pending", bookings: 0, spent: "$0" },
  { id: 4, name: "Horizon Media", contact: "David Miller", email: "david@horizon.media", location: "London, UK", status: "Active", bookings: 86, spent: "$312,000" },
  { id: 5, name: "Velocity Ventures", contact: "Elena Rodriguez", email: "elena@velocity.vc", location: "Miami, FL", status: "Inactive", bookings: 12, spent: "$28,400" },
];

export default function ClientsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-brand-primary">Client Management</h1>
            <p className="text-brand-secondary font-medium mt-1">Manage your corporate accounts and individual clients.</p>
          </div>
          <Button onClick={() => setIsModalOpen(true)} variant="premium" size="lg" className="rounded-full shadow-premium-lg">
            <Plus className="mr-2 h-5 w-5" />
            Add New Client
          </Button>
        </div>

        {/* Toolbar */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-brand-muted" />
            <Input 
              placeholder="Search by client name, contact, or email..." 
              className="pl-10 h-11 border-slate-200"
            />
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="h-11">Status: All</Button>
            <Button variant="outline" className="h-11">Location: Worldwide</Button>
          </div>
        </div>

        {/* Table */}
        <Card className="overflow-hidden border-none shadow-premium-lg">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/50 border-b border-slate-100">
                  <th className="px-6 py-4 text-xs font-bold text-brand-muted uppercase tracking-wider">Client</th>
                  <th className="px-6 py-4 text-xs font-bold text-brand-muted uppercase tracking-wider">Contact</th>
                  <th className="px-6 py-4 text-xs font-bold text-brand-muted uppercase tracking-wider">Location</th>
                  <th className="px-6 py-4 text-xs font-bold text-brand-muted uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 text-xs font-bold text-brand-muted uppercase tracking-wider">Activity</th>
                  <th className="px-6 py-4 text-xs font-bold text-brand-muted uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {clients.map((client) => (
                  <tr key={client.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-slate-100 flex items-center justify-center font-bold text-brand-primary">
                          {client.name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-brand-primary">{client.name}</p>
                          <p className="text-[10px] font-bold text-brand-muted uppercase tracking-tighter">Enterprise Account</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-1">
                        <p className="text-sm font-semibold text-brand-primary">{client.contact}</p>
                        <div className="flex items-center gap-2 text-brand-muted">
                          <Mail className="h-3 w-3" />
                          <span className="text-xs">{client.email}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-brand-secondary">
                        <MapPin className="h-3 w-3" />
                        <span className="text-sm font-medium">{client.location}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={cn(
                        "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase",
                        client.status === "Active" ? "bg-emerald-50 text-emerald-600" :
                        client.status === "Pending" ? "bg-amber-50 text-amber-600" :
                        "bg-slate-100 text-brand-muted"
                      )}>
                        {client.status === "Active" ? <CheckCircle2 className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
                        {client.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-1">
                        <p className="text-sm font-bold text-brand-primary">{client.bookings} Bookings</p>
                        <p className="text-xs text-brand-secondary font-medium">{client.spent} Total Spend</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="p-2 text-brand-muted hover:text-brand-primary transition-colors">
                        <MoreHorizontal className="h-5 w-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-6 py-4 bg-slate-50/50 border-t border-slate-100 flex items-center justify-between">
            <p className="text-xs font-bold text-brand-muted uppercase">Showing 5 of 124 clients</p>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" disabled>Previous</Button>
              <Button variant="outline" size="sm">Next</Button>
            </div>
          </div>
        </Card>

        {/* Add Client Modal */}
        <AnimatePresence>
          {isModalOpen && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsModalOpen(false)}
                className="absolute inset-0 bg-brand-primary/40 backdrop-blur-sm"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="relative w-full max-w-lg bg-white rounded-premium-xl shadow-premium-xl overflow-hidden"
              >
                <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                  <h3 className="text-xl font-bold text-brand-primary">Add New Client</h3>
                  <button onClick={() => setIsModalOpen(false)} className="p-2 text-brand-muted hover:text-brand-primary transition-colors">
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <div className="p-8 space-y-6">
                  <div className="space-y-4">
                    <div>
                      <label className="text-xs font-bold text-brand-muted uppercase tracking-wider mb-2 block">Company Name</label>
                      <Input placeholder="e.g. Acme Corp" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-bold text-brand-muted uppercase tracking-wider mb-2 block">Primary Contact</label>
                        <Input placeholder="John Doe" />
                      </div>
                      <div>
                        <label className="text-xs font-bold text-brand-muted uppercase tracking-wider mb-2 block">Email Address</label>
                        <Input placeholder="john@acme.com" />
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-bold text-brand-muted uppercase tracking-wider mb-2 block">Location</label>
                      <Input placeholder="City, Country" />
                    </div>
                  </div>
                  <div className="flex gap-4 pt-4">
                    <Button onClick={() => setIsModalOpen(false)} variant="outline" className="flex-1">Cancel</Button>
                    <Button onClick={() => setIsModalOpen(false)} variant="premium" className="flex-1">Create Account</Button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </DashboardLayout>
  );
}
