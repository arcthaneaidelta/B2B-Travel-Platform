"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Play, Star, Globe } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-32 pb-20 overflow-hidden flex items-center">
      {/* Background Blobs */}
      <div className="absolute top-0 right-0 -z-10 w-[600px] h-[600px] bg-brand-accent/5 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/4" />
      <div className="absolute bottom-0 left-0 -z-10 w-[500px] h-[500px] bg-brand-primary/5 blur-[120px] rounded-full -translate-x-1/2 translate-y-1/4" />

      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-accent/10 border border-brand-accent/20 text-brand-accent text-xs font-bold uppercase tracking-wider mb-8">
              <Star className="h-3 w-3 fill-current" />
              <span>Next Generation B2B Travel</span>
            </div>
            
            <h1 className="text-6xl md:text-7xl font-bold tracking-tight text-brand-primary leading-[1.1] mb-8">
              Travel Management <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-blue-600">
                Reimagined for AI.
              </span>
            </h1>
            
            <p className="text-xl text-brand-secondary mb-10 max-w-xl leading-relaxed">
              Empower your agency with the world's first AI-driven B2B travel platform. Optimize routes, manage clients, and scale your business effortlessly.
            </p>

            <div className="flex flex-wrap items-center gap-6">
              <Button size="lg" className="rounded-full h-14 px-8 text-lg group">
                Start for Free
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
              <button className="flex items-center gap-3 text-brand-primary font-bold hover:text-brand-accent transition-colors group">
                <div className="h-12 w-12 rounded-full border-2 border-slate-200 flex items-center justify-center group-hover:border-brand-accent transition-colors">
                  <Play className="h-5 w-5 fill-current ml-1" />
                </div>
                See How it Works
              </button>
            </div>

            <div className="mt-16 flex items-center gap-8">
              <div>
                <p className="text-3xl font-bold text-brand-primary">500+</p>
                <p className="text-sm text-brand-muted font-medium">Agencies Joined</p>
              </div>
              <div className="h-10 w-px bg-slate-200" />
              <div>
                <p className="text-3xl font-bold text-brand-primary">12M+</p>
                <p className="text-sm text-brand-muted font-medium">Bookings Managed</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative z-10 rounded-premium-xl overflow-hidden shadow-premium-xl border border-white/50 bg-white">
              <Image 
                src="/hero-dashboard.png" 
                alt="Aura Dashboard" 
                width={800} 
                height={600} 
                className="w-full h-auto"
              />
            </div>

            {/* Floating Elements */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-10 -right-10 glass p-4 rounded-premium shadow-premium-lg z-20"
            >
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 bg-emerald-500 rounded-full flex items-center justify-center text-white">
                  <Star className="h-4 w-4 fill-current" />
                </div>
                <div>
                  <p className="text-xs font-bold text-brand-primary">Smart Route Found</p>
                  <p className="text-[10px] text-emerald-600 font-bold">-22% Cost Optimized</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-10 -left-10 glass p-4 rounded-premium shadow-premium-lg z-20"
            >
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 bg-brand-accent rounded-full flex items-center justify-center text-white">
                  <Globe className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-brand-primary">Live Booking</p>
                  <p className="text-[10px] text-brand-muted font-medium">New York → London</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
