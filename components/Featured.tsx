"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle,
  Shield,
  Clock,
  Award,
  Users,
  FileText,
  Zap,
  Star,
  Lock,
  TrendingUp,
} from "lucide-react";

const Features = () => {
  const [activeFeature, setActiveFeature] = useState(0);

  const features = [
    {
      icon: <Award className="w-6 h-6" />,
      title: "PhD-Level Experts",
      description:
        "Every writer holds at least a Master's degree, with 70% possessing PhDs in their respective fields.",
      stats: "500+ Experts",
      color: "from-blue-400 to-indigo-500", // Softened linear for elegance
      bgColor: "bg-linear-to-br from-blue-50/80 to-indigo-50/80", // More transparent for subtlety
      highlights: [
        "Subject-matter specialists",
        "Published researchers",
        "University professors",
        "Industry professionals",
      ],
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "100% Confidential",
      description:
        "Bank-level encryption and strict privacy policies ensure your work and identity remain completely secure.",
      stats: "Zero-Data Leakage",
      color: "from-emerald-400 to-green-500", // Softened
      bgColor: "bg-linear-to-br from-emerald-50/80 to-green-50/80",
      highlights: [
        "End-to-end encryption",
        "GDPR compliant",
        "No third-party sharing",
        "Secure payment gateways",
      ],
    },
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: "Plagiarism-Free Guarantee",
      description:
        "Every paper undergoes rigorous originality checks using Turnitin and Copyscape for guaranteed uniqueness.",
      stats: "0% Plagiarism",
      color: "from-purple-400 to-pink-500", // Softened
      bgColor: "bg-linear-to-br from-purple-50/80 to-pink-50/80",
      highlights: [
        "Turnitin integration",
        "AI detection tools",
        "Original content guarantee",
        "Free plagiarism report",
      ],
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "On-Time Delivery",
      description:
        "We've delivered 99.7% of projects before deadline, with urgent 3-hour delivery options available.",
      stats: "99.7% On Time",
      color: "from-amber-400 to-orange-500", // Softened
      bgColor: "bg-linear-to-br from-amber-50/80 to-orange-50/80",
      highlights: [
        "3-hour delivery option",
        "Real-time progress tracking",
        "Deadline guarantee",
        "24/7 writer availability",
      ],
    },
    {
      icon: <FileText className="w-6 h-6" />,
      title: "Unlimited Revisions",
      description:
        "Complete satisfaction guaranteed with unlimited revisions until your paper meets all requirements.",
      stats: "Unlimited Edits",
      color: "from-rose-400 to-red-500", // Softened
      bgColor: "bg-linear-to-br from-rose-50/80 to-red-50/80",
      highlights: [
        "Free revisions policy",
        "Direct writer communication",
        "Quick turnaround",
        "Quality assurance team",
      ],
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "24/7 Premium Support",
      description:
        "Dedicated support team available round-the-clock via chat, phone, and email for instant assistance.",
      stats: "2 Min Response",
      color: "from-violet-400 to-purple-500",
      bgColor: "bg-linear-to-br from-violet-50/80 to-purple-50/80",
      highlights: [
        "Live chat support",
        "Phone and email",
        "Dedicated manager",
        "Multilingual support",
      ],
    },
  ];

 const testimonials = [
   {
     name: "Dr. Sarah Johnson",
     role: "Professor, Harvard University",
     content:
       "The quality of research papers exceeds academic standards. Our students consistently receive top marks.",
     rating: 5,
     image:
       "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150",
   },
   {
     name: "Michael Chen",
     role: "PhD Candidate, Stanford",
     content:
       "Their dissertation service transformed my research. The statistical analysis was flawless and publication-ready.",
     rating: 5,
     image:
       "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
   },
   {
     name: "Emily Rodriguez",
     role: "Masters Student, University of Toronto",
     content:
       "The guidance I received improved my thesis structure and clarity. My supervisor was impressed with the final submission.",
     rating: 5,
     image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150",
   },
   {
     name: "James Okafor",
     role: "Undergraduate, University of Lagos",
     content:
       "Their support helped me meet tight deadlines without compromising quality. The feedback was clear and very helpful.",
     rating: 5,
     image: "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?w=150",
   },
   {
     name: "Dr. Amina Hassan",
     role: "Senior Lecturer, University of Nairobi",
     content:
       "The academic writing support is reliable and well-researched. The work aligns perfectly with university marking rubrics.",
     rating: 5,
     image: "https://images.unsplash.com/photo-1554151228-14d9def656e4?w=150",
   },
   {
     name: "Daniel Thompson",
     role: "MBA Student, London Business School",
     content:
       "My case study analysis was detailed and professionally written. It significantly improved my overall grade.",
     rating: 5,
     image:
       "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=150",
   },
 ];


  return (
    <section className="relative py-24 overflow-hidden bg-linear-to-b from-white to-gray-50">
      <div className="absolute inset-0 bg-premium-texture opacity-5"></div>
      <div className="absolute top-0 left-0 w-72 h-72 bg-linear-to-br from-blue-500/10 to-transparent rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-linear-to-tl from-indigo-500/10 to-transparent rounded-full blur-3xl"></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-linear-to-r from-indigo-50 to-blue-50 border border-indigo-100 mb-6">
            <Star className="w-4 h-4 text-amber-500 mr-2" />
            <span className="text-sm font-semibold text-indigo-700">
              PREMIUM EXPERIENCE
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            <span className="bg-linear-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
              Why Top Academics
            </span>{" "}
            Choose Our Service
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Experience the difference of working with the most trusted academic
            writing service, where excellence is standard and satisfaction is
            guaranteed.
          </p>
        </div>

        <div className="w-full h-px bg-linear-to-r from-transparent via-gray-300 to-transparent mb-20"></div>

        <div className="hidden lg:block mb-12">
          <div className="flex justify-center space-x-4 mb-8">
            {features.map((feature, index) => (
              <button
                key={index}
                onClick={() => setActiveFeature(index)}
                className={`px-6 py-2.5 rounded-xl font-medium transition-all duration-300 hover:shadow-lg hover:scale-105 focus:ring-2 focus:ring-indigo-500 text-sm ${
                  activeFeature === index
                    ? `bg-linear-to-r ${feature.color} text-white shadow-lg transform scale-105`
                    : "bg-white text-gray-700 hover:bg-gray-50 shadow-md"
                }`}
              >
                {feature.title}
              </button>
            ))}
          </div>

          <motion.div
            key={activeFeature}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            whileHover={{ scale: 1.02 }}
            className={`max-w-5xl mx-auto ${features[activeFeature].bgColor} rounded-2xl shadow-lg overflow-hidden`}
          >
            <div className="p-8 md:p-12">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-4 mb-6">
                    <div
                      className={`p-3 rounded-xl bg-linear-to-r ${features[activeFeature].color} text-white shadow-sm`}
                    >
                      {features[activeFeature].icon}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">
                        {features[activeFeature].title}
                      </h3>
                      <div className="inline-flex items-center px-3 py-1 rounded-full bg-white/80 text-sm font-semibold text-gray-700 mt-2">
                        {features[activeFeature].stats}
                      </div>
                    </div>
                  </div>
                  <p className="text-lg text-gray-800 mb-8 max-w-2xl">
                    {features[activeFeature].description}
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    {features[activeFeature].highlights.map(
                      (highlight, idx) => (
                        <div key={idx} className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-linear-to-r from-green-500 to-emerald-500 rounded-full"></div>
                          <span className="text-gray-700">{highlight}</span>
                        </div>
                      )
                    )}
                  </div>
                </div>
                <div className="hidden lg:block ml-12">
                  <div className="relative">
                    <div className="w-64 h-auto bg-linear-to-br from-white/50 to-transparent rounded-xl border border-white/50 backdrop-blur-sm p-6 shadow-xl">
                      <div className="text-center">
                        <div
                          className={`text-4xl font-bold bg-linear-to-r ${features[activeFeature].color} bg-clip-text text-transparent mb-2`}
                          style={{ textShadow: "0 2px 4px rgba(0,0,0,0.1)" }}
                        >
                          {features[activeFeature].stats.split(" ")[0]}
                        </div>
                        <div className="text-gray-600 font-medium">
                          {features[activeFeature].stats
                            .split(" ")
                            .slice(1)
                            .join(" ")}
                        </div>
                      </div>
                      <div className="mt-6 space-y-3">
                        {[1, 2, 3, 4].map((star) => (
                          <div
                            key={star}
                            className="flex items-center justify-between"
                          >
                            <span className="text-sm text-gray-600">
                              Quality Score
                            </span>
                            <div className="flex">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`w-4 h-4 ${
                                    i < 4
                                      ? "text-amber-500 fill-amber-500"
                                      : "text-gray-300"
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="lg:hidden grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`${feature.bgColor} rounded-2xl p-8 shadow-sm border border-gray-500/20 backdrop-blur-sm`}
            >
              <div className="flex items-start space-x-4 mb-4">
                <div
                  className={`p-3 rounded-xl bg-linear-to-r ${feature.color} text-white shadow-lg`}
                >
                  {feature.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <div className="inline-flex items-center px-3 py-1 rounded-full bg-white text-sm font-semibold text-gray-700">
                    {feature.stats}
                  </div>
                </div>
              </div>
              <p className="text-gray-700 mb-6">{feature.description}</p>
              <div className="space-y-2">
                {feature.highlights.slice(0, 3).map((highlight, idx) => (
                  <div key={idx} className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 bg-linear-to-r from-green-500 to-emerald-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">{highlight}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20">
          <div className="max-w-7xl mx-auto bg-linear-to-r from-gray-900 to-gray-800 rounded-3xl p-8 md:p-12 shadow-2xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div
                  className="text-6xl font-bold text-white mb-2"
                  style={{ textShadow: "0 2px 4px rgba(0,0,0,0.1)" }}
                >
                  98.5%
                </div>
                <div className="text-gray-300 font-medium">
                  Client Satisfaction Rate
                </div>
                <div className="flex justify-center mt-2">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 text-amber-500 fill-amber-500"
                    />
                  ))}
                </div>
              </div>
              <div className="text-center">
                <div
                  className="text-6xl font-bold text-white mb-2"
                  style={{ textShadow: "0 2px 4px rgba(0,0,0,0.1)" }}
                >
                  10K+
                </div>
                <div className="text-gray-300 font-medium">
                  Papers Delivered
                </div>
                <div className="flex justify-center mt-2">
                  <TrendingUp className="w-6 h-6 text-green-400" />
                </div>
              </div>
              <div className="text-center">
                <div
                  className="text-6xl font-bold text-white mb-2"
                  style={{ textShadow: "0 2px 4px rgba(0,0,0,0.1)" }}
                >
                  24/7
                </div>
                <div className="text-gray-300 font-medium">
                  Support Availability
                </div>
                <div className="flex justify-center mt-2">
                  <Zap className="w-6 h-6 text-yellow-400" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full h-px bg-linear-to-r from-transparent via-gray-300 to-transparent mt-20 mb-12"></div>

        <div className="mt-20 max-w-7xl mx-auto">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Trusted by Academics Worldwide
          </h3>
          <div className="grid gap-x-4 gap-y-5 grid-cols-[repeat(auto-fill,minmax(300px,1fr))]">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-sm border border-gray-300"
              >
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-linear-to-r from-indigo-500 to-purple-500 overflow-hidden">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-gray-600">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
                <p className="text-gray-700 italic mb-6">
                  "{testimonial.content}"
                </p>
                <div className="flex">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 text-amber-500 fill-amber-500"
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
