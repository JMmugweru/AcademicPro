"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Menu,
  X,
  ChevronDown,
  User,
  FileText,
  BookOpen,
  GraduationCap,
  Users,
  Layers,
  Edit3,
  Calendar,
  Sparkles,
  Award,
  Globe,
  Phone,
  ArrowUpRight,
} from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showServicesDropdown, setShowServicesDropdown] = useState(false);
  const dropdownTimeout = useRef<NodeJS.Timeout>();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleMouseEnter = () => {
    if (dropdownTimeout.current) {
      clearTimeout(dropdownTimeout.current);
    }
    setShowServicesDropdown(true);
  };

  const handleMouseLeave = () => {
    dropdownTimeout.current = setTimeout(() => {
      setShowServicesDropdown(false);
    }, 150);
  };

  const services = [
    {
      name: "Essay Writing",
      href: "/services/essays",
      description: "Custom essays for all academic levels",
      icon: FileText,
      color: "from-blue-500 to-cyan-500",
    },
    {
      name: "Research Papers",
      href: "/services/research-papers",
      description: "In-depth research and statistical analysis",
      icon: BookOpen,
      color: "from-purple-500 to-pink-500",
    },
    {
      name: "Dissertations",
      href: "/services/dissertations",
      description: "Comprehensive dissertation support",
      icon: GraduationCap,
      color: "from-amber-500 to-orange-500",
    },
    {
      name: "Case Studies",
      href: "/services/case-studies",
      description: "Professional case study analysis",
      icon: Users,
      color: "from-emerald-500 to-teal-500",
    },
  ];

  const additionalServices = [
    {
      name: "Thesis Writing",
      href: "/services/thesis",
      description: "Expert thesis development",
      icon: Award,
      color: "from-violet-500 to-purple-500",
    },
    {
      name: "Literature Reviews",
      href: "/services/literature-reviews",
      description: "Thorough literature reviews",
      icon: Layers,
      color: "from-rose-500 to-pink-500",
    },
    {
      name: "Editing & Proofreading",
      href: "/services/editing",
      description: "Polish your academic work",
      icon: Edit3,
      color: "from-indigo-500 to-blue-500",
    },
    {
      name: "Citation & Formatting",
      href: "/services/citation",
      description: "Perfect APA, MLA, Chicago styles",
      icon: Calendar,
      color: "from-cyan-500 to-blue-500",
    },
  ];

  const navLinks = [
    { name: "Pricing", href: "/pricing" },
    { name: "Samples", href: "/samples" },
    { name: "About Us", href: "/about" },
  ];

  return (
    <nav
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-lg border-b border-gray-200 shadow-sm"
          : "bg-white/90 backdrop-blur-sm border-b border-gray-100"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <a href="/" className="flex items-center space-x-2 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 shadow-md group-hover:shadow-lg transition-shadow">
              <span className="text-base font-bold text-white">AP</span>
            </div>
            <span className="hidden sm:block text-xl font-bold text-gray-900">
              Academic<span className="text-blue-600">Pro</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex flex-1 items-center justify-center">
            <div className="flex items-center gap-1">
              {/* Services Dropdown */}
              <div
                className="relative"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                <button className="flex items-center gap-2 h-9 px-4 rounded-md bg-transparent hover:bg-gray-100 transition-colors text-sm font-medium text-gray-700 relative group">
                  <Sparkles className="h-4 w-4 text-blue-500" />
                  <span>Services</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${
                      showServicesDropdown ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {showServicesDropdown && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.2 }}
                      className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-[720px] bg-white rounded-xl shadow-xl border border-gray-200 p-6"
                      onMouseEnter={handleMouseEnter}
                      onMouseLeave={handleMouseLeave}
                    >
                      <div className="grid grid-cols-2 gap-4">
                        {/* First Column */}
                        <div className="space-y-2">
                          {services.map((service) => {
                            const Icon = service.icon;
                            return (
                              <a
                                key={service.name}
                                href={service.href}
                                className="flex items-start gap-3 rounded-lg p-3 hover:bg-gray-50 transition-colors group"
                              >
                                <div
                                  className={`w-10 h-10 rounded-lg bg-gradient-to-br ${service.color} flex items-center justify-center flex-shrink-0`}
                                >
                                  <Icon className="h-5 w-5 text-white" />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="font-medium text-gray-900 group-hover:text-blue-600 transition-colors">
                                    {service.name}
                                  </div>
                                  <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                                    {service.description}
                                  </p>
                                </div>
                              </a>
                            );
                          })}
                        </div>

                        {/* Second Column */}
                        <div className="space-y-2">
                          {additionalServices.map((service) => {
                            const Icon = service.icon;
                            return (
                              <a
                                key={service.name}
                                href={service.href}
                                className="flex items-start gap-3 rounded-lg p-3 hover:bg-gray-50 transition-colors group"
                              >
                                <div
                                  className={`w-10 h-10 rounded-lg bg-gradient-to-br ${service.color} flex items-center justify-center flex-shrink-0`}
                                >
                                  <Icon className="h-5 w-5 text-white" />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="font-medium text-gray-900 group-hover:text-blue-600 transition-colors">
                                    {service.name}
                                  </div>
                                  <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                                    {service.description}
                                  </p>
                                </div>
                              </a>
                            );
                          })}
                        </div>
                      </div>

                      {/* Footer */}
                      <div className="mt-6 pt-4 border-t border-gray-200">
                        <div className="flex items-center justify-between">
                          <div className="text-sm text-gray-600">
                            <span className="font-medium text-gray-900">
                              500+ Expert Writers
                            </span>{" "}
                            • All PhD-level professionals
                          </div>
                          <a
                            href="/services"
                            className="text-sm font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1"
                          >
                            View all services
                            <ArrowUpRight className="h-4 w-4" />
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Regular Links */}
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="relative h-9 px-4 inline-flex items-center justify-center rounded-md text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 transition-colors group"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Right Side Buttons */}
          <div className="flex items-center gap-3">
            {/* Desktop Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              <Button
                variant="ghost"
                asChild
                className="h-9 px-4 rounded-lg hover:bg-gray-100"
              >
                <a href="/login" className="flex items-center gap-2">
                  <User className="h-4 w-4 text-gray-600" />
                  <span className="font-medium text-gray-700">Sign In</span>
                </a>
              </Button>

              <Button
                asChild
                className="h-9 px-6 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-md hover:shadow-lg transition-all"
              >
                <a href="/order" className="font-medium text-white">
                  Order Now
                </a>
              </Button>
            </div>

            {/* Mobile Menu */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-9 w-9 rounded-lg"
                >
                  {isOpen ? (
                    <X className="h-5 w-5" />
                  ) : (
                    <Menu className="h-5 w-5" />
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-[320px] sm:w-[380px] p-0 border-l border-gray-200"
              >
                <div className="flex flex-col h-full">
                  {/* Mobile Header */}
                  <div className="p-6 border-b border-gray-200">
                    <div className="flex items-center space-x-3 mb-6">
                      <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                        <span className="text-lg font-bold text-white">AP</span>
                      </div>
                      <div>
                        <div className="text-lg font-bold text-gray-900">
                          AcademicPro
                        </div>
                        <div className="text-sm text-gray-500">
                          Premium Academic Services
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1 text-sm text-gray-600">
                        <Phone className="h-3 w-3" />
                        <span>24/7 Support</span>
                      </div>
                      <div className="w-px h-4 bg-gray-300"></div>
                      <div className="flex items-center gap-1 text-sm text-gray-600">
                        <Globe className="h-3 w-3" />
                        <span>85+ Countries</span>
                      </div>
                    </div>
                  </div>

                  {/* Mobile Navigation */}
                  <div className="flex-1 overflow-y-auto p-6">
                    <Accordion type="single" collapsible className="w-full">
                      {/* Services Accordion */}
                      <AccordionItem
                        value="services"
                        className="border-b border-gray-200"
                      >
                        <AccordionTrigger className="py-3 text-base font-medium text-gray-900 hover:no-underline">
                          <div className="flex items-center gap-2">
                            <Sparkles className="h-4 w-4 text-blue-500" />
                            <span>Our Services</span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent>
                          <div className="space-y-2 py-2">
                            {[...services, ...additionalServices].map(
                              (service) => {
                                const Icon = service.icon;
                                return (
                                  <a
                                    key={service.name}
                                    href={service.href}
                                    onClick={() => setIsOpen(false)}
                                    className="flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-gray-50 transition-colors group"
                                  >
                                    <div
                                      className={`w-8 h-8 rounded-lg bg-gradient-to-br ${service.color} flex items-center justify-center flex-shrink-0`}
                                    >
                                      <Icon className="h-4 w-4 text-white" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                      <div className="font-medium text-gray-900 group-hover:text-blue-600 transition-colors text-sm">
                                        {service.name}
                                      </div>
                                      <div className="text-xs text-gray-500 truncate">
                                        {service.description}
                                      </div>
                                    </div>
                                  </a>
                                );
                              }
                            )}
                          </div>
                        </AccordionContent>
                      </AccordionItem>

                      {/* Regular Links */}
                      <div className="space-y-1 py-3">
                        {navLinks.map((link) => (
                          <a
                            key={link.name}
                            href={link.href}
                            onClick={() => setIsOpen(false)}
                            className="block rounded-lg px-3 py-2.5 text-base font-medium text-gray-900 hover:bg-gray-50 transition-colors"
                          >
                            {link.name}
                          </a>
                        ))}
                      </div>
                    </Accordion>
                  </div>

                  {/* Mobile Footer */}
                  <div className="p-6 border-t border-gray-200">
                    <div className="space-y-3">
                      <a
                        href="/login"
                        onClick={() => setIsOpen(false)}
                        className="flex items-center justify-center gap-2 w-full rounded-lg border border-gray-300 py-2.5 font-medium text-gray-700 hover:border-blue-500 hover:text-blue-600 transition-colors"
                      >
                        <User className="h-4 w-4" />
                        Sign In
                      </a>

                      <Button
                        asChild
                        className="w-full h-11 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-md"
                      >
                        <a href="/order" onClick={() => setIsOpen(false)}>
                          Start Your Order
                        </a>
                      </Button>

                      <div className="text-center text-xs text-gray-500 pt-2">
                        <p>Need help? Call +1 (888) 888-8888</p>
                      </div>
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
