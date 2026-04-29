"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { 
  Plane, 
  MapPin, 
  Calendar, 
  Search, 
  Filter, 
  ArrowRight,
  ChevronRight,
  Star,
  Zap,
  CheckCircle2
} from "lucide-react";
import { cn } from "@/lib/utils";

const flights = [
  {
    id: 1,
    airline: "Emirates",
    logo: "EK",
    from: "SFO",
    to: "DXB",
    departure: "10:30 AM",
    arrival: "8:45 PM",
    duration: "15h 15m",
    price: 1240,
    class: "Business",
    aiScore: 98,
    tags: ["Best Value", "Direct"]
  },
  {
    id: 2,
    airline: "British Airways",
    logo: "BA",
    from: "SFO",
    to: "LHR",
    departure: "4:20 PM",
    arrival: "11:50 AM",
    duration: "10h 30m",
    price: 980,
    class: "Business",
    aiScore: 92,
    tags: ["Fastest"]
  },
  {
    id: 3,
    airline: "Lufthansa",
    logo: "LH",
    from: "SFO",
    to: "FRA",
    departure: "1:15 PM",
    arrival: "9:30 AM",
    duration: "11h 15m",
    price: 1150,
    class: "Business",
    aiScore: 88,
    tags: ["Flexible"]
  },
];

