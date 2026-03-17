"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Sparkles, ArrowRight, AlertCircle } from "lucide-react";

export default function Pricing() {
  const features = [
    "Custom AI voice agent trained on your business",
    "Unlimited 24/7 call answering",
    "Direct integration with ServiceTitan/Housecall Pro/Jobber",
    "Smart lead qualification",
    "Missed-call text-back automation",
    "Performance dashboard + weekly reports",
    "Dedicated onboarding specialist",
    "24/7 technical support",
  ];

  return (
    <section id="pricing" className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 px-4 py-1.5 text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4 mr-2" />
            Pricing
          </Badge>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            Simple Pricing. Massive ROI.
          </h2>
        </div>

        <div className="max-w-2xl mx-auto">
          <Card className="border-2 border-blue-500 shadow-2xl overflow-hidden">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-center">
              <h3 className="text-2xl font-bold text-white mb-2">NeverMiss Complete</h3>
              <p className="text-blue-100">Everything you need to capture every lead</p>
            </div>
            <CardContent className="p-8">
              <div className="text-center mb-8">
                <div className="flex items-baseline justify-center gap-2 mb-2">
                  <span className="text-5xl font-bold text-slate-900">$2,500</span>
                  <span className="text-xl text-slate-500">setup</span>
                </div>
                <div className="flex items-baseline justify-center gap-2 mb-4">
                  <span className="text-4xl font-bold text-blue-600">$1,500</span>
                  <span className="text-xl text-slate-500">/month</span>
                </div>
                <p className="text-sm text-slate-500">3-month minimum, then month-to-month</p>
              </div>

              <div className="space-y-4 mb-8">
                {features.map((feature, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-5 h-5 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-emerald-600" />
                    </div>
                    <p className="text-slate-700">{feature}</p>
                  </div>
                ))}
              </div>

              <div className="bg-emerald-50 rounded-xl p-4 mb-6">
                <p className="text-emerald-800 font-medium text-center">
                  Pays for itself with just 3-5 additional bookings
                </p>
              </div>

              <Button
                size="lg"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-6 text-lg rounded-xl shadow-lg shadow-blue-200"
              >
                Get Started
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </CardContent>
          </Card>

          {/* ROI Reminder */}
          <div className="mt-12 bg-red-50 border border-red-200 rounded-2xl p-6 flex items-start gap-4">
            <AlertCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />
            <div>
              <h4 className="font-bold text-red-900 mb-1">
                Remember: You&apos;re Already Losing $6,650-$20,000/Month
              </h4>
              <p className="text-red-700">
                NeverMiss costs $1,500/month. If it captures just 4 extra jobs at $500 each, you&apos;re profitable. Everything after that is growth.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
