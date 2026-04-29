"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Menu, X, Globe, User } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Solutions", href: "#solutions" },
  { name: "Features", href: "#features" },
  { name: "Enterprise", href: "#enterprise" },
  { name: "Pricing", href: "#pricing" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
        isScrolled ? "py-3" : "py-6"
      )}
    >
      <div
        className={cn(
          "max-w-7xl mx-auto rounded-premium-xl transition-all duration-300 px-6 py-3 flex items-center justify-between",
          isScrolled ? "glass shadow-premium-lg" : "bg-transparent"
        )}
      >
        <Link href="/" className="flex items-center gap-3 group">
          <div className="h-10 w-10 relative overflow-hidden rounded-lg bg-white p-1 shadow-sm transition-transform group-hover:scale-110">
            <Image src="/logo.png" alt="Aura Logo" fill className="object-contain" />
          </div>
          <span className="text-xl font-bold tracking-tight text-brand-primary">Aura</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-semibold text-brand-secondary hover:text-brand-accent transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <Link href="/dashboard" className="text-sm font-semibold text-brand-primary px-4 py-2 hover:text-brand-accent transition-colors">
            Login
          </Link>
          <Button variant="premium" size="lg" className="rounded-full">
            Get Started
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 text-brand-primary"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-24 left-6 right-6 glass rounded-premium-xl p-6 shadow-premium-xl md:hidden flex flex-col gap-6"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg font-bold text-brand-primary"
              >
                {link.name}
              </Link>
            ))}
            <hr className="border-slate-200" />
            <div className="flex flex-col gap-4">
              <Link href="/dashboard" className="text-center font-bold text-brand-primary">
                Login
              </Link>
              <Button variant="premium" size="lg" className="w-full rounded-full">
                Get Started
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
