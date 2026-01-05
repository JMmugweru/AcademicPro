"use client";

import { useState } from "react";
import {
  Sparkles,
  Shield,
  Check,
  ArrowRight,
  Clock,
  Award,
  Users,
  FileText,
  MessageSquare,
  GraduationCap,
  Crown,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

type BillingCycle = "monthly" | "yearly";

interface PricingTier {
  id: string;
  name: string;
  description: string;
  monthlyPrice: number;
  yearlyPrice: number;
  recommended?: boolean;
  features: string[];
  color: string;
}

const PRICING_TIERS: PricingTier[] = [
  {
    id: "standard",
    name: "Standard",
    description: "Perfect for getting started with academic support",
    monthlyPrice: 29,
    yearlyPrice: 23,
    color: "bg-linear-to-br from-cyan-500 to-blue-600",
    features: [
      "5 papers per month",
      "Standard turnaround time",
      "Basic research support",
      "Email support",
      "Plagiarism report",
      "1 revision included",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    description: "Most popular choice for dedicated students",
    monthlyPrice: 59,
    yearlyPrice: 47,
    recommended: true,
    color: "bg-linear-to-br from-indigo-500 to-purple-600",
    features: [
      "15 papers per month",
      "Priority turnaround",
      "Advanced research support",
      "24/7 priority support",
      "Advanced plagiarism check",
      "3 revisions included",
      "Direct writer communication",
      "Citation formatting",
    ],
  },
  {
    id: "elite",
    name: "Elite",
    description: "For serious academics seeking excellence",
    monthlyPrice: 99,
    yearlyPrice: 79,
    color: "bg-linear-to-br from-violet-500 to-fuchsia-600",
    features: [
      "Unlimited papers",
      "Express turnaround",
      "Dedicated research team",
      "24/7 VIP support",
      "Premium plagiarism suite",
      "Unlimited revisions",
      "Personal account manager",
      "Advanced citation tools",
      "Collaborative editing",
      "Quarterly strategy calls",
    ],
  },
];

const tierIcons: Record<string, any> = {
  standard: FileText,
  premium: GraduationCap,
  elite: Crown,
};

export default function PricingPage() {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("monthly");
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const savings = Math.round((1 - 47 / 59) * 100);

  return (
    <div className="relative min-h-screen bg-linear-to-b from-slate-50 via-white to-slate-50">
      {/* Hero Section */}
      <section className="pt-24 pb-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-125 h-125 bg-indigo-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-125 h-125 bg-cyan-500/5 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-4xl mx-auto px-6">
          <div className="inline-flex items-center gap-2 bg-slate-900 text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            Simple & Transparent
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-5 leading-tight">
            Pricing That Fits
            <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-600 to-purple-600">
              Your Academic Goals
            </span>
          </h1>

          <p className="text-base text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            Choose the right level of expert support. No hidden fees. No
            compromises on quality.
          </p>

          {/* Billing Toggle */}
          <div className="flex justify-center">
            <div className="inline-flex items-center gap-1 bg-white border border-slate-200 rounded-full p-1 shadow-sm">
              <button
                onClick={() => setBillingCycle("monthly")}
                className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                  billingCycle === "monthly"
                    ? "bg-slate-900 text-white shadow-md"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Monthly
              </button>

              <button
                onClick={() => setBillingCycle("yearly")}
                className={`flex items-center gap-2 px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                  billingCycle === "yearly"
                    ? "bg-slate-900 text-white shadow-md"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Yearly
                <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-bold">
                  Save {savings}%
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PRICING_TIERS.map((tier, index) => {
              const price =
                billingCycle === "monthly"
                  ? tier.monthlyPrice
                  : tier.yearlyPrice;
              const TierIcon = tierIcons[tier.id] ?? FileText;

              return (
                <div
                  key={tier.id}
                  onMouseEnter={() => setHoveredCard(tier.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                  style={{
                    transform:
                      hoveredCard === tier.id
                        ? "translateY(-8px)"
                        : "translateY(0)",
                    transition: "all 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
                    opacity: 1,
                  }}
                  className={`relative flex flex-col p-10 rounded-[2.5rem] transition-all duration-500 border-2 ${
                    tier.recommended
                      ? "border-indigo-500 shadow-[0_20px_50px_-12px_rgba(79,70,229,0.15)] bg-white z-10 ring-4 ring-indigo-50"
                      : "border-slate-100 bg-white hover:border-slate-200"
                  }`}
                >
                  {tier.recommended && (
                    <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-5 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-xl">
                      Highest Value
                    </div>
                  )}

                  {/* Header */}
                  <div className="mb-10">
                    <div
                      className={`w-14 h-14 rounded-2xl ${tier.color} flex items-center justify-center mb-8 shadow-xl shadow-indigo-300`}
                    >
                      <TierIcon className="w-7 h-7 text-white" />
                    </div>

                    <h3 className="text-2xl font-extrabold text-slate-900 mb-2">
                      {tier.name}
                    </h3>
                    <p className="text-slate-500 text-sm leading-relaxed font-medium">
                      {tier.description}
                    </p>
                  </div>

                  {/* Pricing */}
                  <div className="mb-10 flex items-baseline gap-1.5">
                    <span className="text-5xl font-black text-slate-900 tracking-tighter">
                      ${price}
                    </span>
                    <span className="text-slate-400 font-bold text-sm">
                      /{billingCycle === "monthly" ? "mo" : "yr"}
                    </span>
                  </div>

                  {/* Features */}
                  <div className="mb-10 space-y-5 grow">
                    {tier.features.map((feature, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-4 text-sm text-slate-700 group"
                      >
                        <div className="mt-0.5 w-5 h-5 rounded-full bg-emerald-50 flex items-center justify-center shrink-0 group-hover:bg-emerald-100 transition-colors">
                          <Check className="w-3 h-3 text-emerald-600" />
                        </div>
                        <span className="font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <button
                    onClick={() => {}}
                    style={{
                      transform:
                        hoveredCard === tier.id ? "scale(0.98)" : "scale(1)",
                      transition: "transform 0.2s ease",
                    }}
                    className={`w-full py-5 rounded-2xl font-black text-sm uppercase tracking-widest transition-all duration-300 ${
                      tier.recommended
                        ? "bg-indigo-600 text-white hover:bg-indigo-700 shadow-xl shadow-indigo-200"
                        : "bg-slate-900 text-white hover:bg-slate-800"
                    }`}
                  >
                    Select {tier.name}
                  </button>
                </div>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <button className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 inline-flex items-center gap-2 group">
              Compare plans in detail
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-16 bg-white border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-10">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-linear-to-br from-cyan-500 to-blue-600 shadow-xl shadow-cyan-300 mb-4">
                <Shield className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-bold text-lg mb-2 text-slate-900">
                Plagiarism-Free
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Every paper is checked with advanced tools before delivery.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-linear-to-br from-emerald-500 to-teal-600 shadow-xl shadow-emerald-300 mb-4">
                <Clock className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-bold text-lg mb-2 text-slate-900">
                On-Time Delivery
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                We respect your deadlines with guaranteed punctual delivery.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-linear-to-br from-violet-500 to-purple-600 shadow-xl shadow-violet-300 mb-4">
                <Award className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-bold text-lg mb-2 text-slate-900">
                Elite Experts
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Carefully vetted PhD-level academic professionals only.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-linear-to-b from-slate-50 to-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Frequently Asked{" "}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-600 to-purple-600">
                Questions
              </span>
            </h2>
            <p className="text-slate-600">
              Everything you need to know about our pricing
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {[
              {
                q: "Can I change plans later?",
                a: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect on your next billing cycle.",
              },
              {
                q: "What happens if I exceed my paper limit?",
                a: "You can purchase additional papers at a discounted rate, or upgrade to a higher tier for unlimited access.",
              },
              {
                q: "Do you offer refunds?",
                a: "Yes, we offer a satisfaction guarantee. If you're not happy with the quality, we'll revise or refund your order.",
              },
              {
                q: "Are there any hidden fees?",
                a: "No hidden fees. The price you see is the price you pay. All features are included in your plan.",
              },
            ].map((faq, idx) => (
              <AccordionItem
                key={idx}
                value={`item-${idx}`}
                className="bg-white rounded-xl border border-slate-200 px-6 data-[state=open]:border-indigo-200 transition-colors overflow-hidden"
              >
                <AccordionTrigger className="py-5 hover:no-underline">
                  <span className="font-semibold text-slate-900 text-left">
                    {faq.q}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-5">
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {faq.a}
                  </p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-linear-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-linear-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 mb-6">
            <Users className="w-8 h-8 text-indigo-400" />
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Join 25,000+ Successful Students
          </h2>
          <p className="text-slate-300 mb-8 text-base max-w-2xl mx-auto leading-relaxed">
            Transform your academic journey with expert support tailored to your
            needs. Start today with our risk-free guarantee.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="group inline-flex items-center justify-center gap-2 bg-linear-to-r from-indigo-500 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold text-sm shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-300">
              Start Free Trial
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm text-white border border-white/20 px-8 py-4 rounded-xl font-semibold text-sm hover:bg-white/20 transition-all duration-300">
              <MessageSquare className="w-4 h-4" />
              Talk to Sales
            </button>
          </div>

          <div className="mt-8 flex items-center justify-center gap-6 text-slate-400 text-xs">
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-400" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-400" />
              <span>Cancel anytime</span>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile CTA */}
      <div className="fixed bottom-4 inset-x-4 md:hidden z-50">
        <button className="w-full flex items-center justify-center gap-2 bg-linear-to-r from-indigo-600 to-purple-600 text-white py-4 rounded-2xl font-black shadow-2xl uppercase tracking-widest text-sm">
          Select Premium
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
