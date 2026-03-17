"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Users, PhoneCall, DollarSign, Award } from "lucide-react";

export default function SocialProof() {
  const testimonials = [
    {
      quote: "We were losing 40-50 calls a day to voicemail during the summer rush. NeverMiss cut that to zero and booked us an extra $18K in the first month alone.",
      author: "Marcus T.",
      title: "Owner, CoolAir HVAC",
      location: "Phoenix, AZ",
      metrics: { label: "Additional Revenue", value: "$18K/month" },
    },
    {
      quote: "I was skeptical about AI answering my phones. But customers literally can't tell the difference. My wife listened to a call and thought it was our office manager.",
      author: "Jennifer K.",
      title: "GM, RapidRoot Plumbing",
      location: "Dallas, TX",
      metrics: { label: "Booking Increase", value: "34%" },
    },
    {
      quote: "Best investment we've made. Pays for itself in 3 days every month. The rest is pure profit.",
      author: "David R.",
      title: "Owner, BrightSpark Electric",
      location: "Atlanta, GA",
      metrics: { label: "ROI", value: "13x" },
    },
  ];

  const stats = [
    { number: "200+", label: "Active Clients", icon: Users },
    { number: "1.2M+", label: "Calls Answered", icon: PhoneCall },
    { number: "$47M", label: "Revenue Recovered", icon: DollarSign },
    { number: "4.9/5", label: "Client Rating", icon: Star },
  ];

  const badges = [
    "ServiceTitan Partner",
    "Housecall Pro Integrated",
    "Jobber Certified",
    "SOC 2 Compliant",
    "256-bit Encryption",
  ];

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100 px-4 py-1.5 text-sm font-medium mb-6">
            <Star className="w-4 h-4 mr-2 fill-current" />
            Social Proof
          </Badge>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            200+ Home Service Companies Trust NeverMiss
          </h2>
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-16">
          {testimonials.map((testimonial, i) => (
            <Card key={i} className="border-0 shadow-lg">
              <CardContent className="p-6 flex flex-col h-full">
                <div className="flex gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-5 h-5 text-amber-400 fill-current" />
                  ))}
                </div>
                <p className="text-slate-700 mb-6 flex-1 italic">&ldquo;{testimonial.quote}&rdquo;</p>
                <div className="pt-4 border-t border-slate-100">
                  <p className="font-semibold text-slate-900">{testimonial.author}</p>
                  <p className="text-sm text-slate-500">{testimonial.title}</p>
                  <p className="text-sm text-slate-400">{testimonial.location}</p>
                  <div className="mt-3 bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-lg text-sm font-medium inline-block">
                    {testimonial.metrics.label}: {testimonial.metrics.value}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats Banner */}
        <div className="bg-slate-900 rounded-3xl p-8 lg:p-12 mb-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <stat.icon className="w-8 h-8 text-blue-400 mx-auto mb-3" />
                <p className="text-3xl lg:text-4xl font-bold text-white mb-1">{stat.number}</p>
                <p className="text-slate-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Trust Badges */}
        <div className="flex flex-wrap justify-center gap-4">
          {badges.map((badge, i) => (
            <div
              key={i}
              className="flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-full text-slate-700"
            >
              <Award className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium">{badge}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
