"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle, Calendar } from "lucide-react";

export default function FAQ() {
  const faqs = [
    {
      question: "Will my customers know they're talking to AI?",
      answer: "Most customers can't tell the difference. NeverMiss uses advanced voice AI that sounds natural and conversational. It's trained specifically on your business, so responses are accurate and on-brand. Many of our clients' customers think they're talking to a real receptionist.",
    },
    {
      question: "How long does setup take?",
      answer: "Standard setup is 10-14 days. This includes training the AI on your business, integrating with your calendar system, and testing. If we don't have you live within 14 days, we waive the $2,500 setup fee.",
    },
    {
      question: "What calendar systems do you integrate with?",
      answer: "NeverMiss integrates directly with ServiceTitan, Housecall Pro, and Jobber. If you use a different system, contact us—we're adding new integrations regularly.",
    },
    {
      question: "What if the AI books something wrong?",
      answer: "NeverMiss is trained to ask clarifying questions and only book appointments when confident. In the rare case of an error, you can easily reschedule or cancel just like any other booking. Our clients report error rates under 2%.",
    },
    {
      question: "Can I customize what the AI says?",
      answer: "Absolutely. We work with you to script the greeting, qualification questions, and responses. The AI learns your specific services, pricing zones, and business policies.",
    },
    {
      question: "What happens after the 3-month minimum?",
      answer: "After 3 months, you're on a simple month-to-month agreement. No annual contracts, no hidden fees. Cancel anytime with 30 days notice.",
    },
    {
      question: "Do I need new phone numbers?",
      answer: "No. NeverMiss works with your existing business phone numbers. We can also set up new numbers if needed (e.g., for tracking specific campaigns).",
    },
    {
      question: "Is there a limit to how many calls it can handle?",
      answer: "NeverMiss can handle unlimited simultaneous calls. Whether you get 5 calls or 500 calls at once, every caller gets answered immediately.",
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <Badge className="bg-slate-200 text-slate-700 hover:bg-slate-200 px-4 py-1.5 text-sm font-medium mb-6">
            <HelpCircle className="w-4 h-4 mr-2" />
            FAQ
          </Badge>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion className="space-y-4">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="bg-white rounded-xl border border-slate-200 px-6 data-[state=open]:shadow-lg transition-shadow"
              >
                <AccordionTrigger className="text-left font-semibold text-slate-900 hover:no-underline py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-slate-600 pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          {/* Still have questions */}
          <div className="mt-12 text-center bg-white rounded-2xl p-8 border border-slate-200">
            <h3 className="text-xl font-semibold text-slate-900 mb-3">
              Still have questions?
            </h3>
            <p className="text-slate-600 mb-6">
              Book a 15-minute call with our team. We&apos;ll answer your questions and show you how NeverMiss works.
            </p>
            <Button
              variant="outline"
              size="lg"
              className="border-2 border-slate-200 hover:border-blue-500 hover:text-blue-600"
            >
              <Calendar className="mr-2 h-5 w-5" />
              Book a 15-Min Call
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
