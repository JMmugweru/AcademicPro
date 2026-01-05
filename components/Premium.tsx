"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import {
  BookOpen,
  Award,
  Users,
  Target,
  GraduationCap,
  BarChart,
  ChevronRight,
  Clock,
  Sparkles,
  Star,
  CheckCircle,
  Quote,
  Heart,
} from "lucide-react";
import Link from "next/link";

const PremiumFeatures = () => {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [activeTestimonial, setActiveTestimonial] = useState<number>(0);

  const fadeInUp = {
    initial: { opacity: 0, y: 50 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8, ease: "easeOut" },
  };

  const staggerContainer = {
    initial: {},
    whileInView: { transition: { staggerChildren: 0.15 } },
    viewport: { once: true },
  };

  const scaleIn = {
    initial: { opacity: 0, scale: 0.95 },
    whileInView: { opacity: 1, scale: 1 },
    transition: { duration: 0.5, ease: "easeOut" },
  };

  const cardHover = {
    hover: { y: -10, transition: { duration: 0.4, ease: "easeOut" } },
  };

  const courses = [
    {
      category: "Business & Management",
      subjects: [
        "Business Administration",
        "Marketing",
        "Finance",
        "Economics",
        "Accounting",
      ],
      icon: BarChart,
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-linear-to-br from-blue-50 via-blue-100 to-cyan-50",
      count: "2,500+ Papers",
      expertLevel: "PhD Specialists",
    },
    {
      category: "STEM",
      subjects: [
        "Computer Science",
        "Engineering",
        "Mathematics",
        "Physics",
        "Chemistry",
      ],
      icon: Target,
      color: "from-purple-500 to-pink-500",
      bgColor: "bg-linear-to-br from-purple-50 via-purple-100 to-pink-50",
      count: "3,200+ Projects",
      expertLevel: "Industry Experts",
    },
    {
      category: "Humanities",
      subjects: [
        "English Literature",
        "Philosophy",
        "Languages",
        "Arts",
        "Communication",
      ],
      icon: BookOpen,
      color: "from-orange-500 to-red-500",
      bgColor: "bg-linear-to-br from-orange-50 via-orange-100 to-red-50",
      count: "2,100+ Essays",
      expertLevel: "Published Authors",
    },
    {
      category: "Health Sciences",
      subjects: [
        "Nursing",
        "Medicine",
        "Public Health",
        "Nutrition",
        "Pharmacy",
      ],
      icon: Award,
      color: "from-teal-500 to-cyan-500",
      bgColor: "bg-linear-to-br from-teal-50 via-teal-100 to-cyan-50",
      count: "1,500+ Reports",
      expertLevel: "Medical Professionals",
    },
    {
      category: "Law & Legal Studies",
      subjects: [
        "Criminal Law",
        "Corporate Law",
        "Constitutional Law",
        "International Law",
        "Legal Ethics",
      ],
      icon: GraduationCap,
      color: "from-indigo-500 to-purple-500",
      bgColor: "bg-linear-to-br from-indigo-50 via-indigo-100 to-purple-50",
      count: "900+ Briefs",
      expertLevel: "Legal Scholars",
    },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "MBA Student",
      university: "Harvard Business School",
      rating: 5,
      text: "Exceptional quality and professionalism. My dissertation received highest praise — graduated with honors.",
      grade: "A+",
      course: "Strategic Management",
    },
    {
      name: "Michael Chen",
      role: "CS Major",
      university: "MIT",
      rating: 5,
      text: "Delivered outstanding machine learning paper ahead of schedule. Received A+ and valuable insights.",
      grade: "A+",
      course: "Machine Learning",
    },
    {
      name: "Emily Rodriguez",
      role: "Psychology PhD",
      university: "Stanford University",
      rating: 5,
      text: "Superb research, perfect citations, and excellent revisions. Defense went perfectly thanks to their work.",
      grade: "A",
      course: "Clinical Psychology",
    },
  ];

  const categories = ["All", "Business", "STEM", "Humanities", "Health", "Law"];

  const filteredCourses = courses.filter((course) => {
    if (activeCategory === "All") return true;
    const map: Record<string, string> = {
      Business: "Business & Management",
      STEM: "STEM",
      Humanities: "Humanities",
      Health: "Health Sciences",
      Law: "Law & Legal Studies",
    };
    return course.category === map[activeCategory];
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000); 
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <section className="relative py-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gray-50">
      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <motion.div {...fadeInUp} className="text-center mb-24">
          <div className="inline-flex items-center gap-3 bg-linear-to-r from-blue-50 to-indigo-50 border border-blue-100 px-6 py-3 rounded-full text-sm font-semibold text-blue-700 mb-6 shadow-sm">
            <Sparkles className="h-4 w-4" /> ACADEMIC EXCELLENCE
          </div>
          <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight tracking-tight">
            Expert Assistance Across
            <span className="text-4xl md:text-5xl block bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mt-2 drop-shadow-md">
              100+ Academic Disciplines
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mt-6 prose">
            PhD-level specialists delivering high-quality academic support
            across all major fields of study.
          </p>
        </motion.div>

        {/* Tabs */}
        <motion.div
          {...fadeInUp}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(category)}
              className={`px-7 py-2 text-base rounded-full font-medium transition-all duration-500 ${
                activeCategory === category
                  ? "bg-linear-to-r from-blue-600 to-purple-600 text-white shadow-xl"
                  : "bg-white text-gray-600 border border-gray-200 hover:border-blue-300 hover:shadow-md hover:bg-linear-to-r hover:from-blue-50 hover:to-purple-50"
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Courses Grid */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredCourses.map((course, index) => (
            <motion.div
              key={index}
              variants={scaleIn}
              whileHover="hover"
              className="group"
            >
              <motion.div
                variants={cardHover}
                className={`${course.bgColor} rounded-3xl p-8 shadow-sm border border-gray/60 hover:shadow-lg hover:-translate-y-3 transition-all duration-500 backdrop-blur-sm`}
              >
                <div
                  className={`w-16 h-16 mb-6 rounded-xl bg-linear-to-br ${course.color} flex items-center justify-center shadow-inner-lg`}
                >
                  <course.icon className="h-8 w-8 text-white" />
                </div>

                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-gray-900">
                    {course.category}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Clock className="h-4 w-4" />
                    {course.count}
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {course.subjects.map((subject, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-3 text-gray-700"
                    >
                      <span className="w-2 h-2 bg-emerald-500 rounded-full" />{" "}
                      {subject}
                    </li>
                  ))}
                </ul>

                <div className="pt-6 border-t border-gray-200/50 flex items-center justify-between">
                  <span className="flex items-center gap-2 text-sm text-gray-600">
                    <Users className="h-4 w-4 text-blue-500" />{" "}
                    {course.expertLevel}
                  </span>
                  <Link
                    href="/services"
                    className="flex items-center gap-2 text-blue-600 font-medium hover:text-blue-700"
                  >
                    Explore <ChevronRight className="h-4 w-4" />
                  </Link>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Testimonials */}
        <motion.div {...fadeInUp} className="text-center mt-24">
          <div className="inline-flex items-center gap-3 bg-linear-to-r from-emerald-50 to-green-50 border border-emerald-100 px-6 py-3 rounded-full text-sm font-semibold text-emerald-700 mb-6 shadow-sm">
            <Heart className="h-4 w-4 fill-emerald-500" /> STUDENT SUCCESS
            STORIES
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight tracking-tight">
            Hear From Those Who
            <span className="block mt-3 bg-linear-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent drop-shadow-md">
              Achieved Academic Excellence
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto prose">
            Real stories from students who transformed their academic journey
            with our support
          </p>

       
          <motion.div
            key={activeTestimonial}
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative bg-white rounded-2xl shadow-sm p-12 md:p-16 border border-gray-300 mt-10"
          >
            <Quote className="h-16 w-16 text-blue-500/10 absolute top-12 right-12" />
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 mb-12">
              <div className="flex items-center gap-6">
                <div className="w-20 h-20 rounded-full bg-linear-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-2xl shadow-lg">
                  {testimonials[activeTestimonial].name.charAt(0)}
                </div>
                <div>
                  <div className="font-bold text-2xl text-gray-900">
                    {testimonials[activeTestimonial].name}
                  </div>
                  <div className="text-gray-600">
                    {testimonials[activeTestimonial].role}
                  </div>
                  <div className="text-sm text-blue-600 font-medium">
                    {testimonials[activeTestimonial].university}
                  </div>
                </div>
              </div>
              <div className="inline-flex items-center gap-2 bg-linear-to-r from-emerald-500 to-green-500 text-white px-6 py-3 rounded-full font-bold shadow-md">
                {testimonials[activeTestimonial].grade}
              </div>
            </div>

            <div className="flex items-center gap-2 mb-8">
              {[...Array(testimonials[activeTestimonial].rating)].map(
                (_, i) => (
                  <Star
                    key={i}
                    className="h-6 w-6 fill-yellow-400 text-yellow-400"
                  />
                )
              )}
              <span className="ml-2 font-medium text-gray-700">5.0 Rating</span>
            </div>

            <p className="text-xl text-gray-700 leading-relaxed mb-10">
              “{testimonials[activeTestimonial].text}”
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-8 border-t border-gray-200">
              <div className="text-sm text-gray-500">
                Course: {testimonials[activeTestimonial].course}
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <CheckCircle className="h-5 w-5 text-emerald-500" />
                <span className="font-medium">Verified Review</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default PremiumFeatures;
