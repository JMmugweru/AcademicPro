"use client";

import { useState, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import {
  FileText,
  Download,
  Eye,
  Star,
  Clock,
  BookOpen,
  GraduationCap,
  Search,
  Filter,
  Award,
  TrendingUp,
  ChevronRight,
  Sparkles,
  CheckCircle,
  Zap,
  BarChart,
  Users,
  Bookmark,
  Share2,
  ThumbsUp,
  Tag,
  Layers,
  Target,
  ArrowUpRight,
  X,
  Grid3x3,
  List,
  ChevronDown,
  FileDown,
  ExternalLink,
  Heart,
  Copy,
  Maximize2,
  Menu,
  FilterIcon,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PremiumCard } from "@/components/PremiumCard";

// Types
interface AcademicLevel {
  id: string;
  label: string;
  color: string;
}

interface Category {
  name: string;
  icon: any;
  bgColor: string;
  count: number;
  color?: string;
}

interface SortOption {
  id: string;
  label: string;
  icon: any;
  color: string;
}

interface Stat {
  icon: any;
  value: string;
  label: string;
  desc: string;
  color: string;
  delay: number;
}

interface Sample {
  id: number;
  title: string;
  subject: string;
  category: string;
  description: string;
  grade: string;
  gradeScore: number;
  rating: number;
  pages: number;
  downloads: number;
  views: number;
  level: string;
  color: string;
  bgColor: string;
  institution: string;
  tags: string[];
  featured?: boolean;
  date: string;
  author: string;
  wordCount: number;
  citations: number;
}

// Mock data
const academicLevels: AcademicLevel[] = [
  {
    id: "high-school",
    label: "High School",
    color: "bg-linear-to-br from-blue-500 to-blue-600 text-white",
  },
  {
    id: "undergraduate",
    label: "Undergraduate",
    color: "bg-linear-to-br from-emerald-500 to-teal-600 text-white",
  },
  {
    id: "graduate",
    label: "Graduate",
    color: "bg-linear-to-br from-purple-500 to-violet-600 text-white",
  },
  {
    id: "phd",
    label: "PhD",
    color: "bg-linear-to-br from-amber-500 to-orange-600 text-white",
  },
];

const categories: Category[] = [
  {
    name: "All",
    icon: Grid3x3,
    count: 156,
    color: "from-slate-600 to-slate-800",
    bgColor: "bg-linear-to-br from-slate-100 to-slate-200",
  },
  {
    name: "Essays",
    icon: FileText,
    count: 42,
    color: "from-cyan-500 to-blue-600",
    bgColor: "bg-linear-to-br from-cyan-50/80 to-blue-50/80",
  },
  {
    name: "Research Papers",
    icon: BookOpen,
    count: 67,
    color: "from-emerald-500 to-teal-600",
    bgColor: "bg-linear-to-br from-emerald-50/80 to-teal-50/80",
  },
  {
    name: "Case Studies",
    icon: BarChart,
    count: 28,
    color: "from-violet-500 to-purple-600",
    bgColor: "bg-linear-to-br from-violet-50/80 to-purple-50/80",
  },
  {
    name: "Dissertations",
    icon: GraduationCap,
    count: 19,
    color: "from-amber-500 to-orange-600",
    bgColor: "bg-linear-to-br from-amber-50/80 to-orange-50/80",
  },
  {
    name: "Lab Reports",
    icon: Zap,
    count: 24,
    color: "from-rose-500 to-pink-600",
    bgColor: "bg-linear-to-br from-rose-50/80 to-pink-50/80",
  },
  {
    name: "Literature Reviews",
    icon: Layers,
    count: 36,
    color: "from-indigo-500 to-blue-700",
    bgColor: "bg-linear-to-br from-indigo-50/80 to-blue-50/80",
  },
];

const sortOptions: SortOption[] = [
  {
    id: "popular",
    label: "Most Popular",
    icon: TrendingUp,
    color: "from-cyan-500 to-blue-600",
  },
  {
    id: "recent",
    label: "Most Recent",
    icon: Clock,
    color: "from-emerald-500 to-teal-600",
  },
  {
    id: "downloads",
    label: "Most Downloads",
    icon: Download,
    color: "from-violet-500 to-purple-600",
  },
  {
    id: "grade",
    label: "Highest Grade",
    icon: Star,
    color: "from-amber-500 to-orange-600",
  },
];

const stats: Stat[] = [
  {
    icon: FileText,
    value: "500+",
    label: "Sample Papers",
    color: "from-cyan-500 to-blue-600",
    desc: "Curated collection",
    delay: 0.1,
  },
  {
    icon: Award,
    value: "98%",
    label: "A & B Grades",
    color: "from-emerald-500 to-teal-600",
    desc: "Quality assurance",
    delay: 0.2,
  },
  {
    icon: Download,
    value: "50K+",
    label: "Downloads",
    color: "from-violet-500 to-purple-600",
    desc: "Global community",
    delay: 0.3,
  },
  {
    icon: Star,
    value: "4.9/5",
    label: "Avg Rating",
    color: "from-amber-500 to-orange-600",
    desc: "Student verified",
    delay: 0.4,
  },
  {
    icon: Users,
    value: "25K+",
    label: "Active Users",
    color: "from-rose-500 to-pink-600",
    desc: "Monthly visitors",
    delay: 0.5,
  },
  {
    icon: Clock,
    value: "24/7",
    label: "Access",
    color: "from-indigo-500 to-blue-700",
    desc: "Always available",
    delay: 0.6,
  },
];

const samples: Sample[] = [
  {
    id: 1,
    title:
      "The Impact of Climate Change on Global Economic Systems and Sustainable Development",
    category: "Research Papers",
    level: "Undergraduate",
    pages: 15,
    grade: "A+",
    gradeScore: 98,
    subject: "Economics",
    description:
      "Comprehensive analysis examining the intricate relationship between climate change phenomena, global economic systems, trade pattern disruptions, and sustainable development frameworks across developed and developing nations.",
    downloads: 2341,
    views: 8765,
    rating: 4.9,
    date: "2024-01-15",
    tags: [
      "Climate Economics",
      "Sustainable Development",
      "Global Trade",
      "Environmental Policy",
    ],
    featured: true,
    color: "from-emerald-500 to-teal-600",
    bgColor: "bg-linear-to-br from-emerald-50/80 to-teal-50/80",
    author: "Dr. James Wilson",
    institution: "Harvard University",
    wordCount: 4500,
    citations: 42,
  },
  {
    id: 2,
    title:
      "Shakespearean Influence on Postmodern Literary Theory and Contemporary Narrative Structures",
    category: "Essays",
    level: "High School",
    pages: 8,
    grade: "A",
    gradeScore: 92,
    subject: "English Literature",
    description:
      "Critical examination exploring Shakespeare's enduring legacy in contemporary literary criticism, postmodern theory applications, and innovative narrative techniques in 21st century fiction writing.",
    downloads: 1567,
    views: 6234,
    rating: 4.7,
    date: "2024-01-10",
    tags: [
      "Literary Theory",
      "Postmodernism",
      "Narrative Analysis",
      "Critical Theory",
    ],
    featured: true,
    color: "from-cyan-500 to-blue-600",
    bgColor: "bg-linear-to-br from-cyan-50/80 to-blue-50/80",
    author: "Prof. Sarah Johnson",
    institution: "University of Oxford",
    wordCount: 2400,
    citations: 28,
  },
  {
    id: 3,
    title:
      "Machine Learning Applications in Precision Medicine: From Diagnosis to Personalized Treatment Planning",
    category: "Research Papers",
    level: "Graduate",
    pages: 24,
    grade: "A+",
    gradeScore: 99,
    subject: "Computer Science",
    description:
      "In-depth exploration of cutting-edge AI and machine learning technologies revolutionizing medical diagnostics, predictive analytics, and personalized treatment protocols in modern healthcare systems.",
    downloads: 3210,
    views: 11234,
    rating: 4.9,
    date: "2024-01-05",
    tags: [
      "AI in Healthcare",
      "Precision Medicine",
      "Medical Technology",
      "Deep Learning",
    ],
    color: "from-violet-500 to-purple-600",
    bgColor: "bg-linear-to-br from-violet-50/80 to-purple-50/80",
    author: "Dr. Michael Chen",
    institution: "Stanford University",
    wordCount: 7200,
    citations: 67,
  },
  {
    id: 4,
    title:
      "Social Media Usage and Its Effects on Academic Performance Among University Students",
    category: "Case Studies",
    level: "Undergraduate",
    pages: 12,
    grade: "A",
    gradeScore: 93,
    subject: "Sociology",
    description:
      "An empirical case study analyzing how patterns of social media use influence study habits, concentration levels, and academic outcomes among undergraduate students.",
    downloads: 1890,
    views: 6543,
    rating: 4.6,
    date: "2024-01-18",
    tags: ["Social Media", "Student Performance", "Digital Behavior"],
    color: "from-violet-500 to-purple-600",
    bgColor: "bg-linear-to-br from-violet-50/80 to-purple-50/80",
    author: "Linda Mwangi",
    institution: "University of Nairobi",
    wordCount: 3600,
    citations: 31,
  },
  {
    id: 5,
    title:
      "Renewable Energy Adoption in Sub-Saharan Africa: Opportunities and Barriers",
    category: "Research Papers",
    level: "Graduate",
    pages: 20,
    grade: "A+",
    gradeScore: 97,
    subject: "Environmental Studies",
    description:
      "This paper investigates policy, infrastructure, and economic challenges affecting renewable energy adoption across Sub-Saharan African countries.",
    downloads: 2764,
    views: 9345,
    rating: 4.8,
    date: "2024-01-20",
    tags: ["Renewable Energy", "Sustainability", "Energy Policy"],
    color: "from-emerald-500 to-teal-600",
    bgColor: "bg-linear-to-br from-emerald-50/80 to-teal-50/80",
    author: "Dr. Paul Otieno",
    institution: "University of Cape Town",
    wordCount: 6100,
    citations: 54,
  },
  {
    id: 6,
    title:
      "An Analysis of Leadership Styles and Employee Motivation in Public Organizations",
    category: "Essays",
    level: "Undergraduate",
    pages: 7,
    grade: "A",
    gradeScore: 91,
    subject: "Business Management",
    description:
      "A theoretical essay examining how different leadership styles impact employee motivation and organizational performance in public sector institutions.",
    downloads: 1432,
    views: 5021,
    rating: 4.5,
    date: "2024-01-12",
    tags: ["Leadership", "Motivation", "Public Management"],
    color: "from-cyan-500 to-blue-600",
    bgColor: "bg-linear-to-br from-cyan-50/80 to-blue-50/80",
    author: "Kevin Brown",
    institution: "University of Manchester",
    wordCount: 2100,
    citations: 19,
  },
  {
    id: 7,
    title:
      "The Role of Inclusive Education Policies in Supporting Learners with Disabilities",
    category: "Literature Reviews",
    level: "Graduate",
    pages: 18,
    grade: "A+",
    gradeScore: 96,
    subject: "Education",
    description:
      "A systematic review of global literature evaluating the effectiveness of inclusive education policies in improving learning outcomes for students with disabilities.",
    downloads: 2487,
    views: 8456,
    rating: 4.8,
    date: "2024-01-08",
    tags: ["Inclusive Education", "Special Needs", "Education Policy"],
    color: "from-indigo-500 to-blue-700",
    bgColor: "bg-linear-to-br from-indigo-50/80 to-blue-50/80",
    author: "Dr. Emily Carter",
    institution: "Monash University",
    wordCount: 5400,
    citations: 63,
  },
  {
    id: 8,
    title:
      "Laboratory Investigation of Enzyme Activity Under Varying Temperature Conditions",
    category: "Lab Reports",
    level: "High School",
    pages: 6,
    grade: "A",
    gradeScore: 90,
    subject: "Biology",
    description:
      "A controlled laboratory experiment examining how temperature variations affect enzyme activity and reaction rates.",
    downloads: 1210,
    views: 3987,
    rating: 4.4,
    date: "2024-01-03",
    tags: ["Enzymes", "Biology Lab", "Temperature Effects"],
    color: "from-rose-500 to-pink-600",
    bgColor: "bg-linear-to-br from-rose-50/80 to-pink-50/80",
    author: "Anna Lopez",
    institution: "Springfield High School",
    wordCount: 1500,
    citations: 8,
  },
  {
    id: 9,
    title:
      "Cybersecurity Threats and Risk Management Strategies in Financial Institutions",
    category: "Case Studies",
    level: "Graduate",
    pages: 14,
    grade: "A+",
    gradeScore: 98,
    subject: "Information Technology",
    description:
      "A case-based analysis of major cybersecurity incidents in financial institutions and the risk management strategies used to mitigate them.",
    downloads: 3021,
    views: 10112,
    rating: 4.9,
    date: "2024-01-22",
    tags: ["Cybersecurity", "Risk Management", "Finance"],
    color: "from-violet-500 to-purple-600",
    bgColor: "bg-linear-to-br from-violet-50/80 to-purple-50/80",
    author: "Dr. Ahmed Khan",
    institution: "MIT",
    wordCount: 4300,
    citations: 47,
  },
  {
    id: 10,
    title:
      "Urbanization and Its Impact on Housing Affordability in Developing Cities",
    category: "Research Papers",
    level: "Undergraduate",
    pages: 16,
    grade: "A",
    gradeScore: 94,
    subject: "Urban Studies",
    description:
      "This research explores the relationship between rapid urbanization and housing affordability challenges in developing urban centers.",
    downloads: 1987,
    views: 7123,
    rating: 4.6,
    date: "2024-01-14",
    tags: ["Urbanization", "Housing", "Development Studies"],
    color: "from-emerald-500 to-teal-600",
    bgColor: "bg-linear-to-br from-emerald-50/80 to-teal-50/80",
    author: "Grace Njeri",
    institution: "Kenyatta University",
    wordCount: 4800,
    citations: 35,
  },
  {
    id: 11,
    title:
      "A Comparative Study of Qualitative and Quantitative Research Methods",
    category: "Essays",
    level: "High School",
    pages: 5,
    grade: "A",
    gradeScore: 89,
    subject: "Research Methods",
    description:
      "An introductory essay comparing qualitative and quantitative research approaches, including their strengths, limitations, and applications.",
    downloads: 1104,
    views: 3675,
    rating: 4.3,
    date: "2024-01-02",
    tags: ["Research Methods", "Qualitative", "Quantitative"],
    color: "from-cyan-500 to-blue-600",
    bgColor: "bg-linear-to-br from-cyan-50/80 to-blue-50/80",
    author: "Michael Adams",
    institution: "Greenwood High School",
    wordCount: 1400,
    citations: 12,
  },
  {
    id: 12,
    title:
      "Employee Engagement and Organizational Culture: A Doctoral Perspective",
    category: "Dissertations",
    level: "PhD",
    pages: 120,
    grade: "A+",
    gradeScore: 99,
    subject: "Human Resource Management",
    description:
      "A doctoral dissertation examining the relationship between organizational culture, employee engagement, and long-term organizational success.",
    downloads: 980,
    views: 4521,
    rating: 4.9,
    date: "2023-12-20",
    tags: ["Organizational Culture", "Employee Engagement", "HRM"],
    color: "from-amber-500 to-orange-600",
    bgColor: "bg-linear-to-br from-amber-50/80 to-orange-50/80",
    author: "Dr. Rebecca Stein",
    institution: "University of Melbourne",
    wordCount: 38000,
    citations: 210,
  },
  {
    id: 13,
    title:
      "A Review of Artificial Intelligence Applications in Modern Education Systems",
    category: "Literature Reviews",
    level: "Undergraduate",
    pages: 10,
    grade: "A",
    gradeScore: 95,
    subject: "Educational Technology",
    description:
      "A comprehensive review of recent studies on the use of artificial intelligence tools in teaching, learning, and educational assessment.",
    downloads: 2143,
    views: 7890,
    rating: 4.7,
    date: "2024-01-25",
    tags: ["AI in Education", "EdTech", "Digital Learning"],
    color: "from-indigo-500 to-blue-700",
    bgColor: "bg-linear-to-br from-indigo-50/80 to-blue-50/80",
    author: "Daniel Kim",
    institution: "Seoul National University",
    wordCount: 3200,
    citations: 41,
  },
];

const SamplesPage = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<string>("popular");
  const [selectedSample, setSelectedSample] = useState<Sample | null>(null);
  const [bookmarked, setBookmarked] = useState<number[]>([]);
  const [showFilters, setShowFilters] = useState<boolean>(false);
  const [selectedLevels, setSelectedLevels] = useState<string[]>([]);
  const [copied, setCopied] = useState<number | false>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 1.05]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0.9]);

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-50px" },
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  };

  const staggerContainer = {
    initial: { opacity: 0 },
    whileInView: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
    viewport: { once: true },
  };

  const scaleIn = {
    initial: { opacity: 0, scale: 0.8 },
    whileInView: { opacity: 1, scale: 1 },
    transition: { duration: 0.6, ease: "backOut" },
  };

  const filteredSamples = samples
    .filter((sample) => {
      const matchesCategory =
        selectedCategory === "All" || sample.category === selectedCategory;
      const matchesSearch =
        searchQuery === "" ||
        sample.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        sample.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
        sample.tags.some((tag) =>
          tag.toLowerCase().includes(searchQuery.toLowerCase())
        );
      const matchesLevel =
        selectedLevels.length === 0 ||
        selectedLevels.includes(sample.level.toLowerCase());
      return matchesCategory && matchesSearch && matchesLevel;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "recent":
          return new Date(b.date).getTime() - new Date(a.date).getTime();
        case "downloads":
          return b.downloads - a.downloads;
        case "grade":
          return b.gradeScore - a.gradeScore;
        default:
          return b.rating - a.rating;
      }
    });

  const handleBookmark = (id: number) => {
    setBookmarked((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleShare = async (sample: Sample) => {
    setCopied(sample.id);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = (sample: Sample) => {
    console.log("Downloading:", sample.title);
  };

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-linear-to-br from-slate-50 via-white to-slate-50/50"
    >
      {/* Hero Section */}
      <motion.section
        style={{ scale: heroScale, opacity: heroOpacity }}
        className="relative overflow-hidden bg-linear-to-br from-slate-900 via-slate-800 to-slate-950 px-4 sm:px-6 lg:px-8 pt-32 pb-40 md:pt-40 md:pb-48"
      >
        {/* Enhanced background with subtle grid */}
        <div className="absolute inset-0">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
            className="absolute -top-64 -right-64 w-96 h-128 bg-linear-to-r from-cyan-500/10 via-transparent to-blue-600/10 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
            className="absolute -bottom-64 -left-64 w-96 h-128 bg-linear-to-r from-purple-500/10 via-transparent to-pink-600/10 rounded-full blur-3xl"
          />
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: `radial-linear(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)`,
              backgroundSize: "48px 48px",
            }}
          />
          {/* Noise texture for premium feel */}
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 256 256%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%221%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22256%22 height=%22256%22 filter=%22url(%23noise)%22 opacity=%220.05%22/%3E%3C/svg%3E')] opacity-5" />
        </div>

        <div className="relative mx-auto max-w-7xl">
          <motion.div {...fadeInUp} className="text-center">
            {/* Premium badge with glass effect */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-3 bg-white/5 backdrop-blur-xl border border-white/10 px-6 py-3 rounded-full text-sm font-semibold text-white/90 mb-8 shadow-2xl shadow-black/30 hover:bg-white/10 transition-all duration-300 group cursor-pointer"
            >
              <Sparkles className="h-4 w-4 text-cyan-300 group-hover:scale-110 transition-transform" />
              <span className="tracking-wider font-medium">
                PREMIUM LIBRARY
              </span>
              <div className="h-4 w-px bg-white/20" />
              <Star className="h-3 w-3 fill-amber-300 text-amber-300" />
              <span>4.9/5</span>
            </motion.div>

            {/* Title with enhanced hierarchy */}
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-8 tracking-tight leading-[0.9]"
            >
              <span className="block font-light tracking-wider">Discover</span>
              <span className="block mt-4 bg-linear-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent font-black">
                Excellence
              </span>
            </motion.h1>

            <motion.p
              {...fadeInUp}
              transition={{ delay: 0.5 }}
              className="mx-auto mb-12 max-w-2xl text-xl text-slate-300/90 leading-relaxed font-light tracking-wide"
            >
              Access premium academic samples demonstrating exceptional research
              and writing quality
            </motion.p>

            {/* Enhanced Search with glass morphism */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="mx-auto mb-8 max-w-3xl"
            >
              <div className="relative group">
                {/* Glow effect */}
                <div className="absolute -inset-0.5 bg-linear-to-r from-cyan-500/30 via-blue-500/20 to-purple-500/30 rounded-2xl blur opacity-70 group-hover:opacity-100 transition duration-500" />
                <div className="relative">
                  <Search className="absolute left-6 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-300 z-10" />
                  <input
                    type="text"
                    placeholder="Search by title, subject, or keyword..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full rounded-2xl border border-white/20 bg-white/10 backdrop-blur-xl py-5 pl-14 pr-40 text-white placeholder-slate-400/70 focus:border-cyan-400/50 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 transition-all text-lg shadow-2xl"
                  />
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setShowFilters(!showFilters)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-xl bg-linear-to-r from-cyan-500 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg hover:shadow-cyan-500/25 transition-all border border-cyan-400/30"
                  >
                    <Filter className="h-4 w-4 inline mr-2" />
                    Filters
                  </motion.button>
                </div>
              </div>

              {/* Trending tags with better styling */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="mt-6 flex flex-wrap justify-center gap-3"
              >
                <span className="text-sm text-slate-400/80 font-medium">
                  Trending:
                </span>
                {[
                  "AI & ML",
                  "Climate Change",
                  "Psychology",
                  "Business Innovation",
                ].map((tag) => (
                  <motion.button
                    key={tag}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSearchQuery(tag)}
                    className="rounded-full bg-white/10 backdrop-blur-sm px-4 py-1.5 text-sm text-slate-300 hover:bg-white/15 hover:text-white transition-all duration-300 border border-white/20 hover:border-cyan-400/30 group"
                  >
                    <span className="group-hover:translate-x-0.5 transition-transform inline-block">
                      {tag}
                    </span>
                  </motion.button>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* Enhanced scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="flex flex-col items-center gap-2">
            <span className="text-xs text-slate-400/70 font-medium tracking-wider">
              SCROLL
            </span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-6 h-10 border border-white/30 rounded-full flex justify-center items-start pt-2 backdrop-blur-sm"
            >
              <div className="w-1 h-2 bg-linear-to-b from-cyan-300 to-blue-400 rounded-full" />
            </motion.div>
          </div>
        </motion.div>
      </motion.section>

      {/* Filters Panel - Enhanced */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -20 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={{ opacity: 0, height: 0, y: -20 }}
            className="bg-white/90 backdrop-blur-xl border-b border-slate-200/50 shadow-lg"
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-linear-to-br from-cyan-50 to-blue-50 border border-cyan-100">
                    <Filter className="h-5 w-5 text-cyan-600" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 tracking-tight">
                    Refine Your Search
                  </h3>
                </div>
                <button
                  onClick={() => {
                    setSelectedLevels([]);
                    setSearchQuery("");
                  }}
                  className="text-sm text-slate-600 hover:text-slate-900 font-medium transition-colors hover:bg-slate-100 px-3 py-1.5 rounded-lg"
                >
                  Clear all
                </button>
              </div>
              <div className="flex flex-wrap gap-3">
                {academicLevels.map((level) => (
                  <motion.button
                    key={level.id}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() =>
                      setSelectedLevels((prev) =>
                        prev.includes(level.id)
                          ? prev.filter((l) => l !== level.id)
                          : [...prev, level.id]
                      )
                    }
                    className={`px-5 py-3 rounded-xl text-sm font-semibold transition-all shadow-md border ${
                      selectedLevels.includes(level.id)
                        ? `${level.color} shadow-lg border-transparent`
                        : "bg-white text-slate-700 hover:bg-slate-50 border-slate-200"
                    }`}
                  >
                    {level.label}
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Stats Section - Enhanced */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 -mt-24 relative">
        <div className="relative mx-auto max-w-7xl">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6"
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  variants={scaleIn}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="group relative"
                >
                  {/* Background glow on hover */}
                  <div className="absolute -inset-0.5 bg-linear-to-br from-cyan-500/10 to-blue-600/10 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500" />
                  <div className="relative p-5 sm:p-6 rounded-2xl bg-linear-to-br from-white to-white/90 backdrop-blur-sm hover:bg-white border border-slate-200/50 shadow-lg hover:shadow-xl transition-all duration-300">
                    <div
                      className={`mb-4 inline-flex w-12 h-12 sm:w-14 sm:h-14 items-center justify-center rounded-xl bg-linear-to-br ${stat.color} shadow-lg group-hover:scale-110 transition-transform`}
                    >
                      <Icon className="h-6 w-6 sm:h-7 sm:w-7 text-white" />
                    </div>
                    <div className="text-2xl sm:text-3xl font-bold text-slate-900 mb-1.5 tracking-tight">
                      {stat.value}
                    </div>
                    <div className="text-sm font-semibold text-slate-700 mb-1">
                      {stat.label}
                    </div>
                    <div className="text-xs text-slate-500 font-medium tracking-wide">
                      {stat.desc}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Categories - Enhanced */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 sm:py-20 bg-linear-to-b from-white to-slate-50/50">
        <div className="mx-auto max-w-7xl">
          <motion.div {...fadeInUp} className="mb-12 text-center">
            <div className="inline-flex items-center gap-3 text-sm font-bold text-slate-600 uppercase tracking-widest mb-4">
              <div className="h-px w-8 bg-linear-to-r from-transparent to-slate-300" />
              <Tag className="h-4 w-4" />
              <span>Categories</span>
              <div className="h-px w-8 bg-linear-to-r from-slate-300 to-transparent" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 tracking-tight">
              Browse by{" "}
              <span className="bg-linear-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                Discipline
              </span>
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Explore our curated collection of academic samples across various
              disciplines
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3 sm:gap-4 mb-12"
          >
            {categories.map((category) => {
              const Icon = category.icon;
              const isSelected = selectedCategory === category.name;
              return (
                <motion.button
                  key={category.name}
                  variants={scaleIn}
                  whileHover={{ scale: 1.05, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedCategory(category.name)}
                  className={`relative rounded-2xl p-5 transition-all duration-300 overflow-hidden group ${
                    isSelected
                      ? "bg-linear-to-br from-slate-900 to-slate-800 shadow-2xl"
                      : "bg-white hover:shadow-xl border border-slate-200/70"
                  }`}
                >
                  {/* Animated background on hover */}
                  <div className="absolute inset-0 bg-linear-to-br from-cyan-500/10 to-blue-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative z-10">
                    <div
                      className={`mb-4 inline-flex p-3 rounded-xl ${
                        isSelected
                          ? "bg-white/10"
                          : "bg-linear-to-br from-slate-50 to-white shadow-sm"
                      }`}
                    >
                      <Icon
                        className={`h-6 w-6 ${
                          isSelected ? "text-white" : "text-slate-700"
                        }`}
                      />
                    </div>
                    <div
                      className={`text-sm font-bold mb-1 ${
                        isSelected ? "text-white" : "text-slate-900"
                      }`}
                    >
                      {category.name}
                    </div>
                    <div
                      className={`text-xs font-medium ${
                        isSelected ? "text-slate-300" : "text-slate-500"
                      }`}
                    >
                      {category.count} samples
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </motion.div>

          {/* Enhanced sort controls */}
          <motion.div
            {...fadeInUp}
            className="p-6 bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/50 shadow-sm"
          >
            <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
              <div className="flex items-center gap-4 flex-wrap">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-lg bg-slate-100">
                    <TrendingUp className="h-4 w-4 text-slate-600" />
                  </div>
                  <span className="text-sm font-bold text-slate-700">
                    Sort by:
                  </span>
                </div>
                {sortOptions.map((option) => {
                  const Icon = option.icon;
                  const isActive = sortBy === option.id;
                  return (
                    <motion.button
                      key={option.id}
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSortBy(option.id)}
                      className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
                        isActive
                          ? `bg-linear-to-r ${option.color} text-white shadow-lg border-transparent`
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      {option.label}
                    </motion.button>
                  );
                })}
              </div>

              <div className="flex items-center gap-4">
                <div className="text-sm text-slate-600">
                  <span className="font-bold text-slate-900">
                    {filteredSamples.length}
                  </span>{" "}
                  of {samples.length} samples
                </div>
                <div className="h-6 w-px bg-slate-200" />
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900 font-medium"
                >
                  <Filter className="h-4 w-4" />
                  Advanced Filters
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Samples Grid - Enhanced */}
      <section className="px-4 sm:px-6 lg:px-8 pb-24 bg-linear-to-b from-slate-50/50 to-white">
        <div className="mx-auto max-w-7xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid gap-6 md:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filteredSamples.map((sample) => {
                const isBookmarked = bookmarked.includes(sample.id);

                return (
                  <div key={sample.id} className="relative group">
                    {/* Enhanced glow effect */}
                    <div className="absolute -inset-0.5 bg-linear-to-r from-cyan-500/10 via-blue-500/5 to-purple-500/10 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500" />
                    <div className="relative bg-white rounded-2xl overflow-hidden border border-slate-200/50 shadow-lg hover:shadow-2xl hover:border-slate-300/50 transition-all duration-300 h-full">
                      {/* linear accent line */}
                      <div className={`h-1.5 bg-linear-to-r ${sample.color}`} />

                      {/* Featured badge with animation */}
                      {sample.featured && (
                        <div className="absolute top-4 left-1/2 z-50 -translate-x-1/2">
                          <div className="flex items-center gap-2 rounded-full bg-linear-to-r from-amber-500 to-orange-600 px-5 py-2 text-xs font-bold text-white shadow-lg ring-1 ring-white/40 backdrop-blur-sm">
                            <Sparkles className="h-3.5 w-3.5 animate-pulse" />
                            <span>Featured</span>
                          </div>
                        </div>
                      )}

                      <div className="p-6 pt-8">
                        {/* Header with enhanced spacing */}
                        <div className="mb-6 flex items-start justify-between">
                          <motion.div
                            whileHover={{ rotate: 6, scale: 1.1 }}
                            className={`inline-flex h-14 w-14 items-center justify-center rounded-xl bg-linear-to-br ${sample.color} shadow-lg hover:shadow-xl transition-shadow`}
                          >
                            <FileText className="h-7 w-7 text-white" />
                          </motion.div>

                          <div className="flex items-center gap-2">
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => handleBookmark(sample.id)}
                              className={`rounded-lg p-2.5 transition-all ${
                                isBookmarked
                                  ? "bg-linear-to-br from-rose-50 to-pink-50 text-rose-500 border border-rose-100"
                                  : "text-slate-400 hover:bg-rose-50 hover:text-rose-500 hover:border-rose-100 border border-transparent"
                              }`}
                            >
                              <Bookmark
                                className={`h-5 w-5 ${
                                  isBookmarked ? "fill-current" : ""
                                }`}
                              />
                            </motion.button>

                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => handleShare(sample)}
                              className={`rounded-lg p-2.5 transition-all ${
                                copied === sample.id
                                  ? "bg-linear-to-br from-emerald-50 to-teal-50 text-emerald-500 border border-emerald-100"
                                  : "text-slate-400 hover:bg-cyan-50 hover:text-cyan-600 hover:border-cyan-100 border border-transparent"
                              }`}
                            >
                              {copied === sample.id ? (
                                <CheckCircle className="h-5 w-5" />
                              ) : (
                                <Share2 className="h-5 w-5" />
                              )}
                            </motion.button>
                          </div>
                        </div>

                        {/* Enhanced badges */}
                        <div className="mb-4 flex flex-wrap items-center gap-2">
                          <div className="rounded-xl bg-linear-to-r from-emerald-500 to-teal-600 px-3 py-1.5 text-sm font-bold text-white shadow-md">
                            {sample.grade}
                          </div>
                          <div className="rounded-xl bg-linear-to-br from-blue-50 to-cyan-50 px-3 py-1.5 text-sm font-semibold text-blue-700 border border-blue-100">
                            {sample.subject}
                          </div>
                        </div>

                        {/* Title with better typography */}
                        <h3 className="mb-4 text-xl font-bold leading-tight text-slate-900 line-clamp-2 group-hover:text-blue-600 transition-colors">
                          {sample.title}
                        </h3>

                        {/* Enhanced tags */}
                        <div className="mb-4 flex flex-wrap gap-2">
                          {sample.tags.slice(0, 3).map((tag, i) => (
                            <span
                              key={i}
                              onClick={() => setSearchQuery(tag)}
                              className="cursor-pointer rounded-lg bg-linear-to-br from-slate-50 to-slate-100 px-3 py-1 text-xs font-medium text-slate-700 hover:from-slate-100 hover:to-slate-200 transition-all duration-200 border border-slate-200/50"
                            >
                              {tag}
                            </span>
                          ))}
                          {sample.tags.length > 3 && (
                            <span className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-medium text-slate-500">
                              +{sample.tags.length - 3}
                            </span>
                          )}
                        </div>

                        {/* Description with improved spacing */}
                        <p className="mb-6 text-sm leading-relaxed text-slate-600 line-clamp-3">
                          {sample.description}
                        </p>

                        {/* Enhanced metadata section */}
                        <div className="mb-6 flex items-center justify-between border-t border-slate-100 pt-4">
                          <div className="flex items-center gap-4">
                            <div className="flex items-center gap-1.5 text-slate-500">
                              <Clock className="h-4 w-4" />
                              <span className="text-xs font-medium">
                                {sample.pages}p
                              </span>
                            </div>
                            <div className="flex items-center gap-1.5 text-slate-500">
                              <Download className="h-4 w-4" />
                              <span className="text-xs font-medium">
                                {(sample.downloads / 1000).toFixed(1)}k
                              </span>
                            </div>
                            <div className="flex items-center gap-1.5 text-slate-500">
                              <Eye className="h-4 w-4" />
                              <span className="text-xs font-medium">
                                {(sample.views / 1000).toFixed(1)}k
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-1">
                            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                            <span className="text-sm font-bold text-slate-700">
                              {sample.rating}
                            </span>
                          </div>
                        </div>

                        {/* Enhanced action buttons */}
                        <div className="flex gap-3">
                          <motion.button
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => setSelectedSample(sample)}
                            className="flex flex-1 items-center justify-center gap-2 rounded-xl border-2 border-slate-200 py-3 text-sm font-semibold text-slate-700 transition-all hover:border-cyan-400 hover:text-cyan-600 hover:bg-cyan-50/50"
                          >
                            <Eye className="h-4 w-4" />
                            Preview
                          </motion.button>

                          <motion.button
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => handleDownload(sample)}
                            className={`flex flex-1 items-center justify-center gap-2 rounded-xl bg-linear-to-r ${sample.color} py-3 text-sm font-bold text-white shadow-md hover:shadow-xl transition-all hover:scale-[1.02]`}
                          >
                            <Download className="h-4 w-4" />
                            Download
                          </motion.button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </AnimatePresence>

          {/* Enhanced empty state */}
          {filteredSamples.length === 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-md mx-auto text-center py-20"
            >
              <div className="relative w-32 h-32 mx-auto mb-6">
                <div className="absolute inset-0 bg-linear-to-br from-slate-100 to-slate-200 rounded-full" />
                <div className="absolute inset-4 bg-white rounded-full" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Search className="h-16 w-16 text-slate-400" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">
                No samples found
              </h3>
              <p className="text-slate-600 mb-8">
                Try adjusting your search or filters to find what you're looking
                for.
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                  setSelectedLevels([]);
                }}
                className="bg-linear-to-r from-cyan-500 to-blue-600 text-white px-8 py-3.5 rounded-xl font-semibold hover:shadow-xl transition-all shadow-lg"
              >
                Reset All Filters
              </motion.button>
            </motion.div>
          )}
        </div>
      </section>

      {/* Enhanced CTA Section */}
      <section className="relative overflow-hidden bg-linear-to-b from-white to-slate-50 px-4 sm:px-6 lg:px-8 py-24">
        <div className="absolute inset-0">
          <motion.div
            animate={{ x: [0, 100, 0], y: [0, 50, 0] }}
            transition={{ duration: 20, repeat: Infinity }}
            className="absolute top-0 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ x: [0, -100, 0], y: [0, -50, 0] }}
            transition={{ duration: 25, repeat: Infinity }}
            className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"
          />
          {/* Subtle grid overlay */}
          <div
            className="absolute inset-0 opacity-[0.02]"
            style={{
              backgroundImage: `linear-linear(to right, #000 1px, transparent 1px), linear-linear(to bottom, #000 1px, transparent 1px)`,
              backgroundSize: "40px 40px",
            }}
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative mx-auto max-w-6xl"
        >
          <div className="relative rounded-3xl bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 p-8 md:p-12 text-center shadow-2xl border border-slate-700/50 overflow-hidden">
            <div className="absolute inset-0 bg-[radial-linear(ellipse_at_top_left,#4f46e510,transparent_50%)]" />
            <div className="absolute inset-0 bg-[radial-linear(ellipse_at_bottom_right,#06b6d410,transparent_50%)]" />
            <div className="absolute -inset-1 bg-linear-to-r from-cyan-500/5 via-transparent to-purple-500/5 rounded-3xl blur-xl opacity-50" />

            <div className="relative z-10">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="w-24 h-24 mx-auto mb-8 rounded-full bg-linear-to-r from-cyan-500/10 to-purple-500/10 flex items-center justify-center border border-cyan-500/20 backdrop-blur-sm"
              >
                <Target className="h-12 w-12 text-cyan-400" />
              </motion.div>

              <h3 className="mb-6 text-4xl md:text-5xl font-bold text-white tracking-tight">
                Ready for{" "}
                <span className="bg-linear-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Custom Work
                </span>
                ?
              </h3>

              <p className="mx-auto mb-10 max-w-2xl text-lg text-slate-300 leading-relaxed">
                Get a custom paper tailored to your requirements, academic
                level, and research needs
              </p>

              <div className="grid md:grid-cols-3 gap-8 mb-12">
                {[
                  {
                    icon: CheckCircle,
                    text: "100% Original",
                    color: "from-cyan-500 to-blue-600",
                  },
                  {
                    icon: Award,
                    text: "PhD Quality",
                    color: "from-emerald-500 to-teal-600",
                  },
                  {
                    icon: Clock,
                    text: "On-Time Delivery",
                    color: "from-amber-500 to-orange-600",
                  },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                    className="flex flex-col items-center"
                  >
                    <div
                      className={`w-16 h-16 rounded-full bg-linear-to-br ${item.color}/20 flex items-center justify-center mb-4 border border-white/10 backdrop-blur-sm hover:border-white/20 transition-colors`}
                    >
                      <item.icon className="h-8 w-8 text-white" />
                    </div>
                    <div className="text-lg font-bold text-white">
                      {item.text}
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative overflow-hidden bg-linear-to-r from-cyan-500 to-blue-600 text-white px-10 py-4 rounded-xl font-bold shadow-xl hover:shadow-cyan-500/25 transition-all group"
                >
                  <span className="relative z-10 flex items-center justify-center gap-3">
                    Order Custom Paper
                    <ArrowUpRight className="h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-linear-to-r from-cyan-600 to-blue-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="border-2 border-white/30 bg-white/10 backdrop-blur-md text-white px-10 py-4 rounded-xl font-bold hover:bg-white/15 transition-all hover:border-white/40"
                >
                  View Pricing
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <AnimatePresence>
        {selectedSample && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md"
            onClick={() => setSelectedSample(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-6xl max-h-[95vh] overflow-x-hidden overflow-y-scroll rounded-2xl bg-white shadow-2xl border border-slate-200/50 flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal header */}
              <div className="shrink-0 bg-linear-to-r from-slate-50 to-white border-b border-slate-200/50 px-6 py-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <h2 className="text-2xl font-bold text-slate-900 tracking-tight line-clamp-2">
                      {selectedSample.title}
                    </h2>
                    <div className="flex flex-wrap items-center gap-2 mt-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-linear-to-r from-emerald-100 to-green-100 px-3 py-1 text-sm font-semibold text-emerald-700">
                        <Star className="h-3 w-3 fill-emerald-500" />
                        {selectedSample.grade} ({selectedSample.gradeScore}%)
                      </span>
                      <span className="rounded-full bg-linear-to-r from-blue-100 to-cyan-100 px-3 py-1 text-sm font-medium text-blue-700">
                        {selectedSample.subject}
                      </span>
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">
                        {selectedSample.level}
                      </span>
                      <span className="rounded-full bg-linear-to-r from-amber-100 to-orange-100 px-3 py-1 text-sm text-amber-700">
                        {selectedSample.category}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedSample(null)}
                    className="shrink-0 rounded-full bg-slate-100 p-2 text-slate-600 hover:bg-slate-200 transition-all hover:scale-110"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Modal content with proper scrolling */}
              <div className="flex-1 overflow-hidden">
                <div className="h-full overflow-y-auto p-6">
                  <div className="grid lg:grid-cols-3 gap-8">
                    {/* Main content column */}
                    <div className="lg:col-span-2 space-y-6">
                      {/* Abstract section */}
                      <div className="bg-linear-to-br from-slate-50 to-white rounded-xl p-6 border border-slate-200/50">
                        <div className="flex items-center gap-3 mb-4">
                          <FileText className="h-5 w-5 text-cyan-600" />
                          <h3 className="text-lg font-semibold text-slate-900">
                            Abstract
                          </h3>
                        </div>
                        <p className="text-slate-700 leading-relaxed whitespace-pre-line">
                          {selectedSample.description}
                        </p>
                      </div>

                      {/* Tags section */}
                      <div className="bg-linear-to-br from-slate-50 to-white rounded-xl p-6 border border-slate-200/50">
                        <div className="flex items-center gap-3 mb-4">
                          <Tag className="h-5 w-5 text-violet-600" />
                          <h3 className="text-lg font-semibold text-slate-900">
                            Tags & Keywords
                          </h3>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {selectedSample.tags.map((tag, i) => (
                            <span
                              key={i}
                              className="rounded-lg bg-linear-to-br from-slate-100 to-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 border border-slate-300/50"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Author information */}
                      <div className="bg-linear-to-br from-slate-50 to-white rounded-xl p-6 border border-slate-200/50">
                        <div className="flex items-center gap-3 mb-4">
                          <User className="h-5 w-5 text-blue-600" />
                          <h3 className="text-lg font-semibold text-slate-900">
                            Author Information
                          </h3>
                        </div>
                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <div className="text-sm text-slate-600">Author</div>
                            <div className="font-medium text-slate-900">
                              {selectedSample.author}
                            </div>
                          </div>
                          <div className="space-y-2">
                            <div className="text-sm text-slate-600">
                              Institution
                            </div>
                            <div className="font-medium text-slate-900">
                              {selectedSample.institution}
                            </div>
                          </div>
                          <div className="space-y-2">
                            <div className="text-sm text-slate-600">
                              Date Published
                            </div>
                            <div className="font-medium text-slate-900">
                              {new Date(selectedSample.date).toLocaleDateString(
                                "en-US",
                                {
                                  year: "numeric",
                                  month: "long",
                                  day: "numeric",
                                }
                              )}
                            </div>
                          </div>
                          <div className="space-y-2">
                            <div className="text-sm text-slate-600">
                              Word Count
                            </div>
                            <div className="font-medium text-slate-900">
                              {selectedSample.wordCount?.toLocaleString()} words
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Sidebar column */}
                    <div className="space-y-6">
                      {/* Download options */}
                      <div className="hidden lg:block relative overflow-hidden rounded-2xl p-6 bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 text-white shadow-lg border border-white/10">
                        <div className="absolute inset-0 bg-[radial-linear(ellipse_at_top_right,#ffffff10,transparent_50%)]" />
                        <div className="relative z-10">
                          <div className="flex items-center gap-3 mb-6">
                            <Download className="h-5 w-5 text-cyan-300" />
                            <h4 className="font-semibold">Download Options</h4>
                          </div>
                          <div className="space-y-3">
                            {[
                              {
                                icon: FileText,
                                title: "Full PDF",
                                desc: "Complete sample document",
                                size: `${Math.ceil(
                                  selectedSample.pages * 0.05
                                )} MB`,
                                color: "from-cyan-500 to-blue-600",
                              },
                              {
                                icon: Eye,
                                title: "Preview",
                                desc: "First 3 pages",
                                size: "1.2 MB",
                                color: "from-emerald-500 to-teal-600",
                              },
                              {
                                icon: Copy,
                                title: "Citation",
                                desc: "Reference in APA format",
                                size: "Text",
                                color: "from-violet-500 to-purple-600",
                              },
                            ].map((option, i) => (
                              <motion.button
                                key={i}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() =>
                                  i === 0 && handleDownload(selectedSample)
                                }
                                className="w-full text-left flex items-center justify-between bg-white/10 hover:bg-white/15 p-4 rounded-xl transition-all backdrop-blur-sm group"
                              >
                                <div className="flex items-start gap-3 flex-1 min-w-0">
                                  <div
                                    className={`p-2 rounded-lg bg-linear-to-br ${option.color}/20 group-hover:${option.color}/30 transition-all`}
                                  >
                                    <option.icon className="h-5 w-5" />
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <div className="font-medium truncate">
                                      {option.title}
                                    </div>
                                    <div className="text-xs text-slate-300 truncate">
                                      {option.desc}
                                    </div>
                                  </div>
                                </div>
                                <div className="flex items-center gap-3 ml-4">
                                  <span className="text-xs text-slate-400">
                                    {option.size}
                                  </span>
                                  <ArrowUpRight className="h-4 w-4 text-slate-300 group-hover:text-white transition-colors" />
                                </div>
                              </motion.button>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Related actions */}
                      <div className="hidden lg:block bg-linear-to-br from-slate-50 to-white rounded-xl p-6 border border-slate-200/50">
                        <h4 className="font-semibold text-slate-900 mb-4">
                          Quick Actions
                        </h4>
                        <div className="space-y-3">
                          <button className="w-full flex items-center justify-between p-3 rounded-lg bg-linear-to-r from-cyan-50 to-blue-50 hover:from-cyan-100 hover:to-blue-100 border border-cyan-200/50 transition-all group">
                            <div className="flex items-center gap-3">
                              <Bookmark className="h-4 w-4 text-cyan-600" />
                              <div className="text-sm font-medium text-cyan-700">
                                {bookmarked.includes(selectedSample.id)
                                  ? "Remove from Bookmarks"
                                  : "Add to Bookmarks"}
                              </div>
                            </div>
                            <div className="p-1 rounded bg-white">
                              <Bookmark
                                className={`h-3 w-3 ${
                                  bookmarked.includes(selectedSample.id)
                                    ? "fill-cyan-600 text-cyan-600"
                                    : "text-cyan-400"
                                }`}
                              />
                            </div>
                          </button>

                          <button
                            onClick={() => handleShare(selectedSample)}
                            className="w-full flex items-center justify-between p-3 rounded-lg bg-linear-to-r from-emerald-50 to-teal-50 hover:from-emerald-100 hover:to-teal-100 border border-emerald-200/50 transition-all group"
                          >
                            <div className="flex items-center gap-3">
                              <Share2 className="h-4 w-4 text-emerald-600" />
                              <div className="text-sm font-medium text-emerald-700">
                                Share with Peers
                              </div>
                            </div>
                            <div className="p-1 rounded bg-white">
                              <Share2 className="h-3 w-3 text-emerald-400" />
                            </div>
                          </button>

                          <button className="w-full flex items-center justify-between p-3 rounded-lg bg-linear-to-r from-amber-50 to-orange-50 hover:from-amber-100 hover:to-orange-100 border border-amber-200/50 transition-all group">
                            <div className="flex items-center gap-3">
                              <Star className="h-4 w-4 text-amber-600" />
                              <div className="text-sm font-medium text-amber-700">
                                Rate This Sample
                              </div>
                            </div>
                            <div className="p-1 rounded bg-white">
                              <Star className="h-3 w-3 text-amber-400" />
                            </div>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Modal footer */}
              <div className="hidden lg:block shrink-0 bg-white border-t border-slate-200/50 p-6">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleBookmark(selectedSample.id)}
                      className={`flex items-center gap-2 px-4 py-2.5 rounded-xl transition-all ${
                        bookmarked.includes(selectedSample.id)
                          ? "bg-linear-to-br from-rose-50 to-pink-50 text-rose-600 border border-rose-200"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200"
                      }`}
                    >
                      <Bookmark
                        className={`h-4 w-4 ${
                          bookmarked.includes(selectedSample.id)
                            ? "fill-current"
                            : ""
                        }`}
                      />
                      {bookmarked.includes(selectedSample.id)
                        ? "Bookmarked"
                        : "Bookmark"}
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleShare(selectedSample)}
                      className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200 transition-all"
                    >
                      <Share2 className="h-4 w-4" />
                      Share
                    </motion.button>

                    <div className="hidden sm:block h-6 w-px bg-slate-300"></div>

                    <div className="flex items-center gap-1 text-sm text-slate-600">
                      <span className="font-medium">Need help?</span>
                      <button className="text-cyan-600 hover:text-cyan-700 font-medium">
                        Contact Support
                      </button>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedSample(null)}
                      className="px-6 py-3 rounded-xl border-2 border-slate-200 text-slate-700 font-semibold hover:border-slate-300 hover:bg-slate-50 transition-all"
                    >
                      Close Preview
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleDownload(selectedSample)}
                      className={`px-6 py-3 rounded-xl bg-linear-to-r ${selectedSample.color} text-white font-bold shadow-lg hover:shadow-xl transition-all flex items-center gap-2`}
                    >
                      <Download className="h-5 w-5" />
                      Download PDF
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SamplesPage;
