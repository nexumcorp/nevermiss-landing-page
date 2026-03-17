"use client";

import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calculator, ArrowRight, TrendingDown, TrendingUp } from "lucide-react";

export default function ROICalculator() {
  const [inboundCalls, setInboundCalls] = useState(400);
  const [missedRate, setMissedRate] = useState(30);
  const [avgTicket, setAvgTicket] = useState(500);
  const [conversionRate, setConversionRate] = useState(35);
  const [marketingSpend, setMarketingSpend] = useState(7500);

  // Calculations
  const missedCalls = Math.round(inboundCalls * (missedRate / 100));
  const lostLeads = Math.round(missedCalls * 0.85);
  const lostJobs = Math.round(lostLeads * (conversionRate / 100));
  const monthlyRevenueLost = lostJobs * avgTicket;
  const annualLoss = monthlyRevenueLost * 12;
  const neverMissCost = 1500;
  const roi = monthlyRevenueLost > 0 ? ((monthlyRevenueLost - neverMissCost) / neverMissCost) * 100 : 0;

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("nevermiss-calculator");
    if (saved) {
      const data = JSON.parse(saved);
      setInboundCalls(data.inboundCalls ?? 400);
      setMissedRate(data.missedRate ?? 30);
      setAvgTicket(data.avgTicket ?? 500);
      setConversionRate(data.conversionRate ?? 35);
      setMarketingSpend(data.marketingSpend ?? 7500);
    }
  }, []);

  // Save to localStorage on change
  useEffect(() => {
    localStorage.setItem(
      "nevermiss-calculator",
      JSON.stringify({ inboundCalls, missedRate, avgTicket, conversionRate, marketingSpend })
    );
  }, [inboundCalls, missedRate, avgTicket, conversionRate, marketingSpend]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(value);
  };

  const scrollToPricing = () => {
    document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="roi-calculator" className="py-20 lg:py-28 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 px-4 py-1.5 text-sm font-medium mb-6">
            <Calculator className="w-4 h-4 mr-2" />
            ROI Calculator
          </Badge>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            Calculate How Much Revenue You&apos;re Losing
          </h2>
          
          <p className="text-xl text-slate-600">
            Enter your numbers. See your exact opportunity cost.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Inputs */}
          <Card className="shadow-xl border-0">
            <CardContent className="p-8 space-y-8">
              <h3 className="text-xl font-semibold text-slate-900 mb-6">Your Numbers</h3>
              
              {/* Monthly Inbound Calls */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-medium text-slate-700">
                    Monthly Inbound Calls
                  </label>
                  <span className="text-lg font-bold text-blue-600">{inboundCalls}</span>
                </div>
                <Slider
                  value={[inboundCalls]}
                  onValueChange={(value) => setInboundCalls(Array.isArray(value) ? value[0] : value)}
                  min={100}
                  max={1000}
                  step={25}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-slate-400">
                  <span>100</span>
                  <span>1000</span>
                </div>
              </div>

              {/* Missed Call Rate */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-medium text-slate-700">
                    Missed Call Percentage
                  </label>
                  <span className="text-lg font-bold text-blue-600">{missedRate}%</span>
                </div>
                <Slider
                  value={[missedRate]}
                  onValueChange={(value) => setMissedRate(Array.isArray(value) ? value[0] : value)}
                  min={10}
                  max={60}
                  step={5}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-slate-400">
                  <span>10%</span>
                  <span>60%</span>
                </div>
              </div>

              {/* Average Ticket */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-medium text-slate-700">
                    Average Job Ticket Value
                  </label>
                  <span className="text-lg font-bold text-blue-600">{formatCurrency(avgTicket)}</span>
                </div>
                <Slider
                  value={[avgTicket]}
                  onValueChange={(value) => setAvgTicket(Array.isArray(value) ? value[0] : value)}
                  min={200}
                  max={1500}
                  step={50}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-slate-400">
                  <span>$200</span>
                  <span>$1,500</span>
                </div>
              </div>

              {/* Conversion Rate */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-medium text-slate-700">
                    Lead-to-Job Conversion Rate
                  </label>
                  <span className="text-lg font-bold text-blue-600">{conversionRate}%</span>
                </div>
                <Slider
                  value={[conversionRate]}
                  onValueChange={(value) => setConversionRate(Array.isArray(value) ? value[0] : value)}
                  min={20}
                  max={60}
                  step={5}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-slate-400">
                  <span>20%</span>
                  <span>60%</span>
                </div>
              </div>

              {/* Marketing Spend */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-medium text-slate-700">
                    Monthly Marketing Spend
                  </label>
                  <span className="text-lg font-bold text-blue-600">{formatCurrency(marketingSpend)}</span>
                </div>
                <Slider
                  value={[marketingSpend]}
                  onValueChange={(value) => setMarketingSpend(Array.isArray(value) ? value[0] : value)}
                  min={1000}
                  max={20000}
                  step={500}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-slate-400">
                  <span>$1,000</span>
                  <span>$20,000</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Results */}
          <div className="space-y-6">
            <Card className="shadow-xl border-0 bg-gradient-to-br from-red-50 to-orange-50">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
                    <TrendingDown className="w-6 h-6 text-red-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900">Without NeverMiss</h3>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center py-3 border-b border-red-100">
                    <span className="text-slate-600">Monthly Missed Calls</span>
                    <span className="text-2xl font-bold text-slate-900">{missedCalls}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-red-100">
                    <span className="text-slate-600">Leads Lost Forever (85%)</span>
                    <span className="text-2xl font-bold text-red-600">{lostLeads}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-red-100">
                    <span className="text-slate-600">Jobs Lost Per Month</span>
                    <span className="text-2xl font-bold text-slate-900">{lostJobs}</span>
                  </div>
                  <div className="flex justify-between items-center py-3">
                    <span className="text-slate-700 font-medium">Monthly Revenue Lost</span>
                    <span className="text-3xl font-bold text-red-600">{formatCurrency(monthlyRevenueLost)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-xl border-0 bg-gradient-to-br from-emerald-50 to-blue-50">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-emerald-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900">With NeverMiss</h3>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center py-3 border-b border-emerald-100">
                    <span className="text-slate-600">NeverMiss Monthly Cost</span>
                    <span className="text-xl font-bold text-slate-900">{formatCurrency(neverMissCost)}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-emerald-100">
                    <span className="text-slate-600">Potential Monthly Recovery</span>
                    <span className="text-xl font-bold text-emerald-600">{formatCurrency(monthlyRevenueLost * 0.7)}</span>
                  </div>
                  <div className="flex justify-between items-center py-3">
                    <span className="text-slate-700 font-medium">Annual Revenue Leakage</span>
                    <span className="text-3xl font-bold text-red-600">{formatCurrency(annualLoss)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="bg-blue-600 rounded-2xl p-6 text-white text-center">
              <p className="text-lg mb-2">Your Potential ROI with NeverMiss</p>
              <p className="text-5xl font-bold mb-4">{roi > 0 ? `${Math.round(roi)}%` : "N/A"}</p>
              <p className="text-blue-100 text-sm">
                Based on industry data: 85% of voicemail callers never call back
              </p>
            </div>

            <Button
              size="lg"
              className="w-full bg-slate-900 hover:bg-slate-800 text-white py-6 text-lg rounded-xl"
              onClick={scrollToPricing}
            >
              Stop the Bleeding—Get Your NeverMiss System
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
