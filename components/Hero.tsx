"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle, Star } from "lucide-react";

const Hero = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 },
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const stats = [
    { value: "10,000+", label: "Papers Delivered" },
    { value: "98%", label: "Client Satisfaction" },
    { value: "24/7", label: "Support Available" },
  ];

  const features = [
    "100% Original Content",
    "On-Time Delivery",
    "Expert Writers",
    "Free Revisions",
  ];

  return (
    <section className="relative overflow-hidden bg-linear-to-b from-indigo-50 via-white to-purple-50 px-4 py-20 sm:px-6 lg:px-8">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/4 top-20 h-72 w-72 rounded-full bg-indigo-200/30 blur-3xl" />
        <div className="absolute right-1/4 top-40 h-96 w-96 rounded-full bg-purple-200/30 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="flex flex-col items-center text-center"
        >
          {/* Trust Badge */}
          <motion.div
            variants={fadeInUp}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white px-4 py-2 shadow-sm"
          >
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium text-gray-700">
              Trusted by 10,000+ Students Worldwide
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            variants={fadeInUp}
            className="max-w-4xl text-4xl font-bold leading-tight text-gray-900 sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Expert Academic Writing
            <span className="block bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Services You Can Trust
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={fadeInUp}
            className="mt-6 max-w-2xl text-base text-gray-600 sm:text-lg md:text-xl"
          >
            Get high-quality, plagiarism-free academic papers written by
            experienced professionals. From essays to dissertations, we deliver
            excellence on time, every time.
          </motion.p>

          {/* Features List */}
          <motion.div
            variants={fadeInUp}
            className="mt-8 flex flex-wrap items-center justify-center gap-4"
          >
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm"
              >
                <CheckCircle className="h-5 w-5 text-green-500" />
                <span className="text-sm font-medium text-gray-700">
                  {feature}
                </span>
              </div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            variants={fadeInUp}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <Button
              asChild
              size="lg"
              className="group bg-linear-to-r from-indigo-600 to-purple-600 px-8 text-base hover:from-indigo-700 hover:to-purple-700"
            >
              <Link href="/order">
                Order Now
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-indigo-200 px-8 text-base hover:bg-indigo-50"
            >
              <Link href="/samples">View Sample Papers</Link>
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={fadeInUp}
            className="mt-16 grid w-full max-w-4xl grid-cols-3 gap-8 rounded-2xl bg-white p-8 shadow-xl"
          >
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold text-indigo-600 sm:text-4xl">
                  {stat.value}
                </div>
                <div className="mt-2 text-sm text-gray-600 sm:text-base">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>

        
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="relative mt-16 w-full max-w-6xl"
          >
            <div className="relative aspect-video overflow-hidden rounded-3xl shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop"
                alt="Students collaborating on academic work"
                fill
                className="object-cover"
                sizes="(max-width: 1536px) 100vw, 1536px"
                priority
              />
             
              <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent" />
            </div>

           
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="absolute -left-4 top-1/4 hidden rounded-xl bg-white p-4 shadow-xl md:block"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">
                    Quality Guaranteed
                  </div>
                  <div className="text-xs text-gray-600">100% Original</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="absolute -right-4 bottom-1/4 hidden rounded-xl bg-white p-4 shadow-xl md:block"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-100">
                  <Star className="h-6 w-6 fill-indigo-600 text-indigo-600" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">
                    Top Rated Service
                  </div>
                  <div className="text-xs text-gray-600">4.9/5 Rating</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
