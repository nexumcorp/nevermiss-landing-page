"use client";

import { Badge } from "@/components/ui/badge";

export default function Problem() {
  const stats = [
    { number: "85%", label: "of callers who reach voicemail never call back" },
    { number: "64-170", label: "leads lost per month (typical $1M company)" },
    { number: "$20K", label: "maximum monthly revenue leakage" },
  ];

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <Badge className="bg-red-100 text-red-700 hover:bg-red-100 px-4 py-1.5 text-sm font-medium mb-6">
            The Problem
          </Badge>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            You&apos;re Paying to Send Customers to Your Competitors
          </h2>
          
          <p className="text-xl text-slate-600 leading-relaxed">
            Every month, you spend thousands on ads to make the phone ring. But when your crew is out on jobs, half those calls go straight to voicemail. By the time you call back? They&apos;ve already hired someone else.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {stats.map((stat, i) => (
            <div key={i} className="text-center p-8 bg-slate-50 rounded-2xl">
              <p className="text-4xl sm:text-5xl font-bold text-red-500 mb-3">
                {stat.number}
              </p>
              <p className="text-slate-600">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Flow Diagram */}
        <div className="bg-slate-900 rounded-3xl p-8 lg:p-12">
          <div className="flex flex-col lg:flex-row items-center justify-center gap-4 lg:gap-8">
            {[
              { label: "Ad Spend", color: "bg-blue-500" },
              { label: "Phone Rings", color: "bg-blue-400" },
              { label: "Voicemail", color: "bg-amber-500" },
              { label: "Lost Customer", color: "bg-red-500" },
              { label: "Competitor Wins", color: "bg-emerald-500" },
            ].map((step, i, arr) => (
              <div key={i} className="flex items-center gap-4 lg:gap-8">
                <div className={`${step.color} px-6 py-4 rounded-xl text-white font-semibold text-center min-w-[140px]`}>
                  {step.label}
                </div>
                {i < arr.length - 1 && (
                  <div className="hidden lg:block text-slate-500">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
                {i < arr.length - 1 && (
                  <div className="lg:hidden text-slate-500 rotate-90">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
          
          <p className="text-center text-slate-400 mt-8 text-lg">
            The worst part? <span className="text-white font-semibold">You paid for those leads.</span> You just gave them away.
          </p>
        </div>
      </div>
    </section>
  );
}
