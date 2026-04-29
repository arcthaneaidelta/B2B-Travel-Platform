import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import Features from "@/components/sections/Features";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

export default function LandingPage() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <Features />
      
      {/* CTA Section */}
      <section className="py-24 bg-brand-primary text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 border border-white rounded-full" />
          <div className="absolute bottom-10 right-10 w-96 h-96 border border-white rounded-full" />
        </div>
        
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            Ready to Transform Your Travel Business?
          </h2>
          <p className="text-xl text-slate-300 mb-12">
            Join hundreds of leading agencies using Aura to power their global operations. 
            Start your 14-day free trial today.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <Button size="lg" className="bg-white text-brand-primary hover:bg-slate-100 rounded-full h-14 px-10 text-lg">
              Get Started Now
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 rounded-full h-14 px-10 text-lg">
              Contact Sales
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 bg-brand-primary rounded-lg" />
            <span className="text-xl font-bold text-brand-primary">Aura</span>
          </div>
          <div className="flex gap-8 text-sm font-semibold text-brand-muted">
            <a href="#" className="hover:text-brand-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-brand-primary transition-colors">Help Center</a>
          </div>
          <p className="text-sm text-brand-muted">
            © 2026 Aura Travel Platform. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
