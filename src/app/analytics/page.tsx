"use client";

import { motion } from "framer-motion";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from "recharts";
import { 
  TrendingUp, 
  TrendingDown, 
  Download, 
  Calendar,
  Filter,
  ArrowUpRight,
  Zap,
  Globe,
  Briefcase
} from "lucide-react";
import { cn } from "@/lib/utils";

const revenueData = [
  { month: "Jan", revenue: 45000, bookings: 120 },
  { month: "Feb", revenue: 52000, bookings: 145 },
  { month: "Mar", revenue: 48000, bookings: 132 },
  { month: "Apr", revenue: 61000, bookings: 178 },
  { month: "May", revenue: 55000, bookings: 156 },
  { month: "Jun", revenue: 67000, bookings: 194 },
];

const categoryData = [
  { name: "Flights", value: 45, color: "#3b82f6" },
  { name: "Hotels", value: 35, color: "#10b981" },
  { name: "Cars", value: 15, color: "#f59e0b" },
  { name: "Other", value: 5, color: "#6366f1" },
];

export default function AnalyticsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-brand-primary">Advanced Analytics</h1>
            <p className="text-brand-secondary font-medium mt-1">Deep dive into your travel operations and financial performance.</p>
          </div>
          <div className="flex gap-3">
            <button className="px-4 py-2 bg-white border border-slate-200 rounded-premium font-bold text-sm text-brand-primary shadow-premium hover:bg-slate-50 transition-all flex items-center gap-2">
              <Download className="h-4 w-4" />
              Export Report
            </button>
            <button className="px-4 py-2 bg-brand-primary text-white rounded-premium font-bold text-sm shadow-premium hover:bg-brand-primary/90 transition-all flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              Q2 2026
            </button>
          </div>
        </div>

        {/* Insight Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="bg-gradient-to-br from-brand-primary to-brand-secondary text-white border-none">
            <CardContent className="p-8">
              <div className="flex items-center justify-between mb-6">
                <div className="h-12 w-12 bg-white/10 rounded-xl flex items-center justify-center">
                  <Zap className="h-6 w-6 text-brand-accent" />
                </div>
                <div className="flex items-center gap-1 text-emerald-400 font-bold text-sm">
                  <TrendingUp className="h-4 w-4" />
                  +24.8%
                </div>
              </div>
              <h3 className="text-4xl font-bold mb-2">$842,500</h3>
              <p className="text-slate-300 font-medium">Total Managed Volume (YTD)</p>
              <div className="mt-8 pt-8 border-t border-white/10 flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Target</p>
                  <p className="font-bold">$1.2M</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Efficiency</p>
                  <p className="font-bold">94%</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Revenue vs. Bookings</CardTitle>
                <p className="text-xs text-brand-muted font-medium mt-1">Monthly performance comparison</p>
              </div>
              <div className="flex gap-4">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-brand-accent" />
                  <span className="text-xs font-bold text-brand-muted">Revenue</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-emerald-500" />
                  <span className="text-xs font-bold text-brand-muted">Bookings</span>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis 
                      dataKey="month" 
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
                      cursor={{ fill: '#f8fafc' }}
                      contentStyle={{ backgroundColor: "#fff", borderRadius: "12px", border: "none", boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.1)" }}
                    />
                    <Bar dataKey="revenue" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={20} />
                    <Bar dataKey="bookings" fill="#10b981" radius={[4, 4, 0, 0]} barSize={20} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Distribution Pie */}
          <Card>
            <CardHeader>
              <CardTitle>Category Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <p className="text-2xl font-bold text-brand-primary">100%</p>
                  <p className="text-[10px] font-bold text-brand-muted uppercase">Total</p>
                </div>
              </div>
              <div className="space-y-3 mt-4">
                {categoryData.map(cat => (
                  <div key={cat.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full" style={{ backgroundColor: cat.color }} />
                      <span className="text-sm font-semibold text-brand-secondary">{cat.name}</span>
                    </div>
                    <span className="text-sm font-bold text-brand-primary">{cat.value}%</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Regional Performance */}
          <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between pb-8">
              <div>
                <CardTitle>Regional Insights</CardTitle>
                <p className="text-xs text-brand-muted font-medium mt-1">Growth trends by geographic market</p>
              </div>
              <Button variant="outline" size="sm">View Detailed Map</Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {[
                  { region: "North America", growth: "+12.4%", value: "$420k", icon: Globe, color: "text-blue-600", bg: "bg-blue-50" },
                  { region: "Europe & UK", growth: "+8.2%", value: "$280k", icon: Briefcase, color: "text-violet-600", bg: "bg-violet-50" },
                  { region: "Asia Pacific", growth: "+18.9%", value: "$142k", icon: TrendingUp, color: "text-emerald-600", bg: "bg-emerald-50" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-slate-50/50 rounded-premium border border-slate-100 hover:border-brand-accent/30 transition-all cursor-pointer">
                    <div className="flex items-center gap-4">
                      <div className={cn("h-10 w-10 rounded-xl flex items-center justify-center", item.bg, item.color)}>
                        <item.icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-brand-primary">{item.region}</p>
                        <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">{item.growth} Growth</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-brand-primary">{item.value}</p>
                      <ArrowUpRight className="h-4 w-4 text-brand-muted ml-auto" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
