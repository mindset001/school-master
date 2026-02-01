"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function Home() {
  const [scrollY, setScrollY] = useState(0);
  const [activeFeature, setActiveFeature] = useState(0);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    
    // Ensure light mode by default
    document.documentElement.classList.remove('dark');
    setIsDarkMode(false);
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % 4);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 -right-20 w-96 h-96 bg-gray-200 dark:bg-gray-900/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-gray-200 dark:bg-gray-900/20 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-gray-200 dark:bg-gray-900/20 rounded-full blur-3xl animate-pulse delay-2000" />
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrollY > 20 
          ? "bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl shadow-lg border-b border-slate-200 dark:border-slate-700" 
          : "bg-transparent"
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 via-blue-600 to-blue-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <span className="text-white font-bold text-xl">S</span>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-blue-600 bg-clip-text text-transparent">SchoolMaster</span>
            </Link>
            <div className="hidden md:flex items-center gap-8">
              <Link href="/features" className="text-gray-800 dark:text-gray-300 hover:text-blue-600 dark:hover:text-gray-400 transition-all font-medium relative group">
                Features
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300" />
              </Link>
              <Link href="/how-it-works" className="text-gray-800 dark:text-gray-300 hover:text-blue-600 dark:hover:text-gray-400 transition-all font-medium relative group">
                How It Works
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300" />
              </Link>
              <Link href="/pricing" className="text-gray-800 dark:text-gray-300 hover:text-blue-600 dark:hover:text-gray-400 transition-all font-medium relative group">
                Pricing
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300" />
              </Link>
              <Link href="/about" className="text-gray-800 dark:text-gray-300 hover:text-blue-600 dark:hover:text-gray-400 transition-all font-medium relative group">
                About
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300" />
              </Link>
              <button
                onClick={() => {
                  setIsDarkMode(!isDarkMode);
                  document.documentElement.classList.toggle('dark');
                }}
                className="p-2.5 rounded-full bg-blue-100 dark:bg-slate-800 hover:bg-blue-200 dark:hover:bg-slate-700 transition-all duration-300 hover:scale-110 transform"
                aria-label="Toggle dark mode"
              >
                {isDarkMode ? (
                  <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5 text-blue-700" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                  </svg>
                )}
              </button>
              <Link href="/contact" className="px-6 py-2.5 bg-gradient-to-r from-blue-600 via-blue-600 to-blue-600 text-white rounded-full hover:shadow-xl hover:shadow-blue-500/50 transition-all duration-300 font-semibold hover:scale-105 transform">
                Book a Demo
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto w-full relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fade-in">
              <div className="inline-block px-5 py-2 bg-gradient-to-r from-blue-50 to-blue-100 dark:from-gray-900/30 dark:to-gray-900/30 border border-slate-200 dark:border-blue-800 rounded-full text-sm font-semibold animate-bounce-slow">
                <span className="bg-gradient-to-r from-blue-600 to-blue-600 bg-clip-text text-transparent">✨ Trusted by 500+ Schools Worldwide</span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-extrabold text-gray-900 dark:text-white leading-tight">
                Simplify School Management in
                <span className="block mt-2 bg-gradient-to-r from-blue-600 via-gray-600 to-blue-600 bg-clip-text text-transparent animate-gradient"> One Platform</span>
              </h1>
              <p className="text-xl text-gray-800 dark:text-gray-300 leading-relaxed">
                From attendance tracking to parent communication, streamline every aspect of your school operations with our all-in-one management system.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact" className="group px-8 py-4 bg-gradient-to-r from-blue-600 via-blue-600 to-blue-600 text-white rounded-full hover:shadow-2xl hover:shadow-blue-500/50 transition-all duration-300 font-bold text-lg text-center relative overflow-hidden">
                  <span className="relative z-10">Get Started Free</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-gray-600 to-blue-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </Link>
                <Link href="/contact" className="group px-8 py-4 bg-white dark:bg-slate-800 text-gray-900 dark:text-white border-2 border-slate-200 dark:border-blue-700 rounded-full hover:border-gray-500 dark:hover:border-gray-500 hover:shadow-xl transition-all duration-300 font-bold text-lg text-center relative overflow-hidden">
                  <span className="relative z-10">Book a Demo</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-white to-white dark:from-gray-900/20 dark:to-gray-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </Link>
              </div>
              <div className="flex items-center gap-8 pt-4">
                {[
                  { num: "500+", label: "Schools" },
                  { num: "50K+", label: "Students" },
                  { num: "98%", label: "Satisfaction" }
                ].map((stat, i) => (
                  <div key={i} className="group cursor-pointer">
                    <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-blue-600 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">{stat.num}</div>
                    <div className="text-sm text-gray-800 dark:text-gray-400">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative animate-float">
              {/* Floating Dashboard Illustration */}
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-blue-600 rounded-3xl blur-2xl opacity-30 animate-pulse" />
                <div className="relative bg-gradient-to-br from-blue-600 via-blue-600 to-blue-600 rounded-3xl shadow-2xl p-8 border border-white/20">
                  <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-white/20 rounded-xl animate-pulse" />
                      <div className="space-y-2 flex-1">
                        <div className="h-3 bg-white/30 rounded w-3/4 animate-pulse" />
                        <div className="h-2 bg-white/20 rounded w-1/2 animate-pulse delay-100" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mt-6">
                      {[1, 2, 3, 4].map((i) => (
                        <div key={i} className={`bg-white/10 rounded-xl p-4 hover:bg-white/20 transition-all duration-300 cursor-pointer ${activeFeature === i - 1 ? 'ring-2 ring-white/50 scale-105' : ''}`}>
                          <div className="w-8 h-8 bg-white/20 rounded-lg mb-2" />
                          <div className="h-2 bg-white/30 rounded w-full mb-1" />
                          <div className="h-2 bg-white/20 rounded w-2/3" />
                        </div>
                      ))}
                    </div>
                    <div className="mt-6 space-y-2">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="flex items-center gap-3 bg-white/10 rounded-lg p-3 animate-slide-in" style={{ animationDelay: `${i * 100}ms` }}>
                          <div className="w-8 h-8 bg-white/20 rounded-full" />
                          <div className="flex-1 space-y-1">
                            <div className="h-2 bg-white/30 rounded w-3/4" />
                            <div className="h-1.5 bg-white/20 rounded w-1/2" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              {/* Floating Elements */}
              <div className="absolute -top-6 -right-6 w-20 h-20 bg-yellow-400 rounded-full flex items-center justify-center text-3xl animate-bounce-slow shadow-xl">📚</div>
              <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-green-400 rounded-full flex items-center justify-center text-2xl animate-bounce-slow delay-500 shadow-xl">✓</div>
              <div className="absolute top-1/3 -right-10 w-14 h-14 bg-pink-400 rounded-full flex items-center justify-center text-2xl animate-bounce-slow delay-1000 shadow-xl">⭐</div>
            </div>
          </div>
        </div>
      </section>

      {/* Problems Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-white dark:from-slate-900 dark:to-slate-800">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16 animate-fade-in">
            <div className="inline-block px-5 py-2 bg-red-100 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-full text-sm font-semibold mb-4">
              <span className="text-red-600 dark:text-red-400">Common Pain Points</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Struggling with School Management?
            </h2>
            <p className="text-xl text-gray-800 dark:text-gray-300 max-w-3xl mx-auto">
              We understand the daily challenges schools face. Let us help you overcome them.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: "📋", title: "Manual Processes", desc: "Spending hours on paperwork and data entry instead of focusing on education", color: "from-red-400 to-rose-500" },
              { icon: "💬", title: "Poor Communication", desc: "Disconnected parents and delayed information sharing across the community", color: "from-blue-400 to-red-500" },
              { icon: "📊", title: "Scattered Data", desc: "Student information spread across multiple systems making reporting difficult", color: "from-amber-400 to-slate-500" },
            ].map((problem, i) => (
              <div key={i} className="group card-shine hover-lift animate-scale-in" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="relative p-8 bg-white dark:bg-slate-800 border-2 border-red-100 dark:border-red-900/30 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-red-100 to-transparent dark:from-red-900/20 rounded-full blur-3xl" />
                  <div className={`relative inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${problem.color} rounded-2xl text-3xl mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    {problem.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">{problem.title}</h3>
                  <p className="text-gray-800 dark:text-gray-300">{problem.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-white via-white to-white dark:from-slate-800 dark:via-slate-800 dark:to-slate-900">
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16 animate-fade-in">
            <div className="inline-block px-5 py-2 bg-gradient-to-r from-blue-50 to-blue-100 dark:from-gray-900/30 dark:to-gray-900/30 border border-slate-200 dark:border-blue-800 rounded-full text-sm font-semibold mb-4">
              <span className="bg-gradient-to-r from-blue-600 to-blue-600 bg-clip-text text-transparent">Transform Your School</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Transform Your School Operations
            </h2>
            <p className="text-xl text-gray-800 dark:text-gray-300 max-w-3xl mx-auto">
              Experience the benefits that 500+ schools are already enjoying
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: "⚡", title: "Save 10+ Hours Weekly", desc: "Automate repetitive tasks and free up your staff for what matters most", color: "from-yellow-400 to-slate-500" },
              { icon: "🤝", title: "Boost Parent Engagement", desc: "Keep parents informed with real-time updates and seamless communication", color: "from-blue-400 to-slate-500" },
              { icon: "📈", title: "Data-Driven Decisions", desc: "Access powerful insights and analytics to improve student outcomes", color: "from-green-400 to-slate-500" },
            ].map((benefit, i) => (
              <div key={i} className="group card-shine hover-lift animate-scale-in" style={{ animationDelay: `${i * 150}ms` }}>
                <div className="relative h-full p-8 bg-white dark:bg-slate-800 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-slate-200 dark:border-slate-700 overflow-hidden">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-blue-50 to-transparent dark:from-gray-900/20 rounded-full blur-3xl" />
                  <div className={`relative inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br ${benefit.color} rounded-2xl text-4xl mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-xl`}>
                    {benefit.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{benefit.title}</h3>
                  <p className="text-gray-800 dark:text-gray-300 leading-relaxed">{benefit.desc}</p>
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 to-slate-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Overview */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16 animate-fade-in">
            <div className="inline-block px-5 py-2 bg-gradient-to-r from-blue-50 to-blue-100 dark:from-gray-900/30 dark:to-gray-900/30 border border-slate-200 dark:border-blue-800 rounded-full text-sm font-semibold mb-4">
              <span className="bg-gradient-to-r from-blue-600 to-blue-600 bg-clip-text text-transparent">Complete Feature Set</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Everything You Need in One Place
            </h2>
            <p className="text-xl text-gray-800 dark:text-gray-300 max-w-3xl mx-auto">
              Powerful features designed for modern schools
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: "✅", title: "Attendance Tracking", desc: "Real-time attendance with automated alerts", gradient: "from-green-400 to-slate-500" },
              { icon: "📝", title: "Grade Management", desc: "Streamlined grading and report cards", gradient: "from-blue-400 to-slate-500" },
              { icon: "💰", title: "Fee Management", desc: "Automated billing and payment tracking", gradient: "from-yellow-400 to-slate-500" },
              { icon: "📱", title: "Parent Portal", desc: "Mobile app for parents and students", gradient: "from-blue-400 to-rose-500" },
              { icon: "📅", title: "Timetable", desc: "Smart scheduling and calendar management", gradient: "from-blue-400 to-slate-500" },
              { icon: "📚", title: "Library System", desc: "Digital library and book tracking", gradient: "from-blue-400 to-slate-500" },
              { icon: "🚌", title: "Transport Management", desc: "Route planning and GPS tracking", gradient: "from-blue-400 to-green-500" },
              { icon: "👥", title: "HR Management", desc: "Staff records and payroll integration", gradient: "from-red-400 to-slate-500" },
            ].map((feature, i) => (
              <div key={i} className="group card-shine">
                <div className="relative p-6 bg-gradient-to-br from-white to-white dark:from-slate-800 dark:to-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-xl hover:border-gray-500 dark:hover:border-gray-500 transition-all duration-300 hover:shadow-xl h-full">
                  <div className={`inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br ${feature.gradient} rounded-xl text-3xl mb-4 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 shadow-lg`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-800 dark:text-gray-300">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/features" className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-slate-500 text-white rounded-full hover:shadow-2xl hover:shadow-blue-500/50 transition-all duration-300 font-bold text-lg group">
              View All Features
              <span className="group-hover:translate-x-2 transition-transform duration-300">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Screenshots Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-white dark:from-slate-800 dark:to-slate-900">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16 animate-fade-in">
            <div className="inline-block px-5 py-2 bg-gradient-to-r from-blue-50 to-blue-100 dark:from-gray-900/30 dark:to-gray-900/30 border border-slate-200 dark:border-blue-800 rounded-full text-sm font-semibold mb-4">
              <span className="bg-gradient-to-r from-blue-600 to-blue-600 bg-clip-text text-transparent">Platform Preview</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              See SchoolMaster in Action
            </h2>
            <p className="text-xl text-gray-800 dark:text-gray-300">
              Intuitive interface designed for educators
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { title: "Dashboard Overview", desc: "Monitor key metrics at a glance", icon: "📊", gradient: "from-blue-600 to-blue-600" },
              { title: "Student Profiles", desc: "Complete student information hub", icon: "👨‍🎓", gradient: "from-blue-600 to-blue-600" },
              { title: "Communication Center", desc: "Instant messaging and announcements", icon: "💬", gradient: "from-green-500 to-blue-600" },
              { title: "Analytics & Reports", desc: "Comprehensive data visualization", icon: "📈", gradient: "from-blue-600 to-red-600" },
            ].map((screen, i) => (
              <div key={i} className="group card-shine hover-lift animate-scale-in" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl overflow-hidden border border-slate-200 dark:border-slate-700">
                  <div className={`aspect-video bg-gradient-to-br ${screen.gradient} flex items-center justify-center relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-white/10 backdrop-blur-sm" />
                    <div className="text-white text-center p-8 relative z-10">
                      <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">{screen.icon}</div>
                      <div className="text-2xl font-bold">{screen.title}</div>
                    </div>
                    {/* Animated dots */}
                    <div className="absolute top-4 left-4 flex gap-2">
                      <div className="w-3 h-3 bg-white/50 rounded-full animate-pulse" />
                      <div className="w-3 h-3 bg-white/50 rounded-full animate-pulse delay-100" />
                      <div className="w-3 h-3 bg-white/50 rounded-full animate-pulse delay-200" />
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{screen.title}</h3>
                    <p className="text-gray-800 dark:text-gray-300">{screen.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16 animate-fade-in">
            <div className="inline-block px-5 py-2 bg-gradient-to-r from-yellow-100 to-blue-100 dark:from-yellow-900/30 dark:to-gray-900/30 border border-yellow-200 dark:border-yellow-800 rounded-full text-sm font-semibold mb-4">
              <span className="bg-gradient-to-r from-yellow-600 to-blue-600 bg-clip-text text-transparent">⭐ Testimonials</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Loved by Schools Worldwide
            </h2>
            <p className="text-xl text-gray-800 dark:text-gray-300">
              See what educators are saying about SchoolMaster
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote: "SchoolMaster has transformed how we operate. We've saved countless hours on admin work and parents love the real-time updates.",
                author: "Sarah Johnson",
                role: "Principal, Greenwood High School",
                rating: 5,
                avatar: "👩‍💼"
              },
              {
                quote: "The best investment we've made for our school. The system is intuitive, and the support team is incredible. Highly recommended!",
                author: "Michael Chen",
                role: "Administrator, St. Mary's Academy",
                rating: 5,
                avatar: "👨‍💼"
              },
              {
                quote: "Finally, all our school data in one place! The reporting features have made our accreditation process so much smoother.",
                author: "Emily Rodriguez",
                role: "Director, Sunrise International School",
                rating: 5,
                avatar: "👩‍🏫"
              },
            ].map((testimonial, i) => (
              <div key={i} className="group card-shine hover-lift animate-scale-in" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="relative h-full p-8 bg-gradient-to-br from-white to-white dark:from-gray-900/10 dark:to-gray-900/10 rounded-2xl border border-slate-200 dark:border-gray-900/30 shadow-lg">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, j) => (
                      <span key={j} className="text-yellow-400 text-2xl group-hover:scale-110 transition-transform duration-300" style={{ transitionDelay: `${j * 50}ms` }}>★</span>
                    ))}
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 mb-6 italic leading-relaxed text-lg">&quot;{testimonial.quote}&quot;</p>
                  <div className="flex items-center gap-4 mt-auto">
                    <div className="w-14 h-14 bg-gradient-to-br from-blue-400 to-slate-500 rounded-full flex items-center justify-center text-2xl shadow-lg">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <div className="font-bold text-gray-900 dark:text-white text-lg">{testimonial.author}</div>
                      <div className="text-sm text-gray-800 dark:text-gray-400">{testimonial.role}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-600 via-gray-600 to-blue-700 overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-96 h-96 bg-slate-500 rounded-full blur-3xl opacity-20 animate-pulse" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-slate-500 rounded-full blur-3xl opacity-20 animate-pulse delay-1000" />
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 animate-fade-in">
            Ready to Transform Your School?
          </h2>
          <p className="text-xl text-gray-100 mb-10 animate-fade-in">
            Join 500+ schools already using SchoolMaster to streamline their operations
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Link href="/contact" className="group px-10 py-5 bg-white text-blue-600 rounded-full hover:bg-white transition-all duration-300 font-bold text-lg shadow-2xl hover:shadow-white/50 hover:scale-105 transform relative overflow-hidden">
              <span className="relative z-10">Start Free Trial</span>
              <div className="absolute inset-0 bg-gradient-to-r from-white to-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </Link>
            <Link href="/contact" className="group px-10 py-5 bg-transparent text-white border-2 border-white rounded-full hover:bg-white hover:text-blue-600 transition-all duration-300 font-bold text-lg hover:scale-105 transform">
              Schedule a Demo
            </Link>
          </div>
          <div className="flex items-center justify-center gap-8 text-gray-100 animate-fade-in">
            <div className="flex items-center gap-2">
              <span className="text-2xl">✓</span>
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">✓</span>
              <span>14-day free trial</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">✓</span>
              <span>Setup in minutes</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 dark:bg-black text-gray-400 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4 group">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 via-blue-600 to-blue-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <span className="text-white font-bold text-xl">S</span>
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-blue-400 bg-clip-text text-transparent">SchoolMaster</span>
              </div>
              <p className="text-sm">
                Empowering schools with modern management solutions.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/features" className="hover:text-gray-400 transition-colors">Features</Link></li>
                <li><Link href="/pricing" className="hover:text-gray-400 transition-colors">Pricing</Link></li>
                <li><Link href="/how-it-works" className="hover:text-gray-400 transition-colors">How It Works</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/about" className="hover:text-gray-400 transition-colors">About Us</Link></li>
                <li><Link href="/contact" className="hover:text-gray-400 transition-colors">Contact</Link></li>
                <li><Link href="/faq" className="hover:text-gray-400 transition-colors">FAQ</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="#" className="hover:text-gray-400 transition-colors">Privacy Policy</Link></li>
                <li><Link href="#" className="hover:text-gray-400 transition-colors">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-blue-800 pt-8 text-center text-sm">
            <p>&copy; 2026 SchoolMaster. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
