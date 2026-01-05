"use client"

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Lock,
  Mail,
  Eye,
  EyeOff,
  ArrowRight,
  Sparkles,
  Shield,
  Zap,
  CheckCircle,
  User,
  UserPlus,
  LogIn,
  Globe,
  Smartphone,
  Key,
  MailCheck,
} from "lucide-react";

const CombinedAuthPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    name: "",
    confirmPassword: "",
    remember: false,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(isSignUp ? "Sign up:" : "Sign in:", formData);
  };

  const features = [
    {
      icon: Shield,
      title: "Secure Access",
      description: "Bank-level encryption protects your data",
      color: "from-blue-500/90 to-indigo-600/90",
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Instant access to your account",
      color: "from-violet-500/90 to-purple-600/90",
    },
    {
      icon: CheckCircle,
      title: "Always Available",
      description: "24/7 access from any device",
      color: "from-emerald-500/90 to-green-600/90",
    },
    {
      icon: Globe,
      title: "Global Access",
      description: "Access from anywhere in the world",
      color: "from-amber-500/90 to-orange-600/90",
    },
  ];

  const signUpFeatures = [
    {
      icon: UserPlus,
      title: "Easy Setup",
      description: "Create your account in under 2 minutes",
      color: "from-cyan-500/90 to-blue-600/90",
    },
    {
      icon: Smartphone,
      title: "Multi-Device Sync",
      description: "Sync across all your devices instantly",
      color: "from-violet-500/90 to-purple-600/90",
    },
    {
      icon: MailCheck,
      title: "Verified Security",
      description: "Email verification & 2FA available",
      color: "from-emerald-500/90 to-teal-600/90",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 120,
        damping: 15,
      },
    },
  };

  const formVariants = {
    hidden: { x: 60, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 120,
        damping: 18,
        mass: 0.8,
      },
    },
    exit: {
      x: -60,
      opacity: 0,
      transition: {
        type: "spring",
        stiffness: 120,
        damping: 18,
      },
    },
  };

  const switchVariants = {
    initial: { scale: 0.96, opacity: 0 },
    animate: {
      scale: 1,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 220,
        damping: 18,
      },
    },
    exit: {
      scale: 0.96,
      opacity: 0,
      transition: {
        duration: 0.15,
      },
    },
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-white to-violet-50/20 flex items-center justify-center p-4 overflow-hidden">
      {/* Enhanced Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[radial-linear(circle_at_30%_40%,rgba(99,102,241,0.04),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-linear(circle_at_70%_60%,rgba(168,85,247,0.04),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[linear-linear(to_right,#80808008_1px,transparent_1px),linear-linear(to_bottom,#80808008_1px,transparent_1px)] bg-size-[32px_32px]"></div>

        <motion.div
          initial={{ x: -120, y: -120 }}
          animate={{ x: [0, 120, 0], y: [0, 120, 0] }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute top-1/4 -left-48 h-112.5 w-112.5 rounded-full bg-indigo-400/8 blur-3xl"
        />
        <motion.div
          initial={{ x: 120, y: 120 }}
          animate={{ x: [0, -120, 0], y: [0, -120, 0] }}
          transition={{
            duration: 28,
            repeat: Infinity,
            ease: "linear",
            delay: 6,
          }}
          className="absolute bottom-1/4 -right-48 h-137.5 w-137.5 rounded-full bg-violet-400/8 blur-3xl"
        />
        <motion.div
          initial={{ scale: 1 }}
          animate={{ scale: [1, 1.15, 1] }}
          transition={{
            duration: 16,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-80 w-80 rounded-full bg-purple-400/6 blur-3xl"
        />
      </div>

      <div className="w-full max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Dynamic Content */}
          <motion.div
            key={isSignUp ? "signup" : "signin"}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="hidden lg:block space-y-10 px-8"
          >
            <motion.div variants={itemVariants} className="space-y-6">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 font-semibold text-sm shadow-sm"
              >
                <Sparkles className="h-4 w-4" />
                <span className="tracking-wide">
                  {isSignUp ? "START YOUR JOURNEY" : "WELCOME BACK"}
                </span>
              </motion.div>

              <h1 className="text-6xl font-black text-slate-900 leading-[1.1] tracking-tight">
                {isSignUp ? "Join Our" : "Sign in to your"}
                <motion.span
                  initial={{ backgroundPosition: "0%" }}
                  animate={{ backgroundPosition: ["0%", "100%", "0%"] }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="block mt-2 bg-linear-to-r from-indigo-600 via-violet-600 to-purple-600 bg-clip-text text-transparent bg-[length:200%_auto]"
                >
                  {isSignUp ? "Community Today" : "Premium Account"}
                </motion.span>
              </h1>

              <p className="text-xl text-slate-600 leading-relaxed font-light">
                {isSignUp
                  ? "Create your account and unlock exclusive features to enhance your experience."
                  : "Access your personalized dashboard and continue your journey with us."}
              </p>
            </motion.div>

            {/* Feature List */}
            <motion.div variants={itemVariants} className="space-y-5">
              {(isSignUp ? signUpFeatures : features).map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    whileHover={{
                      y: -4,
                      transition: {
                        type: "spring",
                        stiffness: 400,
                        damping: 20,
                      },
                    }}
                    className="flex items-start gap-5 p-5 rounded-2xl bg-white/60 backdrop-blur-sm border border-slate-200/60 hover:bg-white/90 hover:border-slate-300/60 transition-all hover:shadow-xl hover:shadow-slate-900/5 group"
                  >
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6, ease: "easeInOut" }}
                      className={`flex h-14 w-14 items-center justify-center rounded-xl bg-linear-to-br ${feature.color} shadow-lg shadow-slate-900/10 group-hover:shadow-xl transition-all shrink-0`}
                    >
                      <Icon className="h-7 w-7 text-white" />
                    </motion.div>
                    <div className="flex-1">
                      <h3 className="font-bold text-slate-900 mb-1.5 text-lg">
                        {feature.title}
                      </h3>
                      <p className="text-[15px] text-slate-600 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-10 pt-6 border-t border-slate-200"
            >
              {[
                { value: "50K+", label: "Active Users" },
                { value: "99.9%", label: "Uptime" },
                { value: "4.9★", label: "Rating" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.08, y: -2 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="text-center"
                >
                  <div className="text-4xl font-black bg-linear-to-r from-indigo-600 via-violet-600 to-purple-600 bg-clip-text text-transparent mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs text-slate-600 font-semibold tracking-wide">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Side - Auth Form */}
          <div className="w-full max-w-md mx-auto lg:mx-0">
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                duration: 0.6,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="border-0 shadow-2xl shadow-indigo-500/10 rounded-3xl overflow-hidden backdrop-blur-sm bg-white/95">
                <motion.div
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 1, ease: "easeInOut", delay: 0.3 }}
                  className="h-1.5 bg-linear-to-r from-indigo-600 via-violet-600 to-purple-600"
                />
                <div className="p-8 sm:p-12">
                  {/* Form Toggle */}
                  <motion.div
                    layout
                    className="flex gap-2 p-1.5 rounded-2xl bg-slate-100 mb-10"
                  >
                    <motion.button
                      layout
                      onClick={() => setIsSignUp(false)}
                      className={`flex-1 py-3.5 rounded-xl font-bold text-sm transition-all ${
                        !isSignUp
                          ? "bg-white shadow-lg shadow-slate-900/10 text-indigo-600"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                      whileTap={{ scale: 0.97 }}
                    >
                      <div className="flex items-center justify-center gap-2.5">
                        <LogIn className="h-4 w-4" />
                        <span>Sign In</span>
                      </div>
                    </motion.button>
                    <motion.button
                      layout
                      onClick={() => setIsSignUp(true)}
                      className={`flex-1 py-3.5 rounded-xl font-bold text-sm transition-all ${
                        isSignUp
                          ? "bg-white shadow-lg shadow-slate-900/10 text-indigo-600"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                      whileTap={{ scale: 0.97 }}
                    >
                      <div className="flex items-center justify-center gap-2.5">
                        <UserPlus className="h-4 w-4" />
                        <span>Sign Up</span>
                      </div>
                    </motion.button>
                  </motion.div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={isSignUp ? "signup-form" : "signin-form"}
                      variants={formVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      className="space-y-7"
                    >
                      {/* Mobile Header */}
                      <div className="lg:hidden mb-8 text-center">
                        <motion.h2
                          initial={{ opacity: 0, y: -20 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-4xl font-black text-slate-900 mb-3 tracking-tight"
                        >
                          {isSignUp ? "Create Account" : "Welcome Back"}
                        </motion.h2>
                        <p className="text-slate-600 text-lg font-light">
                          {isSignUp
                            ? "Join our community today"
                            : "Sign in to your account"}
                        </p>
                      </div>

                      {/* Desktop Header */}
                      <div className="hidden lg:block mb-8">
                        <h2 className="text-4xl font-black text-slate-900 mb-3 tracking-tight leading-tight">
                          {isSignUp ? "Create Your Account" : "Welcome Back"}
                        </h2>
                        <p className="text-slate-600 text-lg font-light">
                          {isSignUp
                            ? "Fill in your details to get started"
                            : "Enter your credentials to continue"}
                        </p>
                      </div>

                      <div className="space-y-6" onSubmit={handleSubmit}>
                        {isSignUp && (
                          <motion.div
                            variants={switchVariants}
                            initial="initial"
                            animate="animate"
                            exit="exit"
                            className="space-y-2.5"
                          >
                            <label
                              htmlFor="name"
                              className="text-sm font-bold text-slate-700 block"
                            >
                              Full Name
                            </label>
                            <div className="relative">
                              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                                <User className="h-5 w-5" />
                              </div>
                              <input
                                id="name"
                                type="text"
                                placeholder="John Doe"
                                value={formData.name}
                                onChange={(e) =>
                                  setFormData({
                                    ...formData,
                                    name: e.target.value,
                                  })
                                }
                                className="w-full h-13 pl-12 pr-4 rounded-xl border-2 border-slate-200 focus:border-indigo-500 focus:outline-none transition-all shadow-sm hover:border-slate-300 text-slate-900"
                              />
                            </div>
                          </motion.div>
                        )}

                        {/* Email Input */}
                        <div className="space-y-2.5">
                          <label
                            htmlFor="email"
                            className="text-sm font-bold text-slate-700 block"
                          >
                            Email Address
                          </label>
                          <div className="relative">
                            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                              <Mail className="h-5 w-5" />
                            </div>
                            <input
                              id="email"
                              type="email"
                              placeholder="you@example.com"
                              value={formData.email}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  email: e.target.value,
                                })
                              }
                              className="w-full h-13 pl-12 pr-4 rounded-xl border-2 border-slate-200 focus:border-indigo-500 focus:outline-none transition-all shadow-sm hover:border-slate-300 text-slate-900"
                            />
                          </div>
                        </div>

                        {/* Password Input */}
                        <div className="space-y-2.5">
                          <label
                            htmlFor="password"
                            className="text-sm font-bold text-slate-700 block"
                          >
                            Password
                          </label>
                          <div className="relative">
                            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                              <Lock className="h-5 w-5" />
                            </div>
                            <input
                              id="password"
                              type={showPassword ? "text" : "password"}
                              placeholder="••••••••"
                              value={formData.password}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  password: e.target.value,
                                })
                              }
                              className="w-full h-13 pl-12 pr-12 rounded-xl border-2 border-slate-200 focus:border-indigo-500 focus:outline-none transition-all shadow-sm hover:border-slate-300 text-slate-900"
                            />
                            <button
                              type="button"
                              onClick={() => setShowPassword(!showPassword)}
                              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                            >
                              {showPassword ? (
                                <EyeOff className="h-5 w-5" />
                              ) : (
                                <Eye className="h-5 w-5" />
                              )}
                            </button>
                          </div>
                        </div>

                        {/* Confirm Password (Sign Up only) */}
                        {isSignUp && (
                          <motion.div
                            variants={switchVariants}
                            initial="initial"
                            animate="animate"
                            exit="exit"
                            className="space-y-2.5"
                          >
                            <label
                              htmlFor="confirmPassword"
                              className="text-sm font-bold text-slate-700 block"
                            >
                              Confirm Password
                            </label>
                            <div className="relative">
                              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                                <Key className="h-5 w-5" />
                              </div>
                              <input
                                id="confirmPassword"
                                type={showPassword ? "text" : "password"}
                                placeholder="••••••••"
                                value={formData.confirmPassword}
                                onChange={(e) =>
                                  setFormData({
                                    ...formData,
                                    confirmPassword: e.target.value,
                                  })
                                }
                                className="w-full h-13 pl-12 pr-12 rounded-xl border-2 border-slate-200 focus:border-indigo-500 focus:outline-none transition-all shadow-sm hover:border-slate-300 text-slate-900"
                              />
                            </div>
                          </motion.div>
                        )}

                        {/* Remember & Forgot (Sign In only) */}
                        {!isSignUp && (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.2 }}
                            className="flex items-center justify-between pt-1"
                          >
                            <label className="flex items-center gap-2.5 cursor-pointer group">
                              <input
                                type="checkbox"
                                checked={formData.remember}
                                onChange={(e) =>
                                  setFormData({
                                    ...formData,
                                    remember: e.target.checked,
                                  })
                                }
                                className="h-4.5 w-4.5 rounded-md border-slate-300 text-indigo-600 cursor-pointer transition-all"
                              />
                              <span className="text-sm font-semibold text-slate-700 group-hover:text-slate-900 transition-colors">
                                Remember me
                              </span>
                            </label>
                            <motion.button
                              type="button"
                              whileHover={{ scale: 1.03 }}
                              whileTap={{ scale: 0.98 }}
                              className="text-sm font-bold text-indigo-600 hover:text-indigo-700 transition-colors"
                            >
                              Forgot password?
                            </motion.button>
                          </motion.div>
                        )}

                        {/* Terms (Sign Up only) */}
                        {isSignUp && (
                          <motion.div
                            variants={switchVariants}
                            initial="initial"
                            animate="animate"
                            exit="exit"
                            className="space-y-4 pt-1"
                          >
                            <label className="flex items-start gap-3 cursor-pointer group">
                              <input
                                type="checkbox"
                                className="h-4.5 w-4.5 rounded-md border-slate-300 text-indigo-600 cursor-pointer mt-0.5 transition-all"
                              />
                              <span className="text-sm text-slate-600 leading-relaxed">
                                I agree to the{" "}
                                <button
                                  type="button"
                                  className="font-bold text-indigo-600 hover:text-indigo-700 transition-colors"
                                >
                                  Terms of Service
                                </button>{" "}
                                and{" "}
                                <button
                                  type="button"
                                  className="font-bold text-indigo-600 hover:text-indigo-700 transition-colors"
                                >
                                  Privacy Policy
                                </button>
                              </span>
                            </label>
                          </motion.div>
                        )}

                        {/* Submit Button */}
                        <motion.div
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="pt-2"
                        >
                          <button
                            type="button"
                            onClick={handleSubmit}
                            className="w-full h-14 bg-linear-to-r from-indigo-600 via-violet-600 to-purple-600 hover:from-indigo-700 hover:via-violet-700 hover:to-purple-700 text-white font-bold rounded-xl shadow-xl shadow-indigo-500/30 transition-all hover:shadow-2xl hover:shadow-indigo-500/40 group text-base flex items-center justify-center gap-2.5"
                          >
                            <span>
                              {isSignUp ? "Create Account" : "Sign In"}
                            </span>
                            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                          </button>
                        </motion.div>

                        {/* Divider */}
                        <div className="relative py-2">
                          <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t-2 border-slate-200" />
                          </div>
                          <div className="relative flex justify-center text-sm">
                            <span className="px-5 bg-white text-slate-500 font-semibold">
                              Or continue with
                            </span>
                          </div>
                        </div>

                        {/* Social Buttons */}
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.4 }}
                          className="grid grid-cols-3 gap-4"
                        >
                          {["Google", "GitHub", "Twitter"].map((platform) => (
                            <motion.button
                              key={platform}
                              type="button"
                              whileHover={{ scale: 1.04, y: -2 }}
                              whileTap={{ scale: 0.97 }}
                              className="w-full h-12 rounded-xl border-2 border-slate-200 hover:bg-slate-50 hover:border-slate-300 transition-all font-semibold text-sm shadow-sm bg-white text-slate-700"
                            >
                              {platform}
                            </motion.button>
                          ))}
                        </motion.div>

                        {/* Toggle Link */}
                        <div className="text-center pt-6">
                          <p className="text-sm text-slate-600">
                            {isSignUp
                              ? "Already have an account?"
                              : "Don't have an account?"}{" "}
                            <motion.button
                              type="button"
                              onClick={() => setIsSignUp(!isSignUp)}
                              whileHover={{ scale: 1.04 }}
                              whileTap={{ scale: 0.97 }}
                              className="font-bold text-indigo-600 hover:text-indigo-700 transition-colors"
                            >
                              {isSignUp ? "Sign in here" : "Sign up for free"}
                            </motion.button>
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>

            {/* Footer Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="mt-8 flex justify-center gap-8 text-sm text-slate-600"
            >
              {["Privacy Policy", "Terms of Service", "Help"].map((link) => (
                <motion.button
                  key={link}
                  type="button"
                  whileHover={{ scale: 1.05, y: -1 }}
                  className="hover:text-slate-900 font-semibold transition-colors"
                >
                  {link}
                </motion.button>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CombinedAuthPage;
