"use client";

import { useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { 
  User, 
  Lock, 
  Bell, 
  Shield, 
  CreditCard, 
  Globe,
  Camera,
  Check
} from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
  { id: "profile", name: "Profile", icon: User },
  { id: "security", name: "Security", icon: Lock },
  { id: "notifications", name: "Notifications", icon: Bell },
  { id: "billing", name: "Billing", icon: CreditCard },
  { id: "api", name: "API Keys", icon: Shield },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-brand-primary">Settings</h1>
          <p className="text-brand-secondary font-medium mt-1">Manage your account preferences and system configuration.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Settings Sidebar */}
          <div className="w-full lg:w-64 flex-shrink-0">
            <Card className="p-2 space-y-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "flex items-center gap-3 w-full px-4 py-3 rounded-premium text-sm font-bold transition-all",
                    activeTab === tab.id 
                      ? "bg-brand-primary text-white shadow-premium" 
                      : "text-brand-secondary hover:bg-slate-100 hover:text-brand-primary"
                  )}
                >
                  <tab.icon className="h-4 w-4" />
                  {tab.name}
                </button>
              ))}
            </Card>
          </div>

          {/* Settings Content */}
          <div className="flex-1 space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Public Profile</CardTitle>
                <CardDescription>This information will be visible to your team and clients.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                {/* Avatar */}
                <div className="flex items-center gap-6">
                  <div className="relative">
                    <div className="h-24 w-24 rounded-full bg-gradient-to-br from-brand-accent to-blue-600 flex items-center justify-center text-white text-3xl font-bold shadow-premium-lg">
                      AR
                    </div>
                    <button className="absolute bottom-0 right-0 p-2 bg-white rounded-full border border-slate-200 shadow-premium hover:bg-slate-50 transition-all text-brand-primary">
                      <Camera className="h-4 w-4" />
                    </button>
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-primary">Profile Photo</h4>
                    <p className="text-xs text-brand-muted font-medium mt-1">PNG, JPG or GIF. Max size 5MB.</p>
                    <div className="flex gap-2 mt-3">
                      <Button variant="outline" size="sm">Upload New</Button>
                      <Button variant="ghost" size="sm" className="text-red-500 hover:bg-red-50">Remove</Button>
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-brand-muted uppercase tracking-wider">Full Name</label>
                    <Input defaultValue="Alex Reynolds" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-brand-muted uppercase tracking-wider">Title / Role</label>
                    <Input defaultValue="Enterprise Administrator" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-brand-muted uppercase tracking-wider">Email Address</label>
                    <Input defaultValue="alex@auratravel.com" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-brand-muted uppercase tracking-wider">Agency Name</label>
                    <Input defaultValue="Aura Travel Group" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-brand-muted uppercase tracking-wider">Bio</label>
                  <textarea 
                    className="w-full min-h-[100px] rounded-premium border border-slate-200 bg-white px-4 py-3 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent/20 focus-border-brand-accent transition-all"
                    placeholder="Tell us about yourself..."
                    defaultValue="Senior Travel Consultant specializing in enterprise B2B logistics and AI-driven optimization."
                  />
                </div>

                <div className="flex justify-end pt-4">
                  <Button variant="premium" size="lg" className="px-10">
                    Save Changes
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Localization</CardTitle>
                <CardDescription>Manage your regional and display preferences.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-brand-muted uppercase tracking-wider">Language</label>
                    <select className="w-full h-11 rounded-premium border border-slate-200 bg-white px-4 text-sm font-bold text-brand-primary outline-none">
                      <option>English (US)</option>
                      <option>English (UK)</option>
                      <option>Spanish</option>
                      <option>French</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-brand-muted uppercase tracking-wider">Currency</label>
                    <select className="w-full h-11 rounded-premium border border-slate-200 bg-white px-4 text-sm font-bold text-brand-primary outline-none">
                      <option>USD ($)</option>
                      <option>EUR (€)</option>
                      <option>GBP (£)</option>
                      <option>JPY (¥)</option>
                    </select>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
