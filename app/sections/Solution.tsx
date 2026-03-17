"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Phone, Bot, ClipboardCheck, CalendarCheck, Bell, Play } from "lucide-react";

export default function Solution() {
  const steps = [
    {
      step: 1,
      title: "Call Comes In",
      description: "Customer calls while your crew is on a job. Ring, ring...",
      icon: Phone,
      color: "bg-blue-100 text-blue-600",
    },
    {
      step: 2,
      title: "AI Answers Instantly",
      description: "NeverMiss picks up in under 3 seconds with a warm, professional greeting customized for your business.",
      icon: Bot,
      color: "bg-emerald-100 text-emerald-600",
    },
    {
      step: 3,
      title: "Qualifies the Lead",
      description: "Asks the right questions: service needed, location, urgency, property details—just like your best CSR would.",
      icon: ClipboardCheck,
      color: "bg-amber-100 text-amber-600",
    },
    {
      step: 4,
      title: "Books the Appointment",
      description: "Checks availability and books directly into ServiceTitan, Housecall Pro, or Jobber. Sends confirmation text to customer.",
      icon: CalendarCheck,
      color: "bg-purple-100 text-purple-600",
    },
    {
      step: 5,
      title: "You Get Notified",
      description: "New booking alert pops up on your phone. Customer is happy. You didn't lift a finger.",
      icon: Bell,
      color: "bg-rose-100 text-rose-600",
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 px-4 py-1.5 text-sm font-medium mb-6">
            The Solution
          </Badge>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            Your AI Receptionist Works 24/7—So You Don&apos;t Have To
          </h2>
          
          <p className="text-xl text-slate-600">
            NeverMiss answers every call instantly, qualifies the lead, and books the appointment directly into your system.
          </p>
        </div>

        {/* How It Works Steps */}
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">
            {steps.map((item, i) => (
              <div
                key={i}
                className="flex flex-col md:flex-row gap-6 items-start p-6 bg-slate-50 rounded-2xl hover:shadow-lg transition-shadow"
              >
                <div className={`w-16 h-16 ${item.color} rounded-2xl flex items-center justify-center flex-shrink-0`}>
                  <item.icon className="w-8 h-8" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-sm font-bold text-slate-400">Step {item.step}</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-slate-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Demo CTA */}
          <div className="mt-12 text-center">
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-slate-200 hover:border-blue-500 hover:text-blue-600 px-8 py-6 text-lg rounded-xl"
            >
              <Play className="mr-2 h-5 w-5 fill-current" />
              Hear It In Action
            </Button>
            <p className="text-sm text-slate-500 mt-3">
              Listen to a real NeverMiss call booking an HVAC appointment
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
