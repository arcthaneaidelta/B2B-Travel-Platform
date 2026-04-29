"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { 
  Send, 
  Bot, 
  User, 
  Sparkles, 
  PlusCircle, 
  History,
  Lightbulb,
  Zap
} from "lucide-react";
import { cn } from "@/lib/utils";

type Message = {
  role: "assistant" | "user";
  content: string;
  timestamp: Date;
  suggestions?: string[];
};

export default function AIAssistantPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hello! I'm Aura AI, your travel optimization assistant. How can I help you streamline your bookings today?",
      timestamp: new Date("2026-04-29T10:00:00"),
      suggestions: ["Find cheapest SFO-LHR flights", "Analyze last month's spend", "Optimize group trip to Tokyo"]
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = (text: string = inputValue) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      role: "user",
      content: text,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const assistantMessage: Message = {
        role: "assistant",
        content: `I've analyzed your request for "${text}". Based on current market trends and your agency's historical data, I recommend focusing on the Q3 expansion phase. I've also found 3 routes that could save you roughly 12% if booked within the next 4 hours.`,
        timestamp: new Date(),
        suggestions: ["Show these routes", "Create a report", "Dismiss"]
      };
      setMessages((prev) => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <DashboardLayout>
      <div className="h-full flex flex-col gap-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-brand-primary flex items-center gap-3">
              <Sparkles className="text-brand-accent h-8 w-8" />
              AI Assistant
            </h1>
            <p className="text-brand-secondary font-medium mt-1">Intelligent insights and automated travel management.</p>
          </div>
          <Button variant="outline" className="gap-2">
            <History className="h-4 w-4" />
            History
          </Button>
        </div>

        <div className="flex-1 grid lg:grid-cols-4 gap-8 min-h-0">
          {/* Chat Area */}
          <Card className="lg:col-span-3 flex flex-col overflow-hidden bg-white border-none shadow-premium-lg">
            <div 
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth"
            >
              {messages.map((message, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={cn(
                    "flex gap-4 max-w-[80%]",
                    message.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
                  )}
                >
                  <div className={cn(
                    "h-10 w-10 min-w-[40px] rounded-full flex items-center justify-center shadow-premium",
                    message.role === "assistant" ? "bg-brand-primary text-white" : "bg-brand-accent text-white"
                  )}>
                    {message.role === "assistant" ? <Bot className="h-5 w-5" /> : <User className="h-5 w-5" />}
                  </div>
                  <div className="space-y-3">
                    <div className={cn(
                      "p-4 rounded-premium-lg text-sm font-medium leading-relaxed shadow-sm",
                      message.role === "assistant" ? "bg-slate-50 text-brand-primary rounded-tl-none" : "bg-brand-accent text-white rounded-tr-none"
                    )}>
                      {message.content}
                    </div>
                    {message.suggestions && (
                      <div className="flex flex-wrap gap-2">
                        {message.suggestions.map((suggestion) => (
                          <button
                            key={suggestion}
                            onClick={() => handleSend(suggestion)}
                            className="px-3 py-1.5 bg-white border border-slate-200 rounded-full text-xs font-bold text-brand-secondary hover:border-brand-accent hover:text-brand-accent transition-all"
                          >
                            {suggestion}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
              
              {isTyping && (
                <div className="flex gap-4 mr-auto max-w-[80%]">
                  <div className="h-10 w-10 rounded-full bg-brand-primary flex items-center justify-center text-white">
                    <Bot className="h-5 w-5" />
                  </div>
                  <div className="bg-slate-50 p-4 rounded-premium-lg rounded-tl-none flex items-center gap-1.5">
                    <div className="h-1.5 w-1.5 bg-brand-muted rounded-full animate-bounce" />
                    <div className="h-1.5 w-1.5 bg-brand-muted rounded-full animate-bounce [animation-delay:0.2s]" />
                    <div className="h-1.5 w-1.5 bg-brand-muted rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
            </div>

            <div className="p-6 border-t border-slate-100 bg-slate-50/50">
              <div className="relative flex items-center gap-4">
                <button className="text-brand-muted hover:text-brand-primary transition-colors">
                  <PlusCircle className="h-6 w-6" />
                </button>
                <div className="relative flex-1">
                  <Input
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSend()}
                    placeholder="Ask anything about your travel operations..."
                    className="pr-12 h-14 rounded-full border-slate-200 bg-white"
                  />
                  <Button
                    onClick={() => handleSend()}
                    size="icon"
                    variant="premium"
                    className="absolute right-1.5 top-1.5 h-11 w-11 rounded-full"
                  >
                    <Send className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          {/* Sidebar Insights */}
          <div className="space-y-6">
            <h3 className="font-bold text-brand-primary flex items-center gap-2 px-2">
              <Lightbulb className="h-4 w-4 text-amber-500" />
              Smart Insights
            </h3>
            
            <div className="space-y-4">
              {[
                { title: "Cost Alert", desc: "SFO-LHR flights are rising in price. Book now to save $120/seat.", icon: Zap, color: "text-amber-600", bg: "bg-amber-50" },
                { title: "New Route Suggestion", desc: "Lufthansa has opened a new route to Munich that fits your client's needs.", icon: Sparkles, color: "text-brand-accent", bg: "bg-blue-50" },
              ].map((insight, i) => (
                <Card key={i} className="hover:scale-[1.02] transition-transform cursor-pointer">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className={cn("p-2 rounded-lg", insight.bg, insight.color)}>
                        <insight.icon className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-brand-primary">{insight.title}</p>
                        <p className="text-xs text-brand-secondary font-medium mt-1 leading-relaxed">{insight.desc}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="bg-brand-primary text-white p-6 rounded-premium-xl border-none">
              <h4 className="font-bold mb-2">Upgrade to Pro</h4>
              <p className="text-xs text-slate-300 mb-4 leading-relaxed">
                Get access to real-time market prediction and automated negotiation tools.
              </p>
              <Button className="w-full bg-white text-brand-primary hover:bg-slate-100 font-bold">
                View Plans
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
