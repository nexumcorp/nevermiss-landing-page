"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Mic, Clock, Plug, Filter, MessageSquare, BarChart3 } from "lucide-react";

export default function Features() {
  const features = [
    {
      title: "Custom AI Voice Agent",
      description: "Trained specifically on your business, services, pricing, and brand voice. Callers think they're talking to your team.",
      icon: Mic,
      benefit: "Maintains your reputation while scaling your availability",
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "24/7 Call Handling",
      description: "Answers every call—nights, weekends, holidays. No more after-hours voicemails piling up.",
      icon: Clock,
      benefit: "Capture emergency calls that competitors miss",
      color: "bg-emerald-100 text-emerald-600",
    },
    {
      title: "Direct Calendar Integration",
      description: "Seamlessly connects to ServiceTitan, Housecall Pro, or Jobber. Appointments flow straight into your existing workflow.",
      icon: Plug,
      benefit: "Zero disruption to how you run your business",
      color: "bg-purple-100 text-purple-600",
    },
    {
      title: "Smart Lead Qualification",
      description: "Asks the right questions to filter out price shoppers and tire kickers. Only qualified leads get booked.",
      icon: Filter,
      benefit: "Your technicians show up to real opportunities",
      color: "bg-amber-100 text-amber-600",
    },
    {
      title: "Missed Call Text-Back",
      description: "If a call somehow slips through, automatic SMS follow-up keeps the lead warm until you can respond.",
      icon: MessageSquare,
      benefit: "Rescue leads that would otherwise be lost",
      color: "bg-rose-100 text-rose-600",
    },
    {
      title: "Performance Dashboard",
      description: "Weekly reports show calls answered, appointments booked, revenue recovered. Clear ROI tracking.",
      icon: BarChart3,
      benefit: "Know exactly what you're getting for your investment",
      color: "bg-cyan-100 text-cyan-600",
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-100 px-4 py-1.5 text-sm font-medium mb-6">
            Features
          </Badge>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            Everything You Need to Capture Every Lead
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, i) => (
            <Card key={i} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6">
                <div className={`w-12 h-12 ${feature.color} rounded-xl flex items-center justify-center mb-4`}>
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-slate-600 mb-4">{feature.description}</p>
                <div className="pt-4 border-t border-slate-100">
                  <p className="text-sm font-medium text-emerald-600">
                    ✓ {feature.benefit}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
