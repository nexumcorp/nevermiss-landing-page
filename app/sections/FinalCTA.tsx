"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, Shield, Clock } from "lucide-react";

export default function FinalCTA() {
  const scrollToPricing = () => {
    document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="py-20 lg:py-28 bg-slate-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Stop Losing Money to Missed Calls
          </h2>
          
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Every day you wait is another day of lost revenue. Your competitors are answering. Shouldn&apos;t you?
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg rounded-xl shadow-lg shadow-blue-900/50"
              onClick={scrollToPricing}
            >
              Get Started—Secure Your NeverMiss System
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            
            <Button
              variant="outline"
              size="lg"
              className="border-2 border-slate-600 text-white hover:bg-slate-800 px-8 py-6 text-lg rounded-xl"
            >
              <Calendar className="mr-2 h-5 w-5" />
              Or Book a 15-Min Demo Call
            </Button>
          </div>

          {/* Urgency Element */}
          <div className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-400 px-6 py-3 rounded-full mb-8">
            <Clock className="w-5 h-5" />
            <span className="font-medium">
              We onboard just 10 new clients per week to ensure quality setup. Current wait time: 5-7 days.
            </span>
          </div>

          {/* Guarantee Reminder */}
          <div className="flex items-center justify-center gap-2 text-slate-400">
            <Shield className="w-5 h-5 text-emerald-400" />
            <span>60-day performance guarantee. Full refund if we don&apos;t deliver 15+ bookings in 60 days.</span>
          </div>

          {/* Trust Indicators */}
          <div className="mt-16 pt-8 border-t border-slate-800">
            <div className="flex flex-wrap justify-center gap-8 text-slate-500">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.374 0 0 5.374 0 12s5.374 12 12 12 12-5.374 12-12S18.626 0 12 0zm5.894 8.221l-6.029 6.03-3.763-3.762 1.06-1.06 2.703 2.702 4.97-4.97 1.059 1.06z"/>
                </svg>
                <span className="text-sm">ServiceTitan Partner</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.374 0 0 5.374 0 12s5.374 12 12 12 12-5.374 12-12S18.626 0 12 0zm5.894 8.221l-6.029 6.03-3.763-3.762 1.06-1.06 2.703 2.702 4.97-4.97 1.059 1.06z"/>
                </svg>
                <span className="text-sm">Housecall Pro Integrated</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.374 0 0 5.374 0 12s5.374 12 12 12 12-5.374 12-12S18.626 0 12 0zm5.894 8.221l-6.029 6.03-3.763-3.762 1.06-1.06 2.703 2.702 4.97-4.97 1.059 1.06z"/>
                </svg>
                <span className="text-sm">Jobber Certified</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.374 0 0 5.374 0 12s5.374 12 12 12 12-5.374 12-12S18.626 0 12 0zm5.894 8.221l-6.029 6.03-3.763-3.762 1.06-1.06 2.703 2.702 4.97-4.97 1.059 1.06z"/>
                </svg>
                <span className="text-sm">SOC 2 Compliant</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
