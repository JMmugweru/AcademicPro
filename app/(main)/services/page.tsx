"use client";

import { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  FileText,
  BookOpen,
  GraduationCap,
  Users,
  Layers,
  Edit3,
  Calendar,
  Search,
  BarChart,
  Target,
  Clock,
  Shield,
  Award,
  Star,
  Sparkles,
  ChevronRight,
  Zap,
  Globe,
  TrendingUp,
  CheckCircle2,
  Calculator,
  Bookmark,
  ArrowRight,
  MessageSquare,
  Phone,
  Mail,
  Clock as ClockIcon,
  ShieldCheck,
  BadgeCheck,
  InfinityIcon,
  BookA,
  Microscope,
  Lightbulb,
  Brain,
  Code,
  Scale,
  FlaskConical,
  Cpu,
  LineChart,
} from "lucide-react";

const ServicesPage = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 1.02]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0.95]);

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  };

  const staggerContainer = {
    initial: {},
    whileInView: {
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.15,
      },
    },
    viewport: { once: true },
  };

  const scaleIn = {
    initial: { opacity: 0, scale: 0.95 },
    whileInView: { opacity: 1, scale: 1 },
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  };

  const categories = [
    { id: "all", name: "All Services", icon: Grid, count: 12 },
    { id: "writing", name: "Writing", icon: FileText, count: 6 },
    { id: "research", name: "Research", icon: Search, count: 4 },
    { id: "editing", name: "Editing", icon: Edit3, count: 2 },
  ];

  const services = [
    {
      id: 1,
      title: "Essay Writing",
      description:
        "Custom essays crafted by subject-matter experts for all academic levels, from high school to postgraduate studies.",
      icon: FileText,
      category: "writing",
      color: "from-cyan-500/90 to-blue-600/90",
      features: [
        "Original Content",
        "Proper Formatting",
        "Timely Delivery",
        "Unlimited Revisions",
      ],
      delivery: "3-14 days",
      level: "All Levels",
      startingAt: "$19.99",
      popular: true,
      featured: true,
    },
    {
      id: 2,
      title: "Research Papers",
      description:
        "Comprehensive research papers with in-depth analysis, proper methodology, and academic rigor.",
      icon: BookOpen,
      category: "writing",
      color: "from-violet-500/90 to-purple-600/90",
      features: [
        "Literature Review",
        "Methodology",
        "Data Analysis",
        "Discussion",
      ],
      delivery: "7-21 days",
      level: "Undergraduate+",
      startingAt: "$29.99",
      popular: true,
    },
    {
      id: 3,
      title: "Dissertation Writing",
      description:
        "Complete dissertation support from proposal to final submission with expert guidance.",
      icon: GraduationCap,
      category: "writing",
      color: "from-amber-500/90 to-orange-600/90",
      features: [
        "Chapter Writing",
        "Research Design",
        "Statistical Analysis",
        "Defense Prep",
      ],
      delivery: "30-90 days",
      level: "Doctoral",
      startingAt: "$44.99",
      featured: true,
    },
    {
      id: 4,
      title: "Case Studies",
      description:
        "Detailed case studies across business, medical, legal, and technical disciplines.",
      icon: Users,
      category: "writing",
      color: "from-emerald-500/90 to-teal-600/90",
      features: [
        "Case Analysis",
        "Solution Proposals",
        "Implementation Plan",
        "Results",
      ],
      delivery: "5-10 days",
      level: "Undergraduate+",
      startingAt: "$24.99",
    },
    {
      id: 5,
      title: "Literature Reviews",
      description:
        "Systematic literature reviews and meta-analysis following academic standards.",
      icon: Layers,
      category: "research",
      color: "from-rose-500/90 to-pink-600/90",
      features: [
        "Comprehensive Search",
        "Critical Analysis",
        "Synthesis",
        "Gap Identification",
      ],
      delivery: "10-20 days",
      level: "Master's+",
      startingAt: "$27.99",
    },
    {
      id: 6,
      title: "Thesis Writing",
      description:
        "Master's and doctoral thesis development with original research and proper structure.",
      icon: Award,
      category: "writing",
      color: "from-indigo-500/90 to-violet-600/90",
      features: [
        "Original Research",
        "Literature Review",
        "Methodology",
        "Findings",
      ],
      delivery: "30-60 days",
      level: "Graduate+",
      startingAt: "$39.99",
      popular: true,
    },
    {
      id: 7,
      title: "Editing & Proofreading",
      description:
        "Professional editing and proofreading to polish your academic work to perfection.",
      icon: Edit3,
      category: "editing",
      color: "from-blue-500/90 to-cyan-600/90",
      features: [
        "Grammar Check",
        "Style Improvement",
        "Clarity",
        "Flow Enhancement",
      ],
      delivery: "1-3 days",
      level: "All Levels",
      startingAt: "$14.99",
    },
    {
      id: 8,
      title: "Citation & Formatting",
      description:
        "Perfect formatting in APA, MLA, Chicago, Harvard, and other academic styles.",
      icon: Calendar,
      category: "editing",
      color: "from-sky-500/90 to-blue-700/90",
      features: [
        "All Styles",
        "Reference Lists",
        "In-text Citations",
        "Bibliography",
      ],
      delivery: "1-2 days",
      level: "All Levels",
      startingAt: "$9.99",
    },
    {
      id: 9,
      title: "Statistical Analysis",
      description:
        "Advanced statistical analysis using SPSS, R, Python, and other statistical software.",
      icon: BarChart,
      category: "research",
      color: "from-green-500/90 to-emerald-600/90",
      features: [
        "Data Cleaning",
        "Statistical Tests",
        "Visualization",
        "Interpretation",
      ],
      delivery: "3-7 days",
      level: "Master's+",
      startingAt: "$34.99",
    },
    {
      id: 10,
      title: "Research Proposals",
      description:
        "Comprehensive research proposals with clear methodology and literature review.",
      icon: Target,
      category: "research",
      color: "from-teal-500/90 to-cyan-600/90",
      features: ["Problem Statement", "Objectives", "Methodology", "Timeline"],
      delivery: "5-10 days",
      level: "Graduate+",
      startingAt: "$22.99",
    },
    {
      id: 11,
      title: "Lab Reports",
      description:
        "Detailed lab reports following scientific method and proper documentation.",
      icon: FlaskConical,
      category: "writing",
      color: "from-amber-500/90 to-yellow-600/90",
      features: [
        "Experimental Design",
        "Data Collection",
        "Analysis",
        "Conclusions",
      ],
      delivery: "3-7 days",
      level: "Undergraduate+",
      startingAt: "$19.99",
    },
    {
      id: 12,
      title: "Business Plans",
      description:
        "Professional business plans for startups, ventures, and academic projects.",
      icon: TrendingUp,
      category: "writing",
      color: "from-blue-500/90 to-indigo-600/90",
      features: [
        "Market Analysis",
        "Financial Projections",
        "Strategy",
        "Implementation",
      ],
      delivery: "7-14 days",
      level: "All Levels",
      startingAt: "$29.99",
    },
  ];

  const filteredServices = services.filter(
    (service) => activeCategory === "all" || service.category === activeCategory
  );

  const specialties = [
    { icon: Code, title: "Computer Science", count: "85 Writers" },
    { icon: Scale, title: "Law & Legal Studies", count: "62 Writers" },
    { icon: Microscope, title: "Medicine & Health", count: "120 Writers" },
    { icon: Brain, title: "Psychology", count: "78 Writers" },
    { icon: LineChart, title: "Business & Economics", count: "105 Writers" },
    { icon: FlaskConical, title: "Engineering", count: "92 Writers" },
    { icon: Lightbulb, title: "Education", count: "57 Writers" },
    { icon: BookA, title: "Humanities", count: "89 Writers" },
  ];

  const processSteps = [
    {
      step: "01",
      title: "Submit Your Requirements",
      description:
        "Fill out our detailed order form with all your specifications, deadlines, and academic level.",
      icon: FileText,
      color: "from-cyan-500/90 to-blue-600/90",
    },
    {
      step: "02",
      title: "Writer Matching",
      description:
        "Our algorithm matches you with the perfect writer based on expertise, rating, and availability.",
      icon: Users,
      color: "from-violet-500/90 to-purple-600/90",
    },
    {
      step: "03",
      title: "Research & Writing",
      description:
        "Your assigned writer conducts thorough research and crafts your paper following academic standards.",
      icon: Search,
      color: "from-amber-500/90 to-orange-600/90",
    },
    {
      step: "04",
      title: "Quality Assurance",
      description:
        "Our editors review the work for quality, originality, and adherence to your requirements.",
      icon: ShieldCheck,
      color: "from-emerald-500/90 to-teal-600/90",
    },
    {
      step: "05",
      title: "Delivery & Support",
      description:
        "Receive your paper on time with unlimited revisions and ongoing support until satisfaction.",
      icon: CheckCircle2,
      color: "from-violet-500/90 to-purple-600/90",
    },
  ];

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-linear-to-b from-slate-50 via-white to-slate-50/30"
    >
      {/* Enhanced Hero Section */}
      <motion.section
        style={{ scale: heroScale, opacity: heroOpacity }}
        className="relative overflow-hidden bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 py-28 md:py-36"
      >
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-linear(circle_at_30%_50%,rgba(6,182,212,0.1),transparent_50%)]"></div>
          <div className="absolute inset-0 bg-[radial-linear(circle_at_70%_50%,rgba(139,92,246,0.08),transparent_50%)]"></div>
          <div className="absolute inset-0 bg-[linear-linear(to_right,#80808012_1px,transparent_1px),linear-linear(to_bottom,#80808012_1px,transparent_1px)] bg-size-[24px_24px]"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div {...fadeInUp} className="text-center max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-xl border border-white/10 px-5 py-2.5 rounded-full text-sm font-medium text-white/90 mb-8 shadow-lg shadow-cyan-500/5"
            >
              <Sparkles className="h-4 w-4 text-cyan-400" />
              <span className="tracking-wide">PREMIUM ACADEMIC SERVICES</span>
            </motion.div>

            <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-8 leading-[1.1] tracking-tight">
              Expert Academic Support
              <span className="block mt-5">
                <span className="bg-linear-to-r from-cyan-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">
                  Tailored to Your Success
                </span>
              </span>
            </h1>

            <p className="text-xl lg:text-2xl text-slate-300 mb-12 max-w-3xl mx-auto leading-relaxed font-light">
              From essays to dissertations, our PhD-qualified writers deliver
              exceptional academic work across all disciplines with guaranteed
              quality and confidentiality.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="flex flex-col sm:flex-row gap-5 justify-center items-center"
            >
              <button className="group relative inline-flex items-center gap-3 bg-linear-to-r from-cyan-500 to-blue-600 text-white px-9 py-4 rounded-xl font-semibold shadow-xl shadow-cyan-500/25 hover:shadow-2xl hover:shadow-cyan-500/30 hover:scale-[1.02] transition-all duration-300">
                <span className="relative z-10">Start Your Order</span>
                <ArrowRight className="h-5 w-5 relative z-10 group-hover:translate-x-1 transition-transform" />
                <div className="absolute inset-0 bg-linear-to-r from-cyan-400 to-blue-500 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity blur-xl"></div>
              </button>
              <button className="group relative inline-flex items-center gap-3 bg-white/5 backdrop-blur-xl text-white border border-white/20 px-9 py-4 rounded-xl font-semibold hover:bg-white/10 hover:border-white/30 transition-all duration-300">
                <MessageSquare className="h-5 w-5" />
                <span>Consult Our Experts</span>
              </button>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Stats Section */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-6xl mx-auto"
          >
            {[
              {
                value: "500+",
                label: "Expert Writers",
                sub: "PhD/Master's Qualified",
              },
              {
                value: "98.5%",
                label: "Success Rate",
                sub: "Client Satisfaction",
              },
              { value: "50K+", label: "Papers Delivered", sub: "Since 2010" },
              {
                value: "4.9/5",
                label: "Average Rating",
                sub: "Student Reviews",
              },
            ].map((stat, i) => (
              <motion.div
                key={i}
                variants={scaleIn}
                className="text-center group"
              >
                <div className="text-5xl lg:text-6xl font-bold bg-linear-to-br from-slate-900 to-slate-700 bg-clip-text text-transparent mb-3 group-hover:scale-105 transition-transform duration-300">
                  {stat.value}
                </div>
                <div className="text-slate-900 font-semibold text-lg mb-1">
                  {stat.label}
                </div>
                <div className="text-sm text-slate-500 font-medium">
                  {stat.sub}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Categories */}
      <section className="py-24 bg-linear-to-b from-white via-slate-50/30 to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-5 tracking-tight">
              Comprehensive{" "}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-600 to-blue-600">
                Academic Solutions
              </span>
            </h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto font-light">
              Browse our wide range of academic services designed to meet your
              specific needs
            </p>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-3 mb-16">
            {categories.map((category) => {
              const Icon = category.icon;
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-medium transition-all duration-300 ${
                    isActive
                      ? "bg-linear-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25 scale-105"
                      : "bg-white text-slate-700 hover:bg-slate-50 border border-slate-200 hover:border-slate-300 hover:shadow-md"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{category.name}</span>
                  <span
                    className={`ml-1 text-xs px-2 py-0.5 rounded-full ${
                      isActive ? "bg-white/20" : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {category.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Services Grid */}
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredServices.map((service) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.id}
                  variants={scaleIn}
                  className="group relative"
                >
                  <div className="relative bg-white rounded-2xl p-7 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
                    {service.featured && (
                      <div className="absolute -top-3 -right-3 z-10">
                        <div className="bg-linear-to-r from-cyan-500 to-blue-600 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-xl shadow-cyan-500/30">
                          Featured
                        </div>
                      </div>
                    )}

                    <div className="flex items-start justify-between mb-7">
                      <div
                        className={`w-14 h-14 rounded-2xl bg-linear-to-br ${service.color} flex items-center justify-center shadow-xl shadow-slate-900/10 group-hover:scale-105 transition-transform duration-300`}
                      >
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex flex-col items-end gap-0.5">
                        <div className="text-2xl font-bold text-slate-900">
                          {service.startingAt}
                        </div>
                        <div className="text-xs text-slate-500 font-medium">
                          per page
                        </div>
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-cyan-600 transition-colors leading-snug">
                      {service.title}
                    </h3>

                    <p className="text-slate-600 mb-6 leading-relaxed text-[15px]">
                      {service.description}
                    </p>

                    <div className="mb-7 flex flex-wrap gap-2">
                      {service.features.map((feature, index) => (
                        <span
                          key={index}
                          className="px-3 py-1.5 bg-slate-50 text-slate-700 text-xs font-medium rounded-lg border border-slate-100"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-6 border-t border-slate-100 flex-wrap gap-2">
                      <div className="flex items-center gap-5">
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <Clock className="h-4 w-4 text-slate-400" />
                          <span className="font-medium">
                            {service.delivery}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <GraduationCap className="h-4 w-4 text-slate-400" />
                          <span className="font-medium">{service.level}</span>
                        </div>
                      </div>

                      <button className="group/btn flex items-center gap-1 text-cyan-600 hover:text-cyan-700 font-semibold text-sm">
                        <span>Learn More</span>
                        <ChevronRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-white border-y border-slate-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-5 tracking-tight">
              Our{" "}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-violet-600 to-purple-600">
                Proven Process
              </span>
            </h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto font-light">
              A streamlined workflow designed to deliver exceptional results
              every time
            </p>
          </motion.div>

          <div className="relative max-w-7xl mx-auto">
            {/* Timeline line */}
            <div className="hidden lg:block absolute left-0 right-0 top-[72px] h-1 bg-linear-to-r from-cyan-500 via-violet-500 to-purple-500 rounded-full opacity-20"></div>

            <div className="grid lg:grid-cols-5 gap-10">
              {processSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={step.step}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.12, duration: 0.5 }}
                    className="relative group"
                  >
                    <div className="flex flex-col items-center text-center">
                      <div
                        className={`w-20 h-20 rounded-2xl bg-linear-to-br ${step.color} flex items-center justify-center mb-6 shadow-2xl shadow-slate-900/10 relative z-10 group-hover:scale-110 transition-transform duration-300`}
                      >
                        <Icon className="h-9 w-9 text-white" />
                      </div>
                      <div className="text-3xl font-bold text-slate-300 mb-3">
                        {step.step}
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 mb-4 leading-snug">
                        {step.title}
                      </h3>
                      <p className="text-slate-600 text-[15px] leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Specialties Section */}
      <section className="py-24 bg-linear-to-b from-slate-50 to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-5 tracking-tight">
              Our{" "}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-600 to-orange-600">
                Academic Specialties
              </span>
            </h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto font-light">
              500+ expert writers specialized across all major academic
              disciplines
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {specialties.map((specialty, index) => {
              const Icon = specialty.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.06, duration: 0.4 }}
                  className="bg-white rounded-2xl p-7 border border-slate-200 hover:shadow-xl hover:border-cyan-200 transition-all duration-300 hover:-translate-y-1 group"
                >
                  <div className="w-14 h-14 rounded-xl bg-linear-to-br from-slate-50 to-slate-100 flex items-center justify-center mb-5 group-hover:from-cyan-50 group-hover:to-blue-50 transition-all duration-300 shadow-sm">
                    <Icon className="h-7 w-7 text-slate-600 group-hover:text-cyan-600 transition-colors" />
                  </div>
                  <h3 className="font-bold text-slate-900 mb-2 text-base">
                    {specialty.title}
                  </h3>
                  <div className="text-sm text-slate-500 font-medium">
                    {specialty.count}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Guarantees Section */}
      <section className="py-24 bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-linear(circle_at_50%_50%,rgba(6,182,212,0.05),transparent_70%)]"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-5 tracking-tight">
              Our{" "}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-blue-400">
                Iron-Clad Guarantees
              </span>
            </h2>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto font-light">
              We stand behind our work with these unwavering promises
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              {
                title: "100% Original Work",
                description:
                  "Every paper is custom-written with comprehensive plagiarism reports",
                icon: ShieldCheck,
                color: "from-emerald-500/90 to-teal-600/90",
              },
              {
                title: "On-Time Delivery",
                description:
                  "99.7% of papers delivered before deadline with progress tracking",
                icon: ClockIcon,
                color: "from-cyan-500/90 to-blue-600/90",
              },
              {
                title: "Unlimited Revisions",
                description:
                  "Free revisions until you're completely satisfied with the work",
                icon: InfinityIcon,
                color: "from-violet-500/90 to-purple-600/90",
              },
              {
                title: "Money-Back Guarantee",
                description:
                  "Full refund if quality standards aren't met, no questions asked",
                icon: BadgeCheck,
                color: "from-amber-500/90 to-orange-600/90",
              },
            ].map((guarantee, index) => {
              const Icon = guarantee.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="bg-white/5 backdrop-blur-xl rounded-2xl p-7 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 group"
                >
                  <div
                    className={`w-14 h-14 rounded-xl bg-linear-to-br ${guarantee.color} flex items-center justify-center mb-6 shadow-xl group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-3">
                    {guarantee.title}
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    {guarantee.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-28 bg-linear-to-b from-white to-slate-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-5xl mx-auto bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl p-12 md:p-16 shadow-2xl relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-[radial-linear(circle_at_50%_50%,rgba(6,182,212,0.08),transparent_70%)]"></div>
            <div className="absolute inset-0 bg-[linear-linear(to_right,#80808008_1px,transparent_1px),linear-linear(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px]"></div>

            <div className="relative z-10 text-center">
              <div className="w-20 h-20 mx-auto mb-8 rounded-2xl bg-linear-to-br from-cyan-500/20 to-blue-600/20 flex items-center justify-center backdrop-blur-xl border border-white/10">
                <Target className="h-10 w-10 text-cyan-400" />
              </div>
              <h3 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
                Ready to Achieve Academic Excellence?
              </h3>
              <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
                Let our expert writers help you succeed. Get started with your
                project today.
              </p>

              <div className="grid md:grid-cols-3 gap-8 mb-12">
                <div className="flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full bg-cyan-500/10 flex items-center justify-center mb-4 border border-cyan-500/20">
                    <Phone className="h-6 w-6 text-cyan-400" />
                  </div>
                  <div className="text-base font-semibold text-white mb-1">
                    Call Us
                  </div>
                  <div className="text-cyan-300 text-sm">+1 (888) 888-8888</div>
                </div>

                <div className="flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full bg-violet-500/10 flex items-center justify-center mb-4 border border-violet-500/20">
                    <Mail className="h-6 w-6 text-violet-400" />
                  </div>
                  <div className="text-base font-semibold text-white mb-1">
                    Email Us
                  </div>
                  <div className="text-violet-300 text-sm">
                    support@academicpro.com
                  </div>
                </div>

                <div className="flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/10 flex items-center justify-center mb-4 border border-emerald-500/20">
                    <Clock className="h-6 w-6 text-emerald-400" />
                  </div>
                  <div className="text-base font-semibold text-white mb-1">
                    Available
                  </div>
                  <div className="text-emerald-300 text-sm">24/7 Support</div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-5 justify-center">
                <button className="group inline-flex items-center gap-3 bg-linear-to-r from-cyan-500 to-blue-600 text-white px-9 py-4 rounded-xl font-semibold shadow-xl shadow-cyan-500/25 hover:shadow-2xl hover:shadow-cyan-500/40 hover:scale-[1.02] transition-all duration-300">
                  <span>Start Your Order</span>
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="inline-flex items-center gap-3 bg-white/5 backdrop-blur-xl text-white border border-white/20 px-9 py-4 rounded-xl font-semibold hover:bg-white/10 hover:border-white/30 transition-all duration-300">
                  <MessageSquare className="h-5 w-5" />
                  <span>Get Free Quote</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

// Grid icon component
const Grid = ({ className }: { className?: string }) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
    />
  </svg>
);

export default ServicesPage;
