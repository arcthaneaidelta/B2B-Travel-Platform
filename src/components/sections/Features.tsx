"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/Card";
import { 
  Zap, 
  Shield, 
  BarChart3, 
  Users, 
  Bot, 
  Plane 
} from "lucide-react";

const features = [
  {
    title: "AI Route Optimization",
    description: "Our proprietary AI analyzes millions of data points to find the most efficient and cost-effective routes in real-time.",
    icon: Bot,
    color: "bg-blue-500",
  },
  {
    title: "Global Inventory Access",
    description: "Direct connection to 500+ airlines and 1M+ hotels worldwide with exclusive B2B negotiated rates.",
    icon: Plane,
    color: "bg-emerald-500",
  },
  {
    title: "Real-time Analytics",
    description: "Powerful dashboard providing deep insights into your travel spending, savings, and traveler behavior.",
    icon: BarChart3,
    color: "bg-indigo-500",
  },
  {
    title: "Enterprise Security",
    description: "Bank-grade encryption and compliance features to keep your client data and transactions secure.",
    icon: Shield,
    color: "bg-slate-800",
  },
  {
    title: "Automated Workflows",
    description: "Reduce manual work by 80% with automated booking confirmations, invoicing, and reporting.",
    icon: Zap,
    color: "bg-amber-500",
  },
  {
    title: "Collaborative Tools",
    description: "Dedicated workspace for your team and clients to manage bookings and preferences together.",
    icon: Users,
    color: "bg-violet-500",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

export default function Features() {
  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-brand-primary mb-6"
          >
            Engineered for <br />
            <span className="text-brand-accent">Modern Travel Agencies</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-brand-secondary max-w-2xl mx-auto"
          >
            Powerful tools and intelligence designed to help you provide elite service while maximizing your margins.
          </motion.p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="h-full border-none shadow-none hover:shadow-premium-lg bg-brand-bg/50 p-8 group transition-all">
                <div className={`${feature.color} w-12 h-12 rounded-xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform`}>
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-brand-primary mb-4">{feature.title}</h3>
                <p className="text-brand-secondary font-medium leading-relaxed">
                  {feature.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
