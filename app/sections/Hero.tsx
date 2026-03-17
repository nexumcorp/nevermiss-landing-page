"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Phone, Play, ArrowRight, Users } from "lucide-react";

export default function Hero() {
  const scrollToCalculator = () => {
    document.getElementById("roi-calculator")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 to-white py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 px-4 py-1.5 text-sm font-medium">
              Built for HVAC, Plumbing & Electrical Companies
            </Badge>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight">
              Stop Losing{" "}
              <span className="text-blue-600">$6,650-$20,000/Month</span> to
              Missed Calls
            </h1>
            
            <p className="text-xl text-slate-600 leading-relaxed max-w-xl">
              The 24/7 AI Phone System That Answers Every Call, Qualifies Leads,
              and Books Appointments—While You Work
            </p>
            
            <p className="text-slate-500">
              Integrates with ServiceTitan, Housecall Pro & Jobber. Live in 14 Days.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg rounded-xl shadow-lg shadow-blue-200"
                onClick={scrollToCalculator}
              >
                See How Much You&apos;re Losing
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              
              <Button
                variant="ghost"
                size="lg"
                className="text-slate-700 hover:text-blue-600 px-6"
              >
                <Play className="mr-2 h-5 w-5 fill-current" />
                Watch 2-Min Demo
              </Button>
            </div>

            <div className="flex items-center gap-3 pt-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 border-2 border-white flex items-center justify-center text-white text-xs font-bold"
                  >
                    <Users className="w-5 h-5" />
                  </div>
                ))}
              </div>
              <p className="text-sm text-slate-600">
                <span className="font-semibold text-slate-900">200+</span> home service companies trust NeverMiss
              </p>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-emerald-500/10 rounded-3xl blur-3xl" />
            <div className="relative bg-white rounded-3xl shadow-2xl border border-slate-100 p-8">
              {/* Mock Dashboard */}
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-500">Calls Answered Today</p>
                    <p className="text-3xl font-bold text-slate-900">47</p>
                  </div>
                  <div className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm font-medium">
                    +12 vs yesterday
                  </div>
                </div>
                
                <div className="h-px bg-slate-100" />
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-50 rounded-xl p-4">
                    <p className="text-sm text-slate-500">Appointments Booked</p>
                    <p className="text-2xl font-bold text-emerald-600">8</p>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-4">
                    <p className="text-sm text-slate-500">Revenue Captured</p>
                    <p className="text-2xl font-bold text-blue-600">$4,200</p>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                      <Phone className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-medium text-slate-900">AI Receptionist Active</p>
                      <p className="text-sm text-slate-500">Answering calls 24/7</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="text-sm font-medium text-slate-700">Recent Bookings</p>
                  {[
                    { name: "John M.", service: "AC Repair", time: "2 min ago" },
                    { name: "Sarah K.", service: "Furnace Check", time: "15 min ago" },
                    { name: "Mike R.", service: "Plumbing", time: "32 min ago" },
                  ].map((booking, i) => (
                    <div key={i} className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-slate-200 rounded-full" />
                        <div>
                          <p className="font-medium text-slate-900">{booking.name}</p>
                          <p className="text-sm text-slate-500">{booking.service}</p>
                        </div>
                      </div>
                      <p className="text-sm text-slate-400">{booking.time}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