export default function BookingPage() {
  const [isSearching, setIsSearching] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const handleSearch = () => {
    setIsSearching(true);
    setTimeout(() => {
      setIsSearching(false);
      setShowResults(true);
    }, 1500);
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-brand-primary">Search Flights</h1>
          <p className="text-brand-secondary font-medium mt-1">Book travel for your clients with AI-optimized pricing.</p>
        </div>

        {/* Search Bar */}
        <Card className="p-2 overflow-hidden bg-white shadow-premium-xl border-none">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
            <div className="relative group">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-brand-muted group-focus-within:text-brand-accent transition-colors" />
              <Input 
                className="pl-12 border-none shadow-none focus-visible:ring-0 h-14 font-bold text-base" 
                placeholder="From where?" 
                defaultValue="San Francisco (SFO)"
              />
            </div>
            <div className="relative group border-l border-slate-100">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-brand-muted group-focus-within:text-brand-accent transition-colors" />
              <Input 
                className="pl-12 border-none shadow-none focus-visible:ring-0 h-14 font-bold text-base" 
                placeholder="To where?" 
                defaultValue="London (LHR)"
              />
            </div>
            <div className="relative group border-l border-slate-100">
              <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-brand-muted group-focus-within:text-brand-accent transition-colors" />
              <Input 
                className="pl-12 border-none shadow-none focus-visible:ring-0 h-14 font-bold text-base" 
                placeholder="When?" 
                defaultValue="May 12 - May 19"
              />
            </div>
            <div className="p-1">
              <Button 
                onClick={handleSearch}
                className="w-full h-full rounded-premium-lg text-base" 
                variant="premium"
                disabled={isSearching}
              >
                {isSearching ? (
                  <div className="flex items-center gap-2">
                    <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Optimizing...
                  </div>
                ) : (
                  <>
                    <Search className="mr-2 h-5 w-5" />
                    Find Flights
                  </>
                )}
              </Button>
            </div>
          </div>
        </Card>

        {/* Filters and Results */}
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-brand-primary flex items-center gap-2">
                <Filter className="h-4 w-4" />
                Filters
              </h3>
              <button className="text-xs font-bold text-brand-accent uppercase">Reset</button>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-white rounded-premium border border-slate-200">
                <p className="text-sm font-bold text-brand-primary mb-4">Stops</p>
                <div className="space-y-3">
                  {["Non-stop", "1 Stop", "2+ Stops"].map(label => (
                    <label key={label} className="flex items-center gap-3 cursor-pointer group">
                      <div className="h-5 w-5 border-2 border-slate-200 rounded flex items-center justify-center group-hover:border-brand-accent transition-all">
                        {label === "Non-stop" && <div className="h-2.5 w-2.5 bg-brand-accent rounded-[1px]" />}
                      </div>
                      <span className="text-sm font-medium text-brand-secondary">{label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-white rounded-premium border border-slate-200">
                <p className="text-sm font-bold text-brand-primary mb-4">Airlines</p>
                <div className="space-y-3">
                  {["Emirates", "British Airways", "Lufthansa", "United"].map(label => (
                    <label key={label} className="flex items-center gap-3 cursor-pointer group">
                      <div className="h-5 w-5 border-2 border-slate-200 rounded flex items-center justify-center group-hover:border-brand-accent transition-all">
                        <div className="h-2.5 w-2.5 bg-transparent group-hover:bg-brand-accent/20 rounded-[1px]" />
                      </div>
                      <span className="text-sm font-medium text-brand-secondary">{label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Results Area */}
          <div className="lg:col-span-3 space-y-6">
            <AnimatePresence mode="wait">
              {showResults ? (
                <motion.div
                  key="results"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-4"
                >
                  <div className="flex items-center justify-between text-sm">
                    <p className="font-bold text-brand-muted">Showing 3 best flight options</p>
                    <div className="flex items-center gap-2">
                      <span className="text-brand-muted font-medium">Sort by:</span>
                      <button className="font-bold text-brand-primary">AI Recommendation</button>
                    </div>
                  </div>

                  {flights.map((flight, i) => (
                    <motion.div
                      key={flight.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <Card className="hover:border-brand-accent/50 transition-all cursor-pointer group">
                        <CardContent className="p-6">
                          <div className="flex flex-wrap items-center justify-between gap-6">
                            <div className="flex items-center gap-4">
                              <div className="h-12 w-12 bg-slate-100 rounded-xl flex items-center justify-center font-bold text-brand-primary">
                                {flight.logo}
                              </div>
                              <div>
                                <h4 className="font-bold text-brand-primary">{flight.airline}</h4>
                                <p className="text-xs text-brand-muted font-medium">{flight.class}</p>
                              </div>
                            </div>

                            <div className="flex items-center gap-8 flex-1 justify-center">
                              <div className="text-center">
                                <p className="text-lg font-bold text-brand-primary">{flight.departure}</p>
                                <p className="text-xs text-brand-muted font-bold">{flight.from}</p>
                              </div>
                              <div className="flex flex-col items-center flex-1 max-w-[120px]">
                                <p className="text-[10px] font-bold text-brand-muted mb-1">{flight.duration}</p>
                                <div className="w-full h-px bg-slate-200 relative">
                                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-2 w-2 rounded-full border-2 border-slate-200 bg-white" />
                                  <Plane className="absolute right-0 top-1/2 -translate-y-1/2 h-3 w-3 text-brand-accent" />
                                </div>
                                <p className="text-[10px] font-bold text-emerald-600 mt-1">Direct</p>
                              </div>
                              <div className="text-center">
                                <p className="text-lg font-bold text-brand-primary">{flight.arrival}</p>
                                <p className="text-xs text-brand-muted font-bold">{flight.to}</p>
                              </div>
                            </div>

                            <div className="flex items-center gap-6">
                              <div className="text-right">
                                <div className="flex items-center gap-1 justify-end text-brand-accent mb-1">
                                  <Zap className="h-3 w-3 fill-current" />
                                  <span className="text-xs font-bold">AI Score: {flight.aiScore}%</span>
                                </div>
                                <p className="text-2xl font-bold text-brand-primary">${flight.price}</p>
                              </div>
                              <Button variant="outline" className="group-hover:bg-brand-primary group-hover:text-white transition-all">
                                Select
                              </Button>
                            </div>
                          </div>

                          <div className="mt-6 pt-6 border-t border-slate-100 flex items-center gap-2">
                            {flight.tags.map(tag => (
                              <span key={tag} className="px-2 py-1 bg-slate-50 text-brand-muted text-[10px] font-bold uppercase tracking-wider rounded-md">
                                {tag}
                              </span>
                            ))}
                            <div className="ml-auto flex items-center gap-2 text-emerald-600 text-xs font-bold">
                              <CheckCircle2 className="h-3 w-3" />
                              Best Price Guaranteed
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </motion.div>
              ) : (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <div className="h-20 w-20 bg-slate-100 rounded-full flex items-center justify-center mb-6">
                    <Plane className="h-10 w-10 text-brand-muted" />
                  </div>
                  <h3 className="text-xl font-bold text-brand-primary mb-2">Search to find flights</h3>
                  <p className="text-brand-secondary font-medium max-w-sm">
                    Enter your travel details above and let our AI engine find the best routes and rates for you.
                  </p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
