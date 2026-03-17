"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, Check, Clock, HeadphonesIcon, Zap } from "lucide-react";

export default function Guarantee() {
  const supportingPoints = [
    "No long-term contract required (3-month minimum, then month-to-month)",
    "Setup completed in 14 days or less—or we waive the setup fee",
    "Dedicated onboarding specialist ensures smooth integration",
    "24/7 technical support for any issues",
  ];

  return (
    <section className="py-20 lg:py-28 bg-gradient-to-br from-emerald-50 to-blue-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 px-4 py-1.5 text-sm font-medium mb-6">
            <Shield className="w-4 h-4 mr-2" />
            Risk-Free Guarantee
          </Badge>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            Our 60-Day &ldquo;15 Bookings or Your Money Back&rdquo; Guarantee
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="border-0 shadow-2xl overflow-hidden">
            <CardContent className="p-0">
              <div className="grid md:grid-cols-2">
                {/* Left - Guarantee Badge */}
                <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-8 lg:p-12 text-white flex flex-col items-center justify-center text-center">
                  <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mb-6">
                    <Shield className="w-12 h-12" />
                  </div>
                  <p className="text-sm font-bold uppercase tracking-wider mb-2 text-blue-200">
                    Risk-Free Guarantee
                  </p>
                  <h3 className="text-4xl font-bold mb-4">60-Day</h3>
                  <p className="text-xl text-blue-100">Performance Guarantee</p>
                </div>

                {/* Right - Content */}
                <div className="p-8 lg:p-12">
                  <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 mb-8">
                    <p className="text-slate-800 leading-relaxed">
                      If your NeverMiss system doesn&apos;t book at least <span className="font-bold text-amber-700">15 additional appointments</span> in the first 30 days, we will optimize and run it for a second month at no charge. If it still doesn&apos;t hit 15 bookings by day 60, we&apos;ll refund your first month&apos;s service fee in full.
                    </p>
                  </div>

                  <p className="text-xl font-semibold text-slate-900 text-center mb-8">
                    You have nothing to lose except more missed calls.
                  </p>

                  <div className="space-y-4">
                    {supportingPoints.map((point, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Check className="w-4 h-4 text-emerald-600" />
                        </div>
                        <p className="text-slate-700">{point}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Supporting Icons */}
          <div className="grid grid-cols-3 gap-6 mt-12">
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Clock className="w-6 h-6 text-blue-600" />
              </div>
              <p className="font-medium text-slate-900">14-Day Setup</p>
              <p className="text-sm text-slate-500">Or setup fee waived</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                <HeadphonesIcon className="w-6 h-6 text-emerald-600" />
              </div>
              <p className="font-medium text-slate-900">24/7 Support</p>
              <p className="text-sm text-slate-500">Always here to help</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Zap className="w-6 h-6 text-amber-600" />
              </div>
              <p className="font-medium text-slate-900">Month-to-Month</p>
              <p className="text-sm text-slate-500">No long contracts</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
