"use client";

import Link from "next/link";
import {
  Mail,
  Phone,
  Globe,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Youtube,
  ShieldCheck,
  Lock,
  CreditCard,
  Award,
  Clock,
  MessageSquare,
  GraduationCap,
} from "lucide-react";
import { useState } from "react";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 3000);
  };

  const linkClass =
    "text-slate-400 hover:text-white transition-colors duration-300";

  return (
    <footer className="relative bg-[#0b0d12] text-white overflow-hidden">
      {/* Ambient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 left-1/2 h-125 w-125 -translate-x-1/2 rounded-full bg-indigo-600/10 blur-[120px]" />
      </div>

      {/* Newsletter */}
      <div className="relative border-b border-white/10">
        <div className="container mx-auto px-6 py-16">
          <div className="max-w-5xl mx-auto rounded-3xl bg-white/5 backdrop-blur border border-white/10 p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="flex items-center gap-2 text-indigo-400 mb-3">
                  <Mail className="w-5 h-5" />
                  <span className="text-sm font-semibold uppercase tracking-widest">
                    Newsletter
                  </span>
                </div>
                <h3 className="text-3xl font-extrabold mb-3">
                  Academic tips & exclusive offers
                </h3>
                <p className="text-slate-400">
                  Weekly writing insights, study strategies, and student-only
                  discounts.
                </p>
              </div>

              <form onSubmit={handleSubscribe} className="space-y-3">
                <div className="flex gap-3 flex-wrap">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="flex-1 rounded-xl bg-black/40 border border-white/10 px-5 py-4 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <button
                    type="submit"
                    className="rounded-xl px-7 py-4 font-semibold bg-indigo-600 hover:bg-indigo-500 transition shadow-lg"
                  >
                    {subscribed ? "Subscribed" : "Subscribe"}
                  </button>
                </div>
                <p className="text-xs text-slate-500">
                  Unsubscribe anytime. Privacy respected.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="container mx-auto px-6 py-20">
        <div className="grid gap-14 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-indigo-600 flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold">
                  Academic<span className="text-indigo-400">Pro</span>
                </h2>
                <p className="text-xs text-slate-400">
                  Premium academic assistance
                </p>
              </div>
            </div>

            <p className="text-slate-400 leading-relaxed">
              Trusted by 25,000+ students worldwide for expert academic writing,
              editing, and research support.
            </p>

            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-indigo-400" />
                <span>+1 (888) 888-8888</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-indigo-400" />
                <span>support@academicpro.com</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-indigo-400" />
                <span>24/7 Live Support</span>
              </div>
            </div>
          </div>

          {/* Columns */}
          <FooterColumn title="Services">
            {[
              "Essay Writing",
              "Research Papers",
              "Dissertations",
              "Editing & Proofreading",
              "Formatting",
            ].map((item) => (
              <li key={item}>
                <Link href="#" className={linkClass}>
                  {item}
                </Link>
              </li>
            ))}
          </FooterColumn>

          <FooterColumn title="Company">
            {[
              "About Us",
              "Our Writers",
              "How It Works",
              "Blog",
              "Careers",
              "Contact",
            ].map((item) => (
              <li key={item}>
                <Link href="#" className={linkClass}>
                  {item}
                </Link>
              </li>
            ))}
          </FooterColumn>

          <FooterColumn title="Trust & Security">
            {[
              { icon: ShieldCheck, label: "ISO 27001 Certified" },
              { icon: Lock, label: "GDPR Compliant" },
              { icon: CreditCard, label: "Secure Payments" },
              { icon: Award, label: "A+ Rated Service" },
            ].map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3 text-slate-400">
                <Icon className="w-4 h-4 text-indigo-400" />
                {label}
              </li>
            ))}
          </FooterColumn>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-slate-500">
          <span>
            © {new Date().getFullYear()} AcademicPro. All rights reserved.
          </span>

          <div className="flex gap-4">
            {[Facebook, Twitter, Linkedin, Instagram, Youtube].map(
              (Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-white/5 hover:bg-indigo-600 flex items-center justify-center transition"
                >
                  <Icon className="w-4 h-4" />
                </a>
              )
            )}
          </div>

          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4" />
            <span>85+ countries served</span>
          </div>
        </div>
      </div>

      {/* Floating chat */}
      <button
        aria-label="Live chat"
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-indigo-600 hover:bg-indigo-500 flex items-center justify-center shadow-2xl transition hover:scale-105"
      >
        <MessageSquare className="w-6 h-6 text-white" />
        <span className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full animate-pulse" />
      </button>
    </footer>
  );
};

export default Footer;

/* Helper */
const FooterColumn = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <div>
    <h4 className="text-lg font-semibold mb-5">{title}</h4>
    <ul className="space-y-3">{children}</ul>
  </div>
);
