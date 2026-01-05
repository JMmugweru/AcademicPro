"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import {
  Award,
  Users,
  Target,
  Heart,
  Globe,
  TrendingUp,
  Shield,
  Clock,
  Star,
  BookOpen,
  GraduationCap,
  Sparkles,
  ChevronRight,
  Quote,
  Mail,
  Phone,
  Calendar,
  CheckCircle,
  BarChart,
  Zap,
} from "lucide-react";
import Image from "next/image";
import { useRef, useEffect, useState } from "react";

const AboutPage = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const heroScale = useTransform(smoothProgress, [0, 0.2], [1, 1.05]);
  const heroOpacity = useTransform(smoothProgress, [0, 0.3], [1, 0.85]);

  const fadeInUp = {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  };

  const staggerContainer = {
    initial: {},
    whileInView: {
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
    viewport: { once: true },
  };

  const scaleIn = {
    initial: { opacity: 0, scale: 0.9 },
    whileInView: { opacity: 1, scale: 1 },
    transition: { duration: 0.6, ease: "circOut" },
  };

  const slideIn = {
    initial: { opacity: 0, x: -30 },
    whileInView: { opacity: 1, x: 0 },
    transition: { duration: 0.7 },
  };

  const milestones = [
    {
      year: "2010",
      title: "Founded",
      description: "Started with 5 PhD writers",
      icon: "🚀",
      highlight: true,
    },
    {
      year: "2012",
      title: "First 1,000 Papers",
      description: "Quality milestone achieved",
      icon: "📚",
    },
    {
      year: "2015",
      title: "Global Expansion",
      description: "Serving 50+ countries",
      icon: "🌍",
      highlight: true,
    },
    {
      year: "2018",
      title: "10,000 Papers",
      description: "Excellence benchmark",
      icon: "🏆",
    },
    {
      year: "2020",
      title: "A+ Rating",
      description: "BBB Accreditation",
      icon: "⭐",
    },
    {
      year: "2023",
      title: "25,000+ Students",
      description: "Global community formed",
      icon: "👥",
      highlight: true,
    },
    {
      year: "2024",
      title: "AI Integration",
      description: "Advanced research tools",
      icon: "🤖",
    },
  ];

  const values = [
    {
      icon: Shield,
      title: "Academic Integrity",
      description:
        "Uncompromising ethical standards and original work guaranteed.",
      color: "from-cyan-500/10 to-blue-500/10",
      border: "border-cyan-200/50",
      iconColor: "text-cyan-600",
      hoverBg: "group-hover:from-cyan-500/15 group-hover:to-blue-500/15",
    },
    {
      icon: Award,
      title: "Excellence",
      description:
        "PhD-level quality with rigorous multi-stage review process.",
      color: "from-emerald-500/10 to-teal-500/10",
      border: "border-emerald-200/50",
      iconColor: "text-emerald-600",
      hoverBg: "group-hover:from-emerald-500/15 group-hover:to-teal-500/15",
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "Direct writer communication and personalized approach.",
      color: "from-violet-500/10 to-purple-500/10",
      border: "border-violet-200/50",
      iconColor: "text-violet-600",
      hoverBg: "group-hover:from-violet-500/15 group-hover:to-purple-500/15",
    },
    {
      icon: Heart,
      title: "Student Success",
      description: "Genuine commitment to your academic journey and growth.",
      color: "from-rose-500/10 to-pink-500/10",
      border: "border-rose-200/50",
      iconColor: "text-rose-600",
      hoverBg: "group-hover:from-rose-500/15 group-hover:to-pink-500/15",
    },
    {
      icon: Zap,
      title: "Innovation",
      description: "Cutting-edge tools and methodologies for modern academia.",
      color: "from-amber-500/10 to-orange-500/10",
      border: "border-amber-200/50",
      iconColor: "text-amber-600",
      hoverBg: "group-hover:from-amber-500/15 group-hover:to-orange-500/15",
    },
    {
      icon: Globe,
      title: "Global Reach",
      description: "Cultural and academic expertise across 85+ countries.",
      color: "from-indigo-500/10 to-blue-500/10",
      border: "border-indigo-200/50",
      iconColor: "text-indigo-600",
      hoverBg: "group-hover:from-indigo-500/15 group-hover:to-blue-500/15",
    },
  ];

  const team = [
    {
      name: "Dr. Sarah Johnson",
      role: "Founder & CEO",
      expertise: "PhD in Education, Harvard University",
      bio: "15+ years academic experience. Pioneered student-centric writing models.",
      accent: "from-cyan-500 to-blue-600",
      image:
        "https://images.unsplash.com/photo-1691934338510-ace0be1d1b0a?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      name: "Michael Chen",
      role: "Head of Quality",
      expertise: "PhD in Computer Science, MIT",
      bio: "100+ peer-reviewed publications. Leads our rigorous review system.",
      accent: "from-emerald-500 to-teal-600",
      image:
        "https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      name: "Dr. Emily Rodriguez",
      role: "Academic Director",
      expertise: "PhD in Psychology, Stanford",
      bio: "Expert in research methodology and academic writing standards.",
      accent: "from-violet-500 to-purple-600",
      image:
        "https://images.unsplash.com/photo-1758522487431-59d9a990dd5f?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      name: "David Thompson",
      role: "Client Success Director",
      expertise: "MBA, University of Oxford",
      bio: "Ensures exceptional student experiences and goal achievement.",
      accent: "from-rose-500 to-pink-600",
      image:
        "https://images.unsplash.com/photo-1544717297-fa95b6ee9643?q=80&w=869&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
  ];

  const achievements = [
    {
      number: "25,000+",
      label: "Successful Students",
      icon: Users,
      color: "from-cyan-500 to-blue-600",
    },
    {
      number: "98.5%",
      label: "Satisfaction Rate",
      icon: Star,
      color: "from-emerald-500 to-teal-600",
    },
    {
      number: "75,000+",
      label: "Papers Delivered",
      icon: BookOpen,
      color: "from-violet-500 to-purple-600",
    },
    {
      number: "500+",
      label: "Expert Writers",
      icon: GraduationCap,
      color: "from-amber-500 to-orange-600",
    },
    {
      number: "85+",
      label: "Countries Served",
      icon: Globe,
      color: "from-indigo-500 to-blue-700",
    },
    {
      number: "24/7",
      label: "Support Available",
      icon: Clock,
      color: "from-rose-500 to-pink-600",
    },
  ];

  const testimonials = [
    {
      name: "James Wilson",
      role: "Medical Student, Johns Hopkins",
      text: "The statistical analysis in my research paper was publication-ready. Their attention to detail is exceptional.",
      rating: 5,
      program: "MD Program",
      initial: "J",
      accent: "from-cyan-500 to-blue-600",
    },
    {
      name: "Aisha Patel",
      role: "Law Student, Yale",
      text: "Their understanding of Bluebook citation and legal argumentation transformed my dissertation. Truly professional.",
      rating: 5,
      program: "Juris Doctor",
      initial: "A",
      accent: "from-emerald-500 to-teal-600",
    },
    {
      name: "Robert Kim",
      role: "Engineering PhD, Stanford",
      text: "Complex technical specifications handled with precision. The quality consistently exceeds expectations.",
      rating: 5,
      program: "Doctoral Candidate",
      initial: "R",
      accent: "from-violet-500 to-purple-600",
    },
  ];

  const Counter = ({ value, duration = 2000 }) => {
    const [count, setCount] = useState(0);
    const [hasAnimated, setHasAnimated] = useState(false);
    const valueNum = parseInt(value.replace(/[^0-9]/g, ""));

    useEffect(() => {
      if (!hasAnimated) {
        let start = 0;
        const end = valueNum;
        const incrementTime = Math.abs(Math.floor(duration / end));

        const timer = setInterval(() => {
          start += Math.ceil(end / 50);
          if (start >= end) {
            setCount(end);
            clearInterval(timer);
            setHasAnimated(true);
          } else {
            setCount(start);
          }
        }, incrementTime);

        return () => clearInterval(timer);
      }
    }, [valueNum, duration, hasAnimated]);

    return (
      <span>
        {value.includes("+")
          ? `${count.toLocaleString()}+`
          : value.includes("%")
          ? `${count}%`
          : count}
      </span>
    );
  };

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-linear-to-b from-slate-50 via-white to-slate-50/30"
    >
      {/* Enhanced Hero Section */}
      <motion.section
        style={{ scale: heroScale, opacity: heroOpacity }}
        className="relative py-24 md:py-36 overflow-hidden bg-linear-to-br from-slate-900 via-slate-800 to-slate-900"
      >
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-linear(circle_at_30%_20%,rgba(6,182,212,0.08),transparent_50%)]"></div>
          <div className="absolute inset-0 bg-[radial-linear(circle_at_70%_60%,rgba(59,130,246,0.06),transparent_50%)]"></div>
          <div
            className="absolute inset-0 opacity-[0.015]"
            style={{
              backgroundImage: `radial-linear(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)`,
              backgroundSize: "48px 48px",
            }}
          ></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div {...fadeInUp} className="max-w-5xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2.5 bg-white/5 backdrop-blur-xl border border-white/10 px-5 py-2.5 rounded-full text-xs font-semibold text-white/90 mb-8 hover:bg-white/10 hover:border-white/20 transition-all shadow-lg shadow-black/5"
            >
              <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
              <span className="text-white/80 tracking-wide">
                TRUSTED BY 25,000+ STUDENTS GLOBALLY
              </span>
              <div className="h-3.5 w-px bg-white/20"></div>
              <span className="flex items-center gap-1.5">
                <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                <span className="text-amber-300 font-bold">4.9/5</span>
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-[1.1] tracking-tight"
            >
              <span className="block mb-2">Redefining Academic</span>
              <span className="block bg-linear-to-r from-cyan-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
                Excellence Since 2010
              </span>
            </motion.h1>

            <motion.p
              {...fadeInUp}
              transition={{ delay: 0.5 }}
              className="text-base md:text-xl text-slate-300 mb-12 max-w-3xl mx-auto leading-relaxed font-light"
            >
              We bridge ambition with achievement through scholarly excellence,
              innovative research support, and personalized mentorship.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <button className="group relative inline-flex items-center justify-center gap-2.5 bg-linear-to-r from-cyan-500 to-blue-600 text-white px-8 py-4 rounded-xl font-semibold text-sm shadow-2xl shadow-cyan-500/20 hover:shadow-cyan-500/30 hover:scale-[1.02] transition-all duration-300 overflow-hidden">
                <div className="absolute inset-0 bg-linear-to-r from-cyan-400 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <span className="relative">Explore Our Services</span>
                <ChevronRight className="h-4 w-4 relative group-hover:translate-x-1 transition-transform" />
              </button>

              <button className="group relative inline-flex items-center justify-center gap-2.5 bg-white/5 backdrop-blur-xl text-white border border-white/20 px-8 py-4 rounded-xl font-semibold text-sm hover:bg-white/10 hover:border-white/30 transition-all duration-300">
                <span>Schedule Consultation</span>
                <Calendar className="h-4 w-4 group-hover:rotate-12 transition-transform" />
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-16 pt-8 border-t border-white/10"
            >
              <div className="flex flex-wrap justify-center items-center gap-6 text-slate-400 text-xs font-medium">
                <div className="flex items-center gap-2 hover:text-cyan-300 transition-colors">
                  <Shield className="h-3.5 w-3.5" />
                  <span>100% Confidential</span>
                </div>
                <div className="flex items-center gap-2 hover:text-emerald-300 transition-colors">
                  <CheckCircle className="h-3.5 w-3.5" />
                  <span>Plagiarism-Free</span>
                </div>
                <div className="flex items-center gap-2 hover:text-violet-300 transition-colors">
                  <BarChart className="h-3.5 w-3.5" />
                  <span>Data-Driven Results</span>
                </div>
                <div className="flex items-center gap-2 hover:text-amber-300 transition-colors">
                  <Clock className="h-3.5 w-3.5" />
                  <span>On-Time Delivery</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <div className="w-5 h-8 border-2 border-white/20 rounded-full flex justify-center backdrop-blur-sm">
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-2 bg-white/40 rounded-full mt-2"
            ></motion.div>
          </div>
        </motion.div>
      </motion.section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white relative">
        <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-slate-200 to-transparent"></div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <div className="inline-flex items-center gap-2.5 text-xs font-bold text-cyan-600 uppercase tracking-[0.2em] mb-5">
              <div className="h-px w-10 bg-linear-to-r from-transparent to-cyan-300"></div>
              <span>Our Philosophy</span>
              <div className="h-px w-10 bg-linear-to-l from-transparent to-cyan-300"></div>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4 leading-tight">
              Guiding Principles for{" "}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-600 to-blue-600">
                Excellence
              </span>
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <motion.div {...slideIn} className="group relative">
              <div className="absolute -inset-1 bg-linear-to-r from-cyan-500/20 via-blue-500/10 to-transparent rounded-2xl blur-2xl opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
              <div className="relative bg-linear-to-br from-slate-50/80 to-white rounded-2xl p-10 border border-slate-200/60 shadow-lg hover:shadow-xl transition-all duration-500 backdrop-blur-sm">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-linear-to-br from-cyan-500 to-blue-600 shadow-lg shadow-cyan-500/20 mb-8">
                  <Target className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">
                  Our Mission
                </h3>
                <p className="text-base text-slate-600 leading-relaxed mb-6">
                  To empower scholars worldwide with exceptional academic
                  support that transcends traditional boundaries, fostering
                  innovation, integrity, and intellectual growth in every
                  project we undertake.
                </p>
                <div className="flex items-center gap-2 text-xs text-cyan-600 font-semibold group-hover:gap-3 transition-all">
                  <div className="h-px w-6 bg-cyan-300 group-hover:w-10 transition-all"></div>
                  <span>Learn about our methodology</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </div>
              </div>
            </motion.div>

            <motion.div
              {...slideIn}
              transition={{ delay: 0.2 }}
              className="group relative"
            >
              <div className="absolute -inset-1 bg-linear-to-l from-blue-500/20 via-indigo-500/10 to-transparent rounded-2xl blur-2xl opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
              <div className="relative bg-linear-to-br from-slate-50/80 to-white rounded-2xl p-10 border border-slate-200/60 shadow-lg hover:shadow-xl transition-all duration-500 backdrop-blur-sm">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-linear-to-br from-blue-600 to-indigo-700 shadow-lg shadow-blue-500/20 mb-8">
                  <TrendingUp className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">
                  Our Vision
                </h3>
                <p className="text-base text-slate-600 leading-relaxed mb-6">
                  To establish a new paradigm in academic support where
                  technology, expertise, and personalized mentorship converge to
                  unlock unprecedented opportunities for scholarly achievement
                  globally.
                </p>
                <div className="flex items-center gap-2 text-xs text-blue-600 font-semibold group-hover:gap-3 transition-all">
                  <div className="h-px w-6 bg-blue-300 group-hover:w-10 transition-all"></div>
                  <span>View our 2025 roadmap</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-linear-to-b from-slate-50 to-white relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <div className="inline-flex items-center gap-2.5 text-xs font-bold text-slate-600 uppercase tracking-[0.2em] mb-5">
              <div className="h-px w-10 bg-linear-to-r from-transparent to-slate-300"></div>
              <span>Foundation</span>
              <div className="h-px w-10 bg-linear-to-l from-transparent to-slate-300"></div>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4 leading-tight">
              The Pillars of Our{" "}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-600 to-teal-600">
                Commitment
              </span>
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto font-light">
              Six fundamental principles that define our approach and
              differentiate our service
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
          >
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={index}
                  variants={scaleIn}
                  className="group relative"
                >
                  <div className="absolute -inset-0.5 bg-linear-to-br from-slate-200/50 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div
                    className={`relative bg-linear-to-br ${value.color} ${value.hoverBg} rounded-xl p-8 border ${value.border} shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 backdrop-blur-sm`}
                  >
                    <div
                      className={`inline-flex items-center justify-center w-14 h-14 rounded-lg bg-white/80 backdrop-blur-sm mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className={`h-7 w-7 ${value.iconColor}`} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-slate-800 transition-colors">
                      {value.title}
                    </h3>
                    <p className="text-slate-600 leading-relaxed text-sm">
                      {value.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-linear-to-b from-white to-slate-50 relative overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <div className="inline-flex items-center gap-2.5 text-xs font-bold text-violet-600 uppercase tracking-[0.2em] mb-5">
              <div className="h-px w-10 bg-linear-to-r from-transparent to-violet-300"></div>
              <span>Our Journey</span>
              <div className="h-px w-10 bg-linear-to-l from-transparent to-violet-300"></div>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4 leading-tight">
              Milestones of{" "}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-violet-600 to-purple-600">
                Innovation
              </span>
            </h2>
          </motion.div>

          <div className="relative max-w-5xl mx-auto">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-linear-to-b from-slate-200 via-slate-300 to-slate-200 hidden lg:block">
              <motion.div
                className="absolute top-0 left-0 w-full bg-linear-to-b from-cyan-500 via-blue-500 to-purple-500"
                style={{
                  scaleY: smoothProgress,
                  transformOrigin: "top",
                }}
              />
            </div>

            <div className="space-y-16">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`relative flex flex-col lg:flex-row items-center ${
                    index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                  }`}
                >
                  <div className="absolute left-1/2 transform -translate-x-1/2 z-10 hidden lg:block">
                    <div
                      className={`w-5 h-5 rounded-full border-4 border-white shadow-lg ${
                        milestone.highlight
                          ? "bg-linear-to-r from-cyan-500 to-blue-500 ring-4 ring-cyan-500/20"
                          : "bg-slate-300"
                      }`}
                    ></div>
                  </div>

                  <div
                    className={`lg:w-1/2 ${
                      index % 2 === 0 ? "lg:pr-16 lg:text-right" : "lg:pl-16"
                    }`}
                  >
                    <div
                      className={`bg-white rounded-2xl p-8 shadow-md hover:shadow-lg transition-all duration-500 border border-slate-200 group hover:-translate-y-1 ${
                        milestone.highlight
                          ? "ring-1 ring-offset-2 ring-cyan-500/20"
                          : ""
                      }`}
                    >
                      <div
                        className={`flex items-center gap-4 mb-5 ${
                          index % 2 === 0 ? "lg:justify-end" : ""
                        }`}
                      >
                        <span className="text-3xl">{milestone.icon}</span>
                        <div
                          className={`text-4xl font-bold ${
                            milestone.highlight
                              ? "bg-linear-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent"
                              : "text-slate-900"
                          }`}
                        >
                          {milestone.year}
                        </div>
                      </div>
                      <h3 className="text-xl font-semibold text-slate-800 mb-3 group-hover:text-slate-900">
                        {milestone.title}
                      </h3>
                      <p
                        className={`text-slate-600 text-sm ${
                          index % 2 === 0 ? "lg:text-right" : ""
                        }`}
                      >
                        {milestone.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-linear-to-b from-slate-50 to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <div className="inline-flex items-center gap-2.5 text-xs font-bold text-rose-600 uppercase tracking-[0.2em] mb-5">
              <div className="h-px w-10 bg-linear-to-r from-transparent to-rose-300"></div>
              <span>Leadership</span>
              <div className="h-px w-10 bg-linear-to-l from-transparent to-rose-300"></div>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4 leading-tight">
              Meet Our{" "}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-rose-600 to-pink-600">
                Academic Visionaries
              </span>
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto font-light">
              World-class experts dedicated to advancing academic excellence
              through innovative leadership
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto"
          >
            {team.map((member, index) => (
              <motion.div
                key={index}
                variants={scaleIn}
                className="group relative"
              >
                <div className="absolute -inset-1 bg-linear-to-br from-slate-200/50 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-500 group-hover:-translate-y-1 border border-slate-200">
                  <div className="relative h-56 bg-linear-to-br from-slate-100 to-slate-50 flex items-center justify-center overflow-hidden">
                    <div
                      className={`absolute inset-0 bg-linear-to-br ${member.accent} opacity-90`}
                    >
                      <Image
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover"
                        width={500}
                        height={500}
                      />
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 h-20 bg-linear-to-t from-black/20 to-transparent"></div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-slate-900 mb-1.5">
                      {member.name}
                    </h3>
                    <div className="text-rose-600 font-semibold text-xs mb-2.5">
                      {member.role}
                    </div>
                    <div className="text-xs text-slate-600 mb-3">
                      {member.expertise}
                    </div>
                    <p className="text-slate-700 text-xs leading-relaxed">
                      {member.bio}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 bg-linear-to-b from-white to-slate-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <div className="inline-flex items-center gap-2.5 text-xs font-bold text-amber-600 uppercase tracking-[0.2em] mb-5">
              <div className="h-px w-10 bg-linear-to-r from-transparent to-amber-300"></div>
              <span>Impact</span>
              <div className="h-px w-10 bg-linear-to-l from-transparent to-amber-300"></div>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4 leading-tight">
              Excellence{" "}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-600 to-orange-600">
                By Numbers
              </span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white rounded-xl p-8 border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-500 hover:-translate-y-1"
                >
                  <div className="flex flex-col h-full">
                    <div
                      className={`w-14 h-14 rounded-lg bg-linear-to-br ${achievement.color} flex items-center justify-center mb-6 shadow-lg`}
                    >
                      <Icon className="h-7 w-7 text-white" />
                    </div>
                    <div className="text-3xl font-bold text-slate-900 mb-3">
                      <Counter value={achievement.number} />
                    </div>
                    <div className="text-base font-semibold text-slate-700">
                      {achievement.label}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-linear-to-b from-slate-50 to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <div className="inline-flex items-center gap-2.5 text-xs font-bold text-indigo-600 uppercase tracking-[0.2em] mb-5">
              <div className="h-px w-10 bg-linear-to-r from-transparent to-indigo-300"></div>
              <span>Testimonials</span>
              <div className="h-px w-10 bg-linear-to-l from-transparent to-indigo-300"></div>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4 leading-tight">
              Voices of{" "}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-600 to-blue-600">
                Success
              </span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
              >
                <div className="relative bg-linear-to-br from-white to-slate-50/50 rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all duration-500 hover:-translate-y-1 border border-slate-200">
                  <Quote className="h-10 w-10 text-indigo-500/20 mb-6" />
                  <div className="flex gap-0.5 mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                  <p className="text-slate-700 mb-8 italic leading-relaxed text-sm">
                    "{testimonial.text}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-12 h-12 rounded-full bg-linear-to-br ${testimonial.accent} flex items-center justify-center text-white font-bold text-lg shadow-md`}
                    >
                      {testimonial.initial}
                    </div>
                    <div>
                      <div className="font-bold text-slate-900 text-sm">
                        {testimonial.name}
                      </div>
                      <div className="text-slate-600 text-xs">
                        {testimonial.role}
                      </div>
                      <div className="text-indigo-600 text-xs font-medium">
                        {testimonial.program}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-linear-to-b from-slate-900 to-slate-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="relative max-w-5xl mx-auto bg-linear-to-br from-slate-800 to-slate-900 p-10 md:p-14 rounded-2xl overflow-hidden border border-slate-700">
              <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-cyan-500/50 to-transparent"></div>
              <div className="absolute -top-24 -right-24 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>

              <div className="relative z-10">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="w-20 h-20 mx-auto mb-8 rounded-full bg-linear-to-r from-cyan-500/20 to-blue-500/20 flex items-center justify-center"
                >
                  <Heart className="h-10 w-10 text-cyan-400" />
                </motion.div>

                <h3 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
                  Begin Your Journey to{" "}
                  <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-blue-400">
                    Academic Excellence
                  </span>
                </h3>

                <p className="text-base text-slate-300 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
                  Join thousands of successful students who have transformed
                  their academic aspirations into achievements with our expert
                  guidance and support.
                </p>

                <div className="grid md:grid-cols-3 gap-8 mb-12">
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full bg-linear-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center mb-5 group hover:scale-110 transition-transform backdrop-blur-sm border border-cyan-500/30">
                      <Mail className="h-7 w-7 text-cyan-400 group-hover:text-cyan-300 transition-colors" />
                    </div>
                    <div className="text-sm font-semibold text-white mb-1.5">
                      Direct Communication
                    </div>
                    <div className="text-cyan-300 text-xs">
                      support@academicpro.com
                    </div>
                  </div>

                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full bg-linear-to-br from-pink-500/20 to-purple-500/20 flex items-center justify-center mb-5 group hover:scale-110 transition-transform backdrop-blur-sm border border-pink-500/30">
                      <Phone className="h-7 w-7 text-pink-400 group-hover:text-pink-300 transition-colors" />
                    </div>
                    <div className="text-sm font-semibold text-white mb-1.5">
                      Dedicated Support
                    </div>
                    <div className="text-pink-400 text-xs">
                      +1 (888) 888-8888
                    </div>
                  </div>

                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full bg-linear-to-br from-emerald-500/20 to-teal-500/20 flex items-center justify-center mb-5 group hover:scale-110 transition-transform backdrop-blur-sm border border-emerald-500/30">
                      <Clock className="h-7 w-7 text-emerald-400 group-hover:text-emerald-300 transition-colors" />
                    </div>
                    <div className="text-sm font-semibold text-white mb-1.5">
                      Always Available
                    </div>
                    <div className="text-emerald-300 text-xs">
                      24/7 Expert Support
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button className="group relative inline-flex items-center justify-center gap-2.5 bg-linear-to-r from-cyan-500 to-blue-600 text-white px-8 py-4 rounded-xl font-semibold text-sm shadow-2xl shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.02] transition-all duration-300 overflow-hidden">
                    <div className="absolute inset-0 bg-linear-to-r from-cyan-400 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <span className="relative">Schedule Your Consultation</span>
                    <ChevronRight className="h-4 w-4 relative group-hover:translate-x-1 transition-transform" />
                  </button>

                  <button className="group relative inline-flex items-center justify-center gap-2.5 bg-white/5 backdrop-blur-xl text-white border border-white/20 px-8 py-4 rounded-xl font-semibold text-sm hover:bg-white/10 hover:border-white/30 transition-all duration-300">
                    <span className="relative">Start Your Order</span>
                    <Zap className="h-4 w-4 relative group-hover:scale-110 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
