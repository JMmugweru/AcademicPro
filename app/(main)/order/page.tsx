"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  FileText,
  Upload,
  Shield,
  Clock,
  DollarSign,
  CheckCircle,
  Sparkles,
  GraduationCap,
  BookOpen,
  FileCheck,
  ArrowRight,
  Star,
} from "lucide-react";

const OrderPage = () => {
  const [step, setStep] = useState(1);
  const [orderData, setOrderData] = useState({
    academicLevel: "",
    paperType: "",
    subject: "",
    topic: "",
    pages: "1",
    deadline: "",
    description: "",
  });

  const calculatePrice = () => {
    const basePrice = {
      "high-school": 12,
      undergraduate: 18,
      graduate: 25,
    };
    const price = basePrice[orderData.academicLevel] || 18;
    return price * parseInt(orderData.pages || "1");
  };

  const features = [
    {
      icon: Shield,
      text: "100% Original Work",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Clock,
      text: "On-Time Delivery",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: FileCheck,
      text: "Free Revisions",
      color: "from-orange-500 to-red-500",
    },
    {
      icon: CheckCircle,
      text: "Quality Guaranteed",
      color: "from-green-500 to-emerald-500",
    },
  ];

  const steps = [
    { number: 1, title: "Paper Details", icon: FileText },
    { number: 2, title: "Requirements", icon: BookOpen },
    { number: 3, title: "Review & Pay", icon: DollarSign },
  ];

  return (
    <div className="min-h-screen bg-linear-to-b from-slate-50 via-white to-slate-50">

      <section className="relative overflow-hidden bg-linear-to-br from-indigo-600 via-purple-600 to-pink-600 px-4 py-24 lg sm:px-6 lg:px-8">
       
        <div className="absolute inset-0">
          <div className="absolute left-1/4 top-20 h-96 w-96 rounded-full bg-white/10 blur-3xl animate-pulse" />
          <div
            className="absolute right-1/4 bottom-20 h-125 w-125 rounded-full bg-white/10 blur-3xl animate-pulse"
            style={{ animationDelay: "1s" }}
          />
          <div
            className="absolute left-1/2 top-1/2 h-72 w-72 rounded-full bg-yellow-300/10 blur-3xl animate-pulse"
            style={{ animationDelay: "2s" }}
          />
        </div>

        <div className="relative mx-auto max-w-7xl">
          <div className="text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/20 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-md border border-white/30 shadow-lg">
              <Sparkles className="h-4 w-4 animate-pulse" />
              Premium Academic Writing Service
            </div>
            <h1 className="mb-6 text-4xl font-black text-white sm:text-5xl md:text-6xl lg:text-7xl tracking-tight">
              Place Your Order
            </h1>
            <p className="mx-auto max-w-2xl text-xl text-indigo-50 font-medium leading-relaxed">
              Professional academic assistance in three simple steps
            </p>
          </div>
        </div>

        {/* Decorative bottom wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1440 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full"
          >
            <path
              d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 80C1200 80 1320 70 1380 65L1440 60V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
              fill="rgb(248, 250, 252)"
            />
          </svg>
        </div>
      </section>

      {/* Enhanced Progress Steps */}
      <section className="px-4 py-12 sm:px-6 lg:px-8 -mt-8 relative z-10">
        <div className="mx-auto max-w-4xl">
          <div className="flex items-center justify-between">
            {steps.map((s, index) => (
              <div key={s.number} className="flex flex-1 items-center">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`relative flex h-16 w-16 items-center justify-center rounded-2xl shadow-lg transition-all duration-300 ${
                      step >= s.number
                        ? "bg-linear-to-br from-indigo-600 to-purple-600 shadow-indigo-500/50 scale-100"
                        : "bg-white border-2 border-gray-200 scale-90"
                    }`}
                  >
                    <s.icon
                      className={`h-7 w-7 transition-colors ${
                        step >= s.number ? "text-white" : "text-gray-400"
                      }`}
                    />
                    {step > s.number && (
                      <div className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-green-500 shadow-lg">
                        <CheckCircle className="h-4 w-4 text-white" />
                      </div>
                    )}
                  </div>
                  <div className="mt-3 text-center">
                    <div
                      className={`text-sm font-bold transition-colors ${
                        step >= s.number ? "text-indigo-600" : "text-gray-400"
                      }`}
                    >
                      {s.title}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      Step {s.number}
                    </div>
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <div className="relative flex-1 h-1 mx-4 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className={`absolute h-full bg-linear-to-r from-indigo-600 to-purple-600 transition-all duration-500 ${
                        step > s.number ? "w-full" : "w-0"
                      }`}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Order Form */}
            <div className="lg:col-span-2">
              <Card className="border-0 shadow-2xl shadow-indigo-500/10 rounded-3xl overflow-hidden">
                <div className="h-2 bg-linear-to-r from-indigo-600 via-purple-600 to-pink-600" />
                <CardContent className="p-8 sm:p-10">
                  {step === 1 && (
                    <div className="space-y-8">
                      <div>
                        <h2 className="mb-3 text-3xl font-black text-gray-900 tracking-tight">
                          Paper Details
                        </h2>
                        <p className="text-gray-600 text-lg">
                          Share your assignment requirements with us
                        </p>
                      </div>

                      <div className="space-y-6">
                        <div className="space-y-2">
                          <Label
                            htmlFor="academicLevel"
                            className="text-sm font-semibold text-gray-700"
                          >
                            Academic Level
                          </Label>
                          <Select
                            value={orderData.academicLevel}
                            onValueChange={(value) =>
                              setOrderData({
                                ...orderData,
                                academicLevel: value,
                              })
                            }
                          >
                            <SelectTrigger className="h-12 rounded-xl border-2 border-gray-200 focus:border-indigo-500 transition-colors">
                              <SelectValue placeholder="Select your academic level" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="high-school">
                                High School
                              </SelectItem>
                              <SelectItem value="undergraduate">
                                Undergraduate
                              </SelectItem>
                              <SelectItem value="graduate">
                                Graduate/PhD
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label
                            htmlFor="paperType"
                            className="text-sm font-semibold text-gray-700"
                          >
                            Type of Paper
                          </Label>
                          <Select
                            value={orderData.paperType}
                            onValueChange={(value) =>
                              setOrderData({ ...orderData, paperType: value })
                            }
                          >
                            <SelectTrigger className="h-12 rounded-xl border-2 border-gray-200 focus:border-indigo-500 transition-colors">
                              <SelectValue placeholder="Choose your paper type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="essay">Essay</SelectItem>
                              <SelectItem value="research">
                                Research Paper
                              </SelectItem>
                              <SelectItem value="dissertation">
                                Dissertation
                              </SelectItem>
                              <SelectItem value="case-study">
                                Case Study
                              </SelectItem>
                              <SelectItem value="thesis">Thesis</SelectItem>
                              <SelectItem value="lab-report">
                                Lab Report
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label
                            htmlFor="subject"
                            className="text-sm font-semibold text-gray-700"
                          >
                            Subject/Discipline
                          </Label>
                          <Input
                            id="subject"
                            placeholder="e.g., Business, Psychology, Computer Science"
                            value={orderData.subject}
                            onChange={(e) =>
                              setOrderData({
                                ...orderData,
                                subject: e.target.value,
                              })
                            }
                            className="h-12 rounded-xl border-2 border-gray-200 focus:border-indigo-500 transition-colors"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label
                            htmlFor="topic"
                            className="text-sm font-semibold text-gray-700"
                          >
                            Paper Topic
                          </Label>
                          <Input
                            id="topic"
                            placeholder="Enter your paper topic"
                            value={orderData.topic}
                            onChange={(e) =>
                              setOrderData({
                                ...orderData,
                                topic: e.target.value,
                              })
                            }
                            className="h-12 rounded-xl border-2 border-gray-200 focus:border-indigo-500 transition-colors"
                          />
                        </div>

                        <div className="grid gap-6 sm:grid-cols-2">
                          <div className="space-y-2">
                            <Label
                              htmlFor="pages"
                              className="text-sm font-semibold text-gray-700"
                            >
                              Number of Pages
                            </Label>
                            <Input
                              id="pages"
                              type="number"
                              min="1"
                              placeholder="1"
                              value={orderData.pages}
                              onChange={(e) =>
                                setOrderData({
                                  ...orderData,
                                  pages: e.target.value,
                                })
                              }
                              className="h-12 rounded-xl border-2 border-gray-200 focus:border-indigo-500 transition-colors"
                            />
                            <p className="mt-1.5 text-xs text-gray-500 font-medium">
                              1 page = 275 words
                            </p>
                          </div>

                          <div className="space-y-2">
                            <Label
                              htmlFor="deadline"
                              className="text-sm font-semibold text-gray-700"
                            >
                              Deadline
                            </Label>
                            <Input
                              id="deadline"
                              type="datetime-local"
                              value={orderData.deadline}
                              onChange={(e) =>
                                setOrderData({
                                  ...orderData,
                                  deadline: e.target.value,
                                })
                              }
                              className="h-12 rounded-xl border-2 border-gray-200 focus:border-indigo-500 transition-colors"
                            />
                          </div>
                        </div>
                      </div>

                      <Button
                        onClick={() => setStep(2)}
                        className="w-full h-14 bg-linear-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-500/50 transition-all hover:shadow-xl hover:shadow-indigo-500/60 hover:scale-[1.02]"
                        size="lg"
                      >
                        Continue to Requirements
                        <ArrowRight className="ml-2 h-5 w-5" />
                      </Button>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="space-y-8">
                      <div>
                        <h2 className="mb-3 text-3xl font-black text-gray-900 tracking-tight">
                          Additional Requirements
                        </h2>
                        <p className="text-gray-600 text-lg">
                          Provide special instructions or upload files
                        </p>
                      </div>

                      <div className="space-y-6">
                        <div className="space-y-2">
                          <Label
                            htmlFor="description"
                            className="text-sm font-semibold text-gray-700"
                          >
                            Paper Instructions
                          </Label>
                          <textarea
                            id="description"
                            rows={10}
                            placeholder="Provide detailed instructions for your paper. Include any specific requirements, formatting guidelines, sources to use, etc."
                            value={orderData.description}
                            onChange={(e) =>
                              setOrderData({
                                ...orderData,
                                description: e.target.value,
                              })
                            }
                            className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 text-sm focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label className="text-sm font-semibold text-gray-700">
                            Upload Files (Optional)
                          </Label>
                          <div className="mt-2 flex justify-center rounded-2xl border-2 border-dashed border-gray-300 px-6 py-12 hover:border-indigo-400 hover:bg-indigo-50/50 transition-all cursor-pointer group">
                            <div className="text-center">
                              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br from-indigo-500 to-purple-500 shadow-lg group-hover:scale-110 transition-transform">
                                <Upload className="h-8 w-8 text-white" />
                              </div>
                              <div className="mt-4 flex text-sm text-gray-600">
                                <label
                                  htmlFor="file-upload"
                                  className="relative cursor-pointer rounded-md font-bold text-indigo-600 hover:text-indigo-500"
                                >
                                  <span>Upload files</span>
                                  <input
                                    id="file-upload"
                                    name="file-upload"
                                    type="file"
                                    className="sr-only"
                                    multiple
                                  />
                                </label>
                                <p className="pl-1">or drag and drop</p>
                              </div>
                              <p className="text-xs text-gray-500 mt-2 font-medium">
                                PDF, DOC, DOCX up to 10MB
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-4">
                        <Button
                          variant="outline"
                          onClick={() => setStep(1)}
                          className="flex-1 h-14 rounded-xl border-2 font-bold hover:bg-gray-50 hover:scale-[1.02] transition-all"
                          size="lg"
                        >
                          Back
                        </Button>
                        <Button
                          onClick={() => setStep(3)}
                          className="flex-1 h-14 bg-linear-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-500/50 transition-all hover:shadow-xl hover:shadow-indigo-500/60 hover:scale-[1.02]"
                          size="lg"
                        >
                          Review Order
                          <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                      </div>
                    </div>
                  )}

                  {step === 3 && (
                    <div className="space-y-8">
                      <div>
                        <h2 className="mb-3 text-3xl font-black text-gray-900 tracking-tight">
                          Review Your Order
                        </h2>
                        <p className="text-gray-600 text-lg">
                          Verify details before proceeding to payment
                        </p>
                      </div>

                      <div className="space-y-4 rounded-2xl bg-linear-to-br from-gray-50 to-indigo-50/30 p-8 border border-gray-200">
                        <div className="flex justify-between items-center py-3 border-b border-gray-200">
                          <span className="text-gray-600 font-medium">
                            Academic Level:
                          </span>
                          <span className="font-bold text-gray-900 capitalize">
                            {orderData.academicLevel?.replace("-", " ")}
                          </span>
                        </div>
                        <div className="flex justify-between items-center py-3 border-b border-gray-200">
                          <span className="text-gray-600 font-medium">
                            Paper Type:
                          </span>
                          <span className="font-bold text-gray-900 capitalize">
                            {orderData.paperType?.replace("-", " ")}
                          </span>
                        </div>
                        <div className="flex justify-between items-center py-3 border-b border-gray-200">
                          <span className="text-gray-600 font-medium">
                            Subject:
                          </span>
                          <span className="font-bold text-gray-900">
                            {orderData.subject}
                          </span>
                        </div>
                        <div className="flex justify-between items-center py-3 border-b border-gray-200">
                          <span className="text-gray-600 font-medium">
                            Topic:
                          </span>
                          <span className="font-bold text-gray-900">
                            {orderData.topic}
                          </span>
                        </div>
                        <div className="flex justify-between items-center py-3 border-b border-gray-200">
                          <span className="text-gray-600 font-medium">
                            Pages:
                          </span>
                          <span className="font-bold text-gray-900">
                            {orderData.pages}
                          </span>
                        </div>
                        <div className="flex justify-between items-center py-3">
                          <span className="text-gray-600 font-medium">
                            Deadline:
                          </span>
                          <span className="font-bold text-gray-900">
                            {orderData.deadline
                              ? new Date(orderData.deadline).toLocaleString()
                              : "Not set"}
                          </span>
                        </div>
                      </div>

                      <div className="flex gap-4">
                        <Button
                          variant="outline"
                          onClick={() => setStep(2)}
                          className="flex-1 h-14 rounded-xl border-2 font-bold hover:bg-gray-50 hover:scale-[1.02] transition-all"
                          size="lg"
                        >
                          Back
                        </Button>
                        <Button
                          onClick={() => console.log("Proceed to payment")}
                          className="flex-1 h-14 bg-linear-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold rounded-xl shadow-lg shadow-green-500/50 transition-all hover:shadow-xl hover:shadow-green-500/60 hover:scale-[1.02]"
                          size="lg"
                        >
                          Proceed to Payment
                          <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Enhanced Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-8 space-y-6">
                {/* Price Summary */}
                <Card className="border-0 shadow-2xl shadow-indigo-500/20 rounded-3xl overflow-hidden">
                  <div className="h-2 bg-linear-to-r from-indigo-600 to-purple-600" />
                  <CardContent className="p-6">
                    <div className="flex items-center gap-2 mb-5">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-indigo-600 to-purple-600 shadow-lg">
                        <DollarSign className="h-5 w-5 text-white" />
                      </div>
                      <h3 className="text-xl font-black text-gray-900">
                        Order Summary
                      </h3>
                    </div>
                    <div className="space-y-4">
                      <div className="flex justify-between text-sm py-2">
                        <span className="text-gray-600 font-medium">
                          Price per page:
                        </span>
                        <span className="font-bold text-gray-900">
                          $
                          {orderData.academicLevel === "high-school"
                            ? 12
                            : orderData.academicLevel === "undergraduate"
                            ? 18
                            : 25}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm py-2">
                        <span className="text-gray-600 font-medium">
                          Number of pages:
                        </span>
                        <span className="font-bold text-gray-900">
                          {orderData.pages || 1}
                        </span>
                      </div>
                      <div className="border-t-2 border-gray-200 pt-4 mt-4">
                        <div className="flex justify-between items-center">
                          <span className="text-lg font-bold text-gray-900">
                            Total:
                          </span>
                          <div className="text-right">
                            <div className="text-3xl font-black bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                              ${calculatePrice()}
                            </div>
                            <div className="text-xs text-gray-500 font-medium">
                              USD
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Features */}
                <Card className="border-0 shadow-xl rounded-3xl overflow-hidden">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-2 mb-5">
                      <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                      <h3 className="text-xl font-black text-gray-900">
                        What's Included
                      </h3>
                    </div>
                    <div className="space-y-4">
                      {features.map((feature, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors group"
                        >
                          <div
                            className={`flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br ${feature.color} shadow-lg group-hover:scale-110 transition-transform`}
                          >
                            <feature.icon className="h-5 w-5 text-white" />
                          </div>
                          <span className="text-sm font-bold text-gray-700">
                            {feature.text}
                          </span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Support Info */}
                <Card className="border-0 shadow-xl rounded-3xl overflow-hidden bg-linear-to-br from-purple-50 via-white to-indigo-50">
                  <CardContent className="p-6">
                    <div className="text-center">
                      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br from-purple-600 to-pink-600 shadow-lg">
                        <GraduationCap className="h-8 w-8 text-white" />
                      </div>
                      <h4 className="mb-2 font-black text-gray-900 text-lg">
                        Need Help?
                      </h4>
                      <p className="mb-5 text-sm text-gray-600 font-medium">
                        Our support team is available 24/7 to assist you
                      </p>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => (window.location.href = "/contact")}
                        className="w-full h-11 rounded-xl border-2 border-purple-200 font-bold hover:bg-purple-50 hover:border-purple-300 hover:scale-[1.02] transition-all"
                      >
                        Contact Support
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default OrderPage;
