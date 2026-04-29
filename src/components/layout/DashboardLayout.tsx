"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  LayoutDashboard, 
  Plane, 
  Users, 
  BarChart3, 
  Settings, 
  LogOut, 
  ChevronLeft, 
  ChevronRight,
  Bell,
  Search,
  MessageSquare
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const sidebarLinks = [
  { name: "Overview", icon: LayoutDashboard, href: "/dashboard" },
  { name: "Bookings", icon: Plane, href: "/booking" },
  { name: "Clients", icon: Users, href: "/clients" },
  { name: "Analytics", icon: BarChart3, href: "/analytics" },
  { name: "AI Assistant", icon: MessageSquare, href: "/ai-assistant" },
  { name: "Settings", icon: Settings, href: "/settings" },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <div className="flex h-screen bg-brand-bg overflow-hidden">
      {/* Sidebar */}
      <motion.aside
        animate={{ width: collapsed ? 80 : 280 }}
        className="relative bg-white border-r border-slate-200 flex flex-col z-40 transition-all duration-300"
      >
        <div className="p-6 flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-3 overflow-hidden whitespace-nowrap">
            <div className="h-10 w-10 min-w-[40px] relative overflow-hidden rounded-xl bg-white p-1 border border-slate-100 shadow-sm">
              <Image src="/logo.png" alt="Aura Logo" fill className="object-contain" />
            </div>
            {!collapsed && (
              <span className="text-xl font-bold tracking-tight text-brand-primary">Aura</span>
            )}
          </Link>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2">
          {sidebarLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "flex items-center gap-4 px-4 py-3 rounded-premium transition-all group overflow-hidden whitespace-nowrap",
                  isActive 
                    ? "bg-brand-primary text-white shadow-premium" 
                    : "text-brand-secondary hover:bg-slate-100 hover:text-brand-primary"
                )}
              >
                <link.icon className={cn("h-5 w-5", isActive ? "text-white" : "text-brand-muted group-hover:text-brand-primary")} />
                {!collapsed && (
                  <span className="font-semibold text-sm">{link.name}</span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-100">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="flex items-center gap-4 w-full px-4 py-3 text-brand-muted hover:text-brand-primary hover:bg-slate-100 rounded-premium transition-all"
          >
            {collapsed ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
            {!collapsed && <span className="font-semibold text-sm">Collapse</span>}
          </button>
          
          <Link
            href="/"
            className="flex items-center gap-4 w-full px-4 py-3 mt-2 text-red-500 hover:bg-red-50 rounded-premium transition-all"
          >
            <LogOut className="h-5 w-5" />
            {!collapsed && <span className="font-semibold text-sm">Logout</span>}
          </Link>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-20 bg-white border-b border-slate-200 px-8 flex items-center justify-between z-30">
          <div className="relative w-96 hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-brand-muted" />
            <input
              type="text"
              placeholder="Search bookings, clients, or data..."
              className="w-full bg-slate-50 border border-slate-200 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent/20 focus:border-brand-accent transition-all"
            />
          </div>

          <div className="flex items-center gap-6">
            <button className="relative p-2 text-brand-muted hover:text-brand-primary transition-colors">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-brand-accent rounded-full border-2 border-white" />
            </button>
            <div className="h-10 w-px bg-slate-200" />
            <div className="flex items-center gap-3 cursor-pointer group">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-brand-primary group-hover:text-brand-accent transition-colors">Alex Reynolds</p>
                <p className="text-[10px] font-bold text-brand-muted uppercase tracking-wider">Enterprise Admin</p>
              </div>
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-brand-accent to-blue-600 flex items-center justify-center text-white font-bold shadow-premium">
                AR
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
