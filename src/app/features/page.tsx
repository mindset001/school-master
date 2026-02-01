"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function Features() {
  const [scrollY, setScrollY] = useState(0);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    
    // Check saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    } else if (savedTheme === 'light') {
      setIsDarkMode(false);
      document.documentElement.classList.remove('dark');
    }
    // If no saved theme, default to light mode
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const features = [
    {
      icon: "👥",
      title: "Student & Staff Management",
      description: "Comprehensive database for managing all student and staff information in one centralized system.",
      benefits: [
        "Complete student profiles with photos and documents",
        "Staff directory with roles and permissions",
        "Batch enrollment and bulk operations",
        "Custom fields for specific school needs",
        "Advanced search and filtering",
      ],
      highlight: "Manage 1000+ profiles effortlessly"
    },
    {
      icon: "✅",
      title: "Attendance Tracking",
      description: "Real-time attendance monitoring with automated alerts and detailed reporting capabilities.",
      benefits: [
        "One-click daily attendance marking",
        "Automatic parent notifications for absences",
        "Biometric and RFID integration",
        "Late arrival and early departure tracking",
        "Attendance analytics and trends",
      ],
      highlight: "Save 2+ hours daily on attendance"
    },
    {
      icon: "📊",
      title: "Results & Reports",
      description: "Streamlined grading system with comprehensive report card generation and academic analytics.",
      benefits: [
        "Flexible grading schemes (percentage, GPA, letter grades)",
        "Automated report card generation",
        "Progress tracking and trend analysis",
        "Exam scheduling and management",
        "Parent-accessible online results",
      ],
      highlight: "Generate reports in seconds, not hours"
    },
    {
      icon: "📱",
      title: "Parent Portal",
      description: "Dedicated mobile and web portal connecting parents with their child's education journey.",
      benefits: [
        "Real-time updates on student progress",
        "Direct messaging with teachers",
        "Fee payment and transaction history",
        "Event calendar and notifications",
        "Homework and assignment tracking",
      ],
      highlight: "98% parent engagement rate"
    },
    {
      icon: "📅",
      title: "Timetable Management",
      description: "Smart scheduling system for creating conflict-free timetables with automatic optimization.",
      benefits: [
        "Drag-and-drop timetable builder",
        "Automatic conflict detection",
        "Teacher and room availability tracking",
        "Class substitution management",
        "Mobile-accessible schedules for all users",
      ],
      highlight: "Create timetables in minutes"
    },
    {
      icon: "🔒",
      title: "Secure Cloud-Based System",
      description: "Enterprise-grade security with automatic backups and 99.9% uptime guarantee.",
      benefits: [
        "256-bit SSL encryption",
        "Daily automatic backups",
        "Role-based access control",
        "GDPR and data protection compliant",
        "SOC 2 Type II certified infrastructure",
      ],
      highlight: "Bank-level security for your data"
    },
    {
      icon: "💻",
      title: "Mobile & Desktop Friendly",
      description: "Fully responsive design that works seamlessly across all devices and platforms.",
      benefits: [
        "Native iOS and Android apps",
        "Progressive web app (PWA) technology",
        "Offline mode for critical features",
        "Touch-optimized interface",
        "Works on tablets, phones, and computers",
      ],
      highlight: "Access anywhere, anytime"
    },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-md z-50 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">S</span>
              </div>
              <span className="text-xl font-bold text-gray-900 dark:text-white">SchoolMaster</span>
            </Link>
            <div className="hidden md:flex items-center gap-8">
              <Link href="/features" className="text-gray-700 dark:text-blue-400 font-medium">Features</Link>
              <Link href="/how-it-works" className="text-gray-800 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">How It Works</Link>
              <Link href="/pricing" className="text-gray-800 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Pricing</Link>
              <Link href="/about" className="text-gray-800 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">About</Link>
              <button
                onClick={() => {
                  const newMode = !isDarkMode;
                  setIsDarkMode(newMode);
                  if (newMode) {
                    document.documentElement.classList.add('dark');
                    localStorage.setItem('theme', 'dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                    localStorage.setItem('theme', 'light');
                  }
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
              <Link href="/contact" className="px-5 py-2 bg-gradient-to-r from-blue-600 to-blue-600 text-white rounded-full hover:from-blue-600 hover:to-blue-700 transition-all font-medium shadow-lg shadow-blue-500/30">Book a Demo</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Animated gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 dark:from-slate-900 dark:via-indigo-900/20 dark:to-purple-900/20">
          <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        </div>
        
        {/* Floating orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-400 rounded-full blur-3xl opacity-20 animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-400 rounded-full blur-3xl opacity-20 animate-float" style={{ animationDelay: "2s" }} />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-pink-400 rounded-full blur-3xl opacity-10 animate-pulse" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center animate-fade-in">
            <div className="inline-block px-5 py-2 bg-gradient-to-r from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 border border-indigo-200 dark:border-indigo-800 rounded-full text-sm font-semibold mb-6 hover:scale-105 transition-transform duration-300">
              <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">✨ Powerful Features for Modern Schools</span>
            </div>
            <h1 className="text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
              Everything You Need to<br />
              <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent animate-gradient">Run Your School</span>
            </h1>
            <p className="text-xl lg:text-2xl text-gray-800 dark:text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed">
              From student management to parent communication, our comprehensive suite of features is designed to simplify school operations and enhance the educational experience.
            </p>
            
            {/* Feature highlights */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {[
                { icon: "⚡", text: "Lightning Fast" },
                { icon: "🔒", text: "Bank-Level Security" },
                { icon: "📱", text: "Mobile Ready" },
                { icon: "🌍", text: "Used in 20+ Countries" },
              ].map((item, i) => (
                <div key={i} className="px-5 py-3 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-full border border-slate-200 dark:border-slate-700 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 animate-scale-in" style={{ animationDelay: `${i * 100}ms` }}>
                  <span className="text-2xl mr-2">{item.icon}</span>
                  <span className="font-semibold text-gray-900 dark:text-white">{item.text}</span>
                </div>
              ))}
            </div>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-in" style={{ animationDelay: "400ms" }}>
              <Link href="/contact" className="group px-10 py-5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 font-bold text-lg shadow-2xl shadow-indigo-500/50 hover:shadow-indigo-600/60 hover:scale-105 transform relative overflow-hidden">
                <span className="relative z-10">Start Free Trial</span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Link>
              <Link href="#features" className="px-10 py-5 bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 rounded-full hover:bg-white dark:hover:bg-slate-700 transition-all duration-300 font-bold text-lg shadow-xl hover:shadow-2xl hover:scale-105 transform border-2 border-indigo-200 dark:border-indigo-800">
                Explore Features →
              </Link>
            </div>
          </div>
          
          {/* Floating feature cards preview */}
          <div className="relative mt-20 h-64">
            <div className="absolute top-0 left-1/4 transform -translate-x-1/2 animate-float">
              <div className="w-48 h-32 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl shadow-2xl p-6 backdrop-blur-sm">
                <div className="text-4xl mb-2">👥</div>
                <div className="text-white font-bold text-sm">Student Management</div>
              </div>
            </div>
            <div className="absolute top-10 right-1/4 transform translate-x-1/2 animate-float" style={{ animationDelay: "1s" }}>
              <div className="w-48 h-32 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl shadow-2xl p-6 backdrop-blur-sm">
                <div className="text-4xl mb-2">✅</div>
                <div className="text-white font-bold text-sm">Attendance Tracking</div>
              </div>
            </div>
            <div className="absolute top-5 left-1/2 transform -translate-x-1/2 animate-float" style={{ animationDelay: "2s" }}>
              <div className="w-48 h-32 bg-gradient-to-br from-pink-500 to-orange-500 rounded-2xl shadow-2xl p-6 backdrop-blur-sm">
                <div className="text-4xl mb-2">📊</div>
                <div className="text-white font-bold text-sm">Advanced Reports</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto space-y-24">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? "lg:grid-flow-dense" : ""
              }`}
            >
              {/* Feature Content */}
              <div className={index % 2 === 1 ? "lg:col-start-2" : ""}>
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-6xl">{feature.icon}</div>
                  <div className="px-4 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full text-sm font-medium">
                    {feature.highlight}
                  </div>
                </div>
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                  {feature.title}
                </h2>
                <p className="text-lg text-gray-800 dark:text-gray-300 mb-6">
                  {feature.description}
                </p>
                <ul className="space-y-3">
                  {feature.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <svg
                        className="w-6 h-6 text-blue-500 flex-shrink-0 mt-0.5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span className="text-gray-700 dark:text-gray-300">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Feature Visual */}
              <div className={index % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}>
                <div className="aspect-square bg-gradient-to-br from-blue-400 to-blue-600 rounded-3xl shadow-2xl shadow-blue-500/30 flex items-center justify-center p-8">
                  <div className="text-white text-center">
                    <div className="text-8xl mb-4">{feature.icon}</div>
                    <div className="text-2xl font-bold mb-2">{feature.title}</div>
                    <div className="text-blue-100">Interactive Preview</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Additional Features */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Plus Many More Features
            </h2>
            <p className="text-xl text-gray-800 dark:text-gray-300">
              Built to handle all aspects of school management
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: "💰", title: "Fee Management", desc: "Automated billing & payments" },
              { icon: "📚", title: "Library System", desc: "Digital book tracking" },
              { icon: "🚌", title: "Transport", desc: "Route & GPS tracking" },
              { icon: "💬", title: "Messaging", desc: "Internal communication" },
              { icon: "📄", title: "Document Manager", desc: "Digital file storage" },
              { icon: "🎯", title: "Assignments", desc: "Homework management" },
              { icon: "📸", title: "Photo Gallery", desc: "Event documentation" },
              { icon: "🏥", title: "Health Records", desc: "Medical information tracking" },
              { icon: "🎓", title: "Alumni Management", desc: "Graduate tracking" },
              { icon: "📈", title: "Analytics Dashboard", desc: "Real-time insights" },
              { icon: "🔔", title: "Notifications", desc: "Multi-channel alerts" },
              { icon: "🌐", title: "Multi-Language", desc: "Global accessibility" },
            ].map((item, i) => (
              <div
                key={i}
                className="p-6 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-500 transition-all group"
              >
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-800 dark:text-gray-300">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Integration Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Seamless Integrations
          </h2>
          <p className="text-xl text-gray-800 dark:text-gray-300 mb-12 max-w-3xl mx-auto">
            Connect SchoolMaster with your favorite tools and services
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {["Google Classroom", "Microsoft Teams", "Zoom", "Payment Gateways", "SMS Providers", "Email Services", "Accounting Software", "Biometric Devices"].map((integration, i) => (
              <div
                key={i}
                className="p-6 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-500 transition-all"
              >
                <div className="text-3xl mb-2">🔗</div>
                <div className="text-sm font-medium text-gray-900 dark:text-white">
                  {integration}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Experience These Features?
          </h2>
          <p className="text-xl text-blue-50 mb-8">
            See how SchoolMaster can transform your school operations
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="px-8 py-4 bg-white text-blue-600 rounded-full hover:bg-blue-100 transition-all font-semibold text-lg shadow-xl"
            >
              Start Free Trial
            </Link>
            <Link
              href="/contact"
              className="px-8 py-4 bg-transparent text-white border-2 border-white rounded-full hover:bg-white hover:text-blue-600 transition-all font-semibold text-lg"
            >
              Schedule a Demo
            </Link>
          </div>
          <p className="text-blue-50 mt-6 text-sm">
            ✓ All features included  ✓ No credit card required  ✓ 14-day free trial
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 dark:bg-black text-gray-400 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">S</span>
                </div>
                <span className="text-xl font-bold text-white">SchoolMaster</span>
              </div>
              <p className="text-sm">
                Empowering schools with modern management solutions.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/features" className="hover:text-blue-400">Features</Link></li>
                <li><Link href="/pricing" className="hover:text-blue-400">Pricing</Link></li>
                <li><Link href="/how-it-works" className="hover:text-blue-400">How It Works</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/about" className="hover:text-blue-400">About Us</Link></li>
                <li><Link href="/contact" className="hover:text-blue-400">Contact</Link></li>
                <li><Link href="/faq" className="hover:text-blue-400">FAQ</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="#" className="hover:text-blue-400">Privacy Policy</Link></li>
                <li><Link href="#" className="hover:text-blue-400">Terms of Service</Link></li>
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
