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
  icon: LucideIcon;
  bgColor: string;
  count: number;
  color?: string;
}

interface SortOption {
  id: string;
  label: string;
  icon: LucideIcon;
  color: string;
}

interface Stat {
  icon: LucideIcon;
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
    color: "bg-blue-100 text-blue-700",
  },
  {
    id: "undergraduate",
    label: "Undergraduate",
    color: "bg-green-100 text-green-700",
  },
  {
    id: "graduate",
    label: "Graduate",
    color: "bg-purple-100 text-purple-700",
  },
  { id: "phd", label: "PhD", color: "bg-amber-100 text-amber-700" },
];

const categories: Category[] = [
  {
    name: "All",
    icon: Grid3x3,
    count: 156,
    color: "from-gray-600 to-gray-800",
    bgColor: "bg-linear-to-br from-gray-100 to-gray-200",
  },
  {
    name: "Essays",
    icon: FileText,
    count: 42,
    color: "from-cyan-500 to-blue-600",
    bgColor: "bg-linear-to-br from-cyan-50 to-blue-50",
  },
  {
    name: "Research Papers",
    icon: BookOpen,
    count: 67,
    color: "from-emerald-500 to-teal-600",
    bgColor: "bg-linear-to-br from-emerald-50 to-teal-50",
  },
  {
    name: "Case Studies",
    icon: BarChart,
    count: 28,
    color: "from-violet-500 to-purple-600",
    bgColor: "bg-linear-to-br from-violet-50 to-purple-50",
  },
  {
    name: "Dissertations",
    icon: GraduationCap,
    count: 19,
    color: "from-amber-500 to-orange-600",
    bgColor: "bg-linear-to-br from-amber-50 to-orange-50",
  },
  {
    name: "Lab Reports",
    icon: Zap,
    count: 24,
    color: "from-rose-500 to-pink-600",
    bgColor: "bg-linear-to-br from-rose-50 to-pink-50",
  },
  {
    name: "Literature Reviews",
    icon: Layers,
    count: 36,
    color: "from-indigo-500 to-blue-700",
    bgColor: "bg-linear-to-br from-indigo-50 to-blue-50",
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
    bgColor: "bg-linear-to-br from-emerald-50 to-teal-50",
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
    bgColor: "bg-linear-to-br from-cyan-50 to-blue-50",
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
    bgColor: "bg-linear-to-br from-violet-50 to-purple-50",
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
    bgColor: "bg-linear-to-br from-violet-50 to-purple-50",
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
    bgColor: "bg-linear-to-br from-emerald-50 to-teal-50",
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
    bgColor: "bg-linear-to-br from-cyan-50 to-blue-50",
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
    bgColor: "bg-linear-to-br from-indigo-50 to-blue-50",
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
    bgColor: "bg-linear-to-br from-rose-50 to-pink-50",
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
    bgColor: "bg-linear-to-br from-violet-50 to-purple-50",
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
    bgColor: "bg-linear-to-br from-emerald-50 to-teal-50",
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
    bgColor: "bg-linear-to-br from-cyan-50 to-blue-50",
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
    bgColor: "bg-linear-to-br from-amber-50 to-orange-50",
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
    bgColor: "bg-linear-to-br from-indigo-50 to-blue-50",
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
      className="min-h-screen bg-linear-to-b from-slate-50 via-white to-slate-50/30"
    >
      {/* Hero Section */}
      <motion.section
        style={{ scale: heroScale, opacity: heroOpacity }}
        className="relative overflow-hidden bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 px-6 pt-32 pb-40 md:pt-40 md:pb-48"
      >
        {/* Animated background */}
        <div className="absolute inset-0">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
            className="absolute -top-64 -right-64 w-lg h-128 bg-linear-to-r from-cyan-500/10 via-transparent to-blue-600/10 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
            className="absolute -bottom-64 -left-64 w-lg h-128 bg-linear-to-r from-purple-500/10 via-transparent to-pink-600/10 rounded-full blur-3xl"
          />
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `radial-linear(circle at 1px 1px, white 1px, transparent 0)`,
              backgroundSize: "40px 40px",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-6xl">
          <motion.div {...fadeInUp} className="text-center">
            {/* Premium badge */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-3 bg-white/5 backdrop-blur-xl border border-white/10 px-6 py-3 rounded-full text-sm font-semibold text-white/90 mb-8 shadow-2xl shadow-black/20"
            >
              <Sparkles className="h-4 w-4 text-cyan-400" />
              <span className="tracking-wide">PREMIUM LIBRARY</span>
              <div className="h-4 w-px bg-white/20"></div>
              <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
              <span>4.9/5</span>
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-6xl sm:text-7xl md:text-8xl font-bold text-white mb-8 tracking-tight"
            >
              <span className="block">Discover</span>
              <span className="block mt-2 bg-linear-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                Excellence
              </span>
            </motion.h1>

            <motion.p
              {...fadeInUp}
              transition={{ delay: 0.5 }}
              className="mx-auto mb-12 max-w-2xl text-xl text-slate-300 leading-relaxed font-light"
            >
              Access premium academic samples demonstrating exceptional research
              and writing quality
            </motion.p>

            {/* Enhanced Search */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="mx-auto mb-8 max-w-3xl"
            >
              <div className="relative group">
                <div className="absolute -inset-1 bg-linear-to-r from-cyan-500/20 to-purple-500/20 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity" />
                <div className="relative">
                  <Search className="absolute left-6 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400 z-10" />
                  <input
                    type="text"
                    placeholder="Search by title, subject, or keyword..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl py-5 pl-14 pr-36 text-white placeholder-slate-400 focus:border-cyan-500/50 focus:outline-none focus:ring-4 focus:ring-cyan-500/10 transition-all text-lg shadow-2xl"
                  />
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setShowFilters(!showFilters)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-xl bg-linear-to-r from-cyan-500 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg hover:shadow-cyan-500/25 transition-all"
                  >
                    Filters
                  </motion.button>
                </div>
              </div>

              {/* Trending tags */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="mt-4 flex flex-wrap justify-center gap-2"
              >
                <span className="text-sm text-slate-400 font-medium">
                  Trending:
                </span>
                {["AI & ML", "Climate", "Psychology", "Business"].map((tag) => (
                  <motion.button
                    key={tag}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSearchQuery(tag)}
                    className="rounded-full bg-white/5 backdrop-blur-sm px-4 py-1.5 text-sm text-slate-300 hover:bg-white/10 hover:text-white transition-all border border-white/10"
                  >
                    {tag}
                  </motion.button>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center items-start pt-2"
          >
            <div className="w-1 h-2 bg-white/60 rounded-full" />
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Filters Panel */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-white/80 backdrop-blur-xl border-b border-slate-200/50 shadow-lg"
          >
            <div className="mx-auto max-w-6xl px-6 py-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-slate-900">
                  Refine Your Search
                </h3>
                <button
                  onClick={() => {
                    setSelectedLevels([]);
                    setSearchQuery("");
                  }}
                  className="text-sm text-slate-600 hover:text-slate-900 font-medium transition-colors"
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
                    className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-md ${
                      selectedLevels.includes(level.id)
                        ? level.color
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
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

      {/* Stats Section */}
      <section className="px-6 py-20 -mt-24 relative">
        <div className="relative mx-auto max-w-6xl">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6"
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  variants={scaleIn}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="group"
                >
                  <div className="relative p-4 rounded-2xl bg-white/90 backdrop-blur-xl hover:bg-white/50 active:bg-zinc-700/60 border border-gray-200 transition-colors w-auto">
                    <div
                      className={`mb-4 inline-flex w-14 h-14 items-center justify-center rounded-xl bg-linear-to-br ${stat.color} shadow-lg`}
                    >
                      <Icon className="h-7 w-7 text-white" />
                    </div>
                    <div className="text-2xl xl:text-3xl font-bold text-slate-900 mb-1">
                      {stat.value}
                    </div>
                    <div className="text-sm font-semibold text-slate-700 mb-0.5">
                      {stat.label}
                    </div>
                    <div className="text-xs text-slate-500">{stat.desc}</div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="px-6 py-16 bg-linear-to-b from-white to-slate-50/50">
        <div className="mx-auto max-w-6xl">
          <motion.div {...fadeInUp} className="mb-12 text-center">
            <div className="inline-flex items-center gap-3 text-sm font-bold text-slate-600 uppercase tracking-widest mb-4">
              <div className="h-px w-12 bg-linear-to-r from-transparent to-slate-300"></div>
              <Tag className="h-4 w-4" />
              <span>Categories</span>
              <div className="h-px w-12 bg-linear-to-r from-slate-300 to-transparent"></div>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Browse by{" "}
              <span className="bg-linear-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                Discipline
              </span>
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4 mb-12"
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
                  className={`rounded-2xl p-6 transition-all shadow-sm ${
                    isSelected
                      ? "bg-linear-to-br from-slate-900 to-slate-800 shadow-2xl"
                      : "bg-white hover:shadow-lg border border-gray-300"
                  }`}
                >
                  <div
                    className={`mb-4 inline-flex w-14 h-14 items-center justify-center rounded-xl ${
                      isSelected ? "bg-white/10" : category.bgColor
                    }`}
                  >
                    <Icon
                      className={`h-7 w-7 ${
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
                    className={`text-xs ${
                      isSelected ? "text-slate-300" : "text-slate-500"
                    }`}
                  >
                    {category.count} samples
                  </div>
                </motion.button>
              );
            })}
          </motion.div>

          {/* Sort controls */}
          <motion.div
            {...fadeInUp}
            className="flex flex-col md:flex-row gap-6 items-center justify-between p-6 bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-300 shadow-sm"
          >
            <div className="flex items-center gap-4 flex-wrap">
              <span className="text-sm font-bold text-slate-700">Sort by:</span>
              {sortOptions.map((option) => {
                const Icon = option.icon;
                return (
                  <motion.button
                    key={option.id}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSortBy(option.id)}
                    className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all shadow-md ${
                      sortBy === option.id
                        ? `bg-linear-to-r ${option.color} text-white shadow-lg`
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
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
                of {samples.length}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Samples Grid */}
      <section className="px-6 pb-24 bg-[#030712]">
        <div className="mx-auto max-w-6xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid gap-x-4 gap-y-5 grid-cols-[repeat(auto-fill,minmax(300px,1fr))]"
            >
              {filteredSamples.map((sample) => {
                const isBookmarked = bookmarked.includes(sample.id);

                return (
                  <PremiumCard key={sample.id} glowColor={sample.color}>
                    {sample.featured && (
                      <div className="absolute -top-2 left-1/2 z-50 -translate-x-1/2">
                        <div className="flex items-center gap-2 rounded-full bg-linear-to-r from-amber-500 to-orange-600 px-5 py-2 text-xs font-bold text-white shadow-lg ring-1 ring-white/40 backdrop-blur-sm">
                          <Sparkles className="h-3.5 w-3.5" />
                          Featured
                        </div>
                      </div>
                    )}

                    {/* Your card content */}
                    <div className={`h-1.5 bg-linear-to-r ${sample.color}`} />
                    <div className="relative">
                      {/* Accent bar */}
                      <div className={`h-1.5 bg-linear-to-r ${sample.color}`} />

                      <div className="p-6 pt-8">
                        {/* Header */}
                        <div className="mb-6 flex items-start justify-between">
                          <motion.div
                            whileHover={{ rotate: 6, scale: 1.1 }}
                            className={`inline-flex h-14 w-14 items-center justify-center rounded-xl bg-linear-to-br ${sample.color} shadow-lg`}
                          >
                            <FileText className="h-7 w-7 text-white" />
                          </motion.div>

                          <div className="flex items-center gap-2">
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => handleBookmark(sample.id)}
                              className={`rounded-lg p-2 transition-all ${
                                isBookmarked
                                  ? "bg-rose-50 text-rose-500"
                                  : "text-slate-400 hover:bg-rose-50 hover:text-rose-500"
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
                              className={`rounded-lg p-2 transition-all ${
                                copied === sample.id
                                  ? "bg-emerald-50 text-emerald-500"
                                  : "text-slate-400 hover:bg-cyan-50 hover:text-cyan-600"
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

                        {/* Badges */}
                        <div className="mb-4 flex flex-wrap items-center gap-2">
                          <div className="rounded-xl bg-linear-to-r from-emerald-500 to-teal-600 px-3 py-1.5 text-sm font-bold text-white shadow-md">
                            {sample.grade}
                          </div>

                          <div className="rounded-xl bg-blue-50 px-3 py-1.5 text-sm font-semibold text-blue-700">
                            {sample.subject}
                          </div>
                        </div>

                        {/* Title */}
                        <h3 className="mb-4 text-xl font-bold leading-tight text-slate-900 line-clamp-2 group-hover:text-blue-600 transition-colors">
                          {sample.title}
                        </h3>

                        {/* Tags */}
                        <div className="mb-4 flex flex-wrap gap-2">
                          {sample.tags.slice(0, 3).map((tag, i) => (
                            <span
                              key={i}
                              onClick={() => setSearchQuery(tag)}
                              className="cursor-pointer rounded-lg bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-200 transition-colors"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        {/* Description */}
                        <p className="mb-6 text-sm leading-relaxed text-slate-600 line-clamp-3">
                          {sample.description}
                        </p>

                        {/* Metadata */}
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
                          </div>

                          <div className="flex items-center gap-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`h-3.5 w-3.5 ${
                                  i < Math.floor(sample.rating)
                                    ? "fill-amber-400 text-amber-400"
                                    : "text-slate-300"
                                }`}
                              />
                            ))}
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-3">
                          <motion.button
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => setSelectedSample(sample)}
                            className="flex flex-1 items-center justify-center gap-2 rounded-xl border-2 border-slate-200 py-3 text-sm font-semibold transition-all hover:border-cyan-500 hover:text-cyan-600"
                          >
                            <Eye className="h-4 w-4" />
                            Preview
                          </motion.button>

                          <motion.button
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => handleDownload(sample)}
                            className={`flex flex-1 items-center justify-center gap-2 rounded-xl bg-linear-to-r ${sample.color} py-3 text-sm font-bold text-white shadow-md hover:shadow-xl transition-all`}
                          >
                            <Download className="h-4 w-4" />
                            Download
                          </motion.button>
                        </div>
                      </div>
                    </div>
                  </PremiumCard>
                );
              })}
            </motion.div>
          </AnimatePresence>

          {/* Empty state */}
          {filteredSamples.length === 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-md mx-auto text-center py-20"
            >
              <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-linear-to-br from-slate-100 to-slate-200 flex items-center justify-center">
                <Search className="h-16 w-16 text-slate-400" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">
                No samples found
              </h3>
              <p className="text-slate-600 mb-8">
                Try adjusting your filters to find what you're looking for.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                  setSelectedLevels([]);
                }}
                className="bg-linear-to-r from-cyan-500 to-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-xl transition-all"
              >
                Reset Filters
              </button>
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-linear-to-b from-slate-50 to-white px-6 py-24 relative overflow-hidden">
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
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative mx-auto max-w-6xl"
        >
          <div className="rounded-3xl bg-linear-to-br from-slate-900 to-slate-800 p-12 md:p-16 text-center shadow-2xl border border-slate-700/50 overflow-hidden">
            <div className="absolute -inset-1 bg-linear-to-r from-cyan-500/10 via-transparent to-purple-500/10 rounded-3xl blur-xl opacity-50" />

            <div className="relative z-10">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="w-24 h-24 mx-auto mb-8 rounded-full bg-linear-to-r from-cyan-500/10 to-purple-500/10 flex items-center justify-center border border-cyan-500/20"
              >
                <Target className="h-12 w-12 text-cyan-400" />
              </motion.div>

              <h3 className="mb-6 text-4xl md:text-5xl font-bold text-white">
                Ready for{" "}
                <span className="bg-linear-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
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
                    text: "On-Time",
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
                      className={`w-16 h-16 rounded-full bg-linear-to-br ${item.color}/20 flex items-center justify-center mb-4 border border-white/10`}
                    >
                      <item.icon className="h-8 w-8 text-white" />
                    </div>
                    <div className="text-lg font-bold text-white">
                      {item.text}
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-linear-to-r from-cyan-500 to-blue-600 text-white px-10 py-4 rounded-xl font-bold shadow-xl hover:shadow-cyan-500/25 transition-all"
                >
                  <span className="flex items-center justify-center gap-3">
                    Order Custom Paper
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="border-2 border-white/30 bg-white/10 backdrop-blur-md text-white px-10 py-4 rounded-xl font-bold hover:bg-white/15 transition-all"
                >
                  View Pricing
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {selectedSample && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
            onClick={() => setSelectedSample(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-6xl h-max overflow-hidden rounded-3xl bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal header */}
              <div className="sticky top-0 z-10 bg-white border-b border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      {selectedSample.title}
                    </h2>
                    <div className="flex items-center gap-3 mt-2">
                      <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
                        {selectedSample.grade} ({selectedSample.gradeScore}%)
                      </span>
                      <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">
                        {selectedSample.subject}
                      </span>
                      <span className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700">
                        {selectedSample.level}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedSample(null)}
                    className="rounded-full bg-gray-100 p-2 text-gray-600 hover:bg-gray-200 transition-all"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Modal content */}
              <div className="overflow-y-auto p-8">
                <div className="grid lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2">
                    <div className="prose max-w-none">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">
                        Abstract
                      </h3>
                      <p className="text-gray-700 leading-relaxed mb-6">
                        {selectedSample.description}
                      </p>

                      <h3 className="text-lg font-semibold text-gray-900 mb-4">
                        Key Features
                      </h3>
                      <ul className="space-y-3 mb-6">
                        <li className="flex items-start gap-3">
                          <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                          <span className="text-gray-700">
                            Comprehensive literature review
                          </span>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                          <span className="text-gray-700">
                            Methodological rigor
                          </span>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                          <span className="text-gray-700">
                            Clear argument structure
                          </span>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                          <span className="text-gray-700">
                            Proper citation format
                          </span>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="bg-gray-50 rounded-xl p-6">
                      <h4 className="font-semibold text-gray-900 mb-4">
                        Sample Details
                      </h4>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Pages</span>
                          <span className="font-medium">
                            {selectedSample.pages}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Word Count</span>
                          <span className="font-medium">
                            {selectedSample.wordCount?.toLocaleString() ||
                              "N/A"}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Citations</span>
                          <span className="font-medium">
                            {selectedSample.citations || "N/A"}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Date Published</span>
                          <span className="font-medium">
                            {new Date(selectedSample.date).toLocaleDateString(
                              "en-US",
                              {
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                              }
                            )}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div
                      className="hidden lg:block relative overflow-hidden rounded-2xl p-8 
bg-linear-to-br from-gray-900 via-gray-800 to-gray-900 
text-white shadow-xl border border-white/10 backdrop-blur-sm"
                    >
                      <h4 className="font-semibold mb-4">Download Options</h4>
                      <div className="space-y-3">
                        <button className="w-full flex items-center justify-between bg-white/10 hover:bg-white/15 p-4 rounded-xl transition-all">
                          <div className="flex items-center gap-3">
                            <FileText className="h-5 w-5" />
                            <div>
                              <div className="font-medium">Full PDF</div>
                              <div className="text-sm text-gray-300">
                                Complete sample
                              </div>
                            </div>
                          </div>
                          <Download className="h-5 w-5" />
                        </button>
                        <button className="w-full flex items-center justify-between bg-white/10 hover:bg-white/15 p-4 rounded-xl transition-all">
                          <div className="flex items-center gap-3">
                            <FileText className="h-5 w-5" />
                            <div>
                              <div className="font-medium">Preview</div>
                              <div className="text-sm text-gray-300">
                                First 3 pages
                              </div>
                            </div>
                          </div>
                          <Eye className="h-5 w-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Modal footer */}
              <div className="sticky bottom-0 bg-white border-t border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => handleBookmark(selectedSample.id)}
                      className={`p-2 rounded-lg ${
                        bookmarked.includes(selectedSample.id)
                          ? "text-rose-500 bg-rose-50"
                          : "text-gray-600 hover:text-rose-500 hover:bg-rose-50"
                      }`}
                    >
                      <Bookmark
                        className={`h-5 w-5 ${
                          bookmarked.includes(selectedSample.id)
                            ? "fill-current"
                            : ""
                        }`}
                      />
                    </button>
                    <button
                      onClick={() => handleShare(selectedSample)}
                      className="p-2 rounded-lg text-gray-600 hover:text-cyan-600 hover:bg-cyan-50"
                    >
                      <Share2 className="h-5 w-5" />
                    </button>
                  </div>
                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      onClick={() => setSelectedSample(null)}
                    >
                      Close Preview
                    </Button>
                    <Button
                      className="bg-linear-to-r from-cyan-500 to-blue-600"
                      onClick={() => handleDownload(selectedSample)}
                    >
                      <Download className="mr-2 h-5 w-5" />
                      Download Full Sample
                    </Button>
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
