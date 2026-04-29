"use client";

import { motion } from "framer-motion";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { 
  TrendingUp, 
  Users, 
  Plane, 
  DollarSign, 
  ArrowUpRight, 
  ArrowDownRight,
  Clock,
  MoreVertical
} from "lucide-react";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from "recharts";

import { cn } from "@/lib/utils";

const data = [
  { name: "Jan", bookings: 4000 },
  { name: "Feb", bookings: 3000 },
  { name: "Mar", bookings: 5000 },
  { name: "Apr", bookings: 4500 },
  { name: "May", bookings: 6000 },
  { name: "Jun", bookings: 5500 },
  { name: "Jul", bookings: 7000 },
];

const stats = [
  { 
    title: "Total Bookings", 
    value: "12,842", 
    change: "+12.5%", 
    trend: "up", 
    icon: Plane,
    color: "text-blue-600",
    bg: "bg-blue-50"
  },
  { 
    title: "Active Clients", 
    value: "1,204", 
    change: "+4.2%", 
    trend: "up", 
    icon: Users,
    color: "text-emerald-600",
    bg: "bg-emerald-50"
  },
  { 
    title: "Revenue (MTD)", 
    value: "$428.5k", 
    change: "+18.2%", 
    trend: "up", 
    icon: DollarSign,
    color: "text-brand-primary",
    bg: "bg-slate-100"
  },
  { 
    title: "Avg. Booking Value", 
    value: "$1,240", 
    change: "-2.1%", 
    trend: "down", 
    icon: TrendingUp,
    color: "text-violet-600",
    bg: "bg-violet-50"
  },
];

const recentActivity = [
  { user: "Global Tech Inc.", action: "New Flight Booking", route: "SFO → LHR", time: "2 mins ago", status: "confirmed" },
  { user: "Sarah Jenkins", action: "Hotel Reservation", route: "The Ritz, Paris", time: "15 mins ago", status: "pending" },
  { user: "NexGen Solutions", action: "Group Trip Created", route: "Tokyo Summit", time: "1 hour ago", status: "confirmed" },
  { user: "James Wilson", action: "Flight Cancellation", route: "DXB → JFK", time: "3 hours ago", status: "cancelled" },
];

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-brand-primary">Dashboard Overview</h1>
            <p className="text-brand-secondary font-medium mt-1">Welcome back, here's what's happening today.</p>
          </div>
          <button className="px-4 py-2 bg-white border border-slate-200 rounded-premium font-bold text-sm text-brand-primary shadow-premium hover:bg-slate-50 transition-all flex items-center gap-2">
            <Clock className="h-4 w-4" />
            Last 30 Days
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`${stat.bg} ${stat.color} p-3 rounded-xl`}>
                      <stat.icon className="h-6 w-6" />
                    </div>
                    <div className={cn(
                      "flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full",
                      stat.trend === "up" ? "text-emerald-600 bg-emerald-50" : "text-red-600 bg-red-50"
                    )}>
                      {stat.trend === "up" ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                      {stat.change}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-brand-muted uppercase tracking-wider">{stat.title}</p>
                    <h3 className="text-3xl font-bold text-brand-primary mt-1">{stat.value}</h3>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Chart */}
          <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between pb-8">
              <CardTitle>Booking Volume</CardTitle>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-brand-accent" />
                  <span className="text-xs font-bold text-brand-muted">Bookings</span>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-[350px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data}>
                    <defs>
                      <linearGradient id="colorBookings" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis 
                      dataKey="name" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: "#94a3b8", fontSize: 12, fontWeight: 500 }}
                      dy={10}
                    />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: "#94a3b8", fontSize: 12, fontWeight: 500 }}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: "#fff", 
                        borderRadius: "12px", 
                        border: "none", 
                        boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.1)" 
                      }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="bookings" 
                      stroke="#3b82f6" 
                      strokeWidth={3}
                      fillOpacity={1} 
                      fill="url(#colorBookings)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Activity Feed */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Recent Activity</CardTitle>
              <MoreVertical className="h-5 w-5 text-brand-muted cursor-pointer" />
            </CardHeader>
            <CardContent className="space-y-6">
              {recentActivity.map((activity, i) => (
                <div key={i} className="flex gap-4 group">
                  <div className="relative">
                    <div className={cn(
                      "h-10 w-10 rounded-full flex items-center justify-center text-xs font-bold",
                      activity.status === "confirmed" ? "bg-emerald-50 text-emerald-600" :
                      activity.status === "pending" ? "bg-amber-50 text-amber-600" :
                      "bg-red-50 text-red-600"
                    )}>
                      {activity.user.charAt(0)}
                    </div>
                    {i !== recentActivity.length - 1 && (
                      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-px h-6 bg-slate-100" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-bold text-brand-primary">{activity.user}</p>
                      <span className="text-[10px] font-bold text-brand-muted uppercase">{activity.time}</span>
                    </div>
                    <p className="text-xs text-brand-secondary font-medium mt-0.5">{activity.action}: {activity.route}</p>
                  </div>
                </div>
              ))}
              <button className="w-full py-3 text-sm font-bold text-brand-accent hover:bg-slate-50 rounded-premium transition-all">
                View All Activity
              </button>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
