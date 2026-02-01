"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function HowItWorks() {
  const [scrollY, setScrollY] = useState(0);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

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
      setActiveStep((prev) => (prev + 1) % 4);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const steps = [
    {
      number: "01",
      title: "Sign Up & Set Up",
      description: "Create your account in minutes. Add your school information, customize settings, and invite your team members.",
      icon: "🚀",
      details: [
        "Quick 5-minute setup process",
        "Import existing student data via CSV",
        "Customize for your school's needs",
        "Invite unlimited staff members"
      ],
      color: "from-blue-500 to-cyan-500"
    },
    {
      number: "02",
      title: "Add Your Data",
      description: "Import students, staff, and courses. Upload documents, set up class schedules, and configure your academic calendar.",
      icon: "📊",
      details: [
        "Bulk import from spreadsheets",
        "Automated data validation",
        "Smart duplicate detection",
        "Secure data migration assistance"
      ],
      color: "from-cyan-500 to-teal-500"
    },
    {
      number: "03",
      title: "Train Your Team",
      description: "Get your staff up to speed with our intuitive interface. We provide training resources and dedicated support.",
      icon: "👥",
      details: [
        "Interactive video tutorials",
        "Live onboarding sessions",
        "Comprehensive documentation",
        "Dedicated support team"
      ],
      color: "from-teal-500 to-green-500"
    },
    {
      number: "04",
      title: "Go Live & Grow",
      description: "Launch your system and watch efficiency soar. Monitor progress with analytics and continuously optimize.",
      icon: "🎯",
      details: [
        "Smooth transition planning",
        "Real-time analytics dashboard",
        "Continuous feature updates",
        "Ongoing optimization support"
      ],
      color: "from-green-500 to-blue-500"
    }
  ];

  const features = [
    { icon: "⚡", title: "Quick Setup", desc: "Get started in under 30 minutes" },
    { icon: "📱", title: "Mobile Ready", desc: "Access from any device, anywhere" },
    { icon: "🔒", title: "Secure & Safe", desc: "Bank-level encryption & daily backups" },
    { icon: "🤝", title: "Expert Support", desc: "24/7 assistance when you need it" },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-md z-50 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">S</span>
              </div>
              <span className="text-xl font-bold text-gray-900 dark:text-white">SchoolMaster</span>
            </Link>
            <div className="hidden md:flex items-center gap-8">
              <Link href="/features" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Features</Link>
              <Link href="/how-it-works" className="text-blue-600 dark:text-blue-400 font-medium">How It Works</Link>
              <Link href="/pricing" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Pricing</Link>
              <Link href="/about" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">About</Link>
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
              <Link href="/contact" className="px-5 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-full hover:from-blue-600 hover:to-blue-700 transition-all font-medium shadow-lg shadow-blue-500/30">Book a Demo</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Animated gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-cyan-50 dark:from-slate-900 dark:via-blue-900/20 dark:to-cyan-900/20">
          <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        </div>
        
        {/* Floating numbered circles */}
        <div className="absolute top-24 left-20 animate-float hidden lg:block">
          <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full shadow-2xl flex items-center justify-center text-white font-bold text-2xl">
            1
          </div>
        </div>
        <div className="absolute top-40 right-32 animate-float hidden lg:block" style={{ animationDelay: "1s" }}>
          <div className="w-24 h-24 bg-gradient-to-br from-cyan-400 to-teal-400 rounded-full shadow-2xl flex items-center justify-center text-white font-bold text-3xl">
            2
          </div>
        </div>
        <div className="absolute bottom-40 left-1/3 animate-float hidden lg:block" style={{ animationDelay: "2s" }}>
          <div className="w-20 h-20 bg-gradient-to-br from-teal-400 to-green-400 rounded-full shadow-2xl flex items-center justify-center text-white font-bold text-2xl">
            3
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="animate-fade-in">
            <div className="inline-block px-5 py-2 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/30 dark:to-cyan-900/30 border border-slate-200 dark:border-blue-800 rounded-full text-sm font-semibold mb-6 hover:scale-105 transition-transform duration-300">
              <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">📚 Simple 4-Step Process</span>
            </div>
            <h1 className="text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
              Get Started in<br />
              <span className="bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 bg-clip-text text-transparent animate-gradient">Minutes, Not Months</span>
            </h1>
            <p className="text-xl lg:text-2xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed">
              Our streamlined onboarding process gets your school up and running in no time. No technical expertise required.
            </p>
            
            {/* Quick stats */}
            <div className="flex flex-wrap justify-center gap-8 mb-12">
              {features.map((feature, i) => (
                <div key={i} className="px-6 py-3 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-full border border-slate-200 dark:border-slate-700 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 animate-scale-in" style={{ animationDelay: `${i * 100}ms` }}>
                  <span className="text-2xl mr-2">{feature.icon}</span>
                  <span className="font-semibold text-gray-900 dark:text-white text-sm">{feature.title}</span>
                </div>
              ))}
            </div>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-in" style={{ animationDelay: "400ms" }}>
              <Link href="/contact" className="group px-10 py-5 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-full hover:from-blue-700 hover:to-cyan-700 transition-all duration-300 font-bold text-lg shadow-2xl shadow-blue-500/50 hover:shadow-blue-600/60 hover:scale-105 transform relative overflow-hidden">
                <span className="relative z-10">Start Free Trial</span>
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-teal-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Link>
              <Link href="#steps" className="px-10 py-5 bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 rounded-full hover:bg-gray-50 dark:hover:bg-slate-700 transition-all duration-300 font-bold text-lg shadow-xl hover:shadow-2xl hover:scale-105 transform border-2 border-slate-200 dark:border-blue-800">
                See How It Works →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section id="steps" className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Your Journey to Success
            </h2>
            <p className="text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
              Follow our proven 4-step process to transform your school management
            </p>
          </div>

          <div className="space-y-24">
            {steps.map((step, index) => (
              <div
                key={index}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:grid-flow-dense" : ""
                }`}
              >
                {/* Step Content */}
                <div className={`${index % 2 === 1 ? "lg:col-start-2" : ""} animate-fade-in`}>
                  <div className="inline-block mb-4">
                    <div className={`text-6xl lg:text-8xl font-bold bg-gradient-to-r ${step.color} bg-clip-text text-transparent`}>
                      {step.number}
                    </div>
                  </div>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="text-5xl">{step.icon}</div>
                    <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white">
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-xl text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                    {step.description}
                  </p>
                  <ul className="space-y-3">
                    {step.details.map((detail, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <svg className="w-6 h-6 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span className="text-lg text-gray-700 dark:text-gray-300">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Step Illustration */}
                <div className={`${index % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""} relative`}>
                  <div className="relative group">
                    <div className={`absolute inset-0 bg-gradient-to-br ${step.color} rounded-3xl blur-2xl opacity-30 group-hover:opacity-50 transition-opacity duration-300`} />
                    <div className={`relative bg-gradient-to-br ${step.color} rounded-3xl shadow-2xl p-8 lg:p-12 transform transition-transform duration-300 group-hover:scale-105`}>
                      <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-8 space-y-6">
                        <div className="flex items-center justify-between">
                          <div className="text-6xl">{step.icon}</div>
                          <div className={`text-4xl font-bold text-white ${activeStep === index ? 'animate-pulse' : ''}`}>
                            {step.number}
                          </div>
                        </div>
                        {[1, 2, 3].map((i) => (
                          <div key={i} className="space-y-2">
                            <div className={`h-4 bg-white/30 rounded-full ${activeStep === index ? 'animate-pulse' : ''}`} style={{ width: `${Math.random() * 40 + 60}%` }} />
                            <div className="h-3 bg-white/20 rounded-full" style={{ width: `${Math.random() * 30 + 50}%` }} />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-white to-cyan-50 dark:from-slate-800 dark:via-slate-900 dark:to-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Typical Timeline
            </h2>
            <p className="text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
              Most schools are fully operational within 2 weeks
            </p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-blue-500 via-cyan-500 to-teal-500 hidden lg:block" />

            <div className="space-y-12">
              {[
                { day: "Day 1-2", title: "Setup & Configuration", desc: "Create account and customize settings" },
                { day: "Day 3-5", title: "Data Import", desc: "Upload students, staff, and courses" },
                { day: "Day 6-8", title: "Team Training", desc: "Onboard your staff with live sessions" },
                { day: "Day 9-14", title: "Go Live", desc: "Launch and start optimizing" },
              ].map((item, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8`}>
                  <div className={`flex-1 ${index % 2 === 0 ? 'lg:text-right' : 'lg:text-left'}`}>
                    <div className="inline-block px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full text-sm font-bold mb-2">
                      {item.day}
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{item.title}</h3>
                    <p className="text-gray-700 dark:text-gray-300">{item.desc}</p>
                  </div>
                  <div className="hidden lg:block w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full shadow-lg flex items-center justify-center text-white font-bold relative z-10">
                    {index + 1}
                  </div>
                  <div className="flex-1" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-600 via-cyan-600 to-teal-600 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500 rounded-full blur-3xl opacity-20 animate-pulse" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-500 rounded-full blur-3xl opacity-20 animate-pulse delay-1000" />
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 animate-fade-in">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-blue-100 mb-10 animate-fade-in">
            Join 500+ schools who've made the switch. Start your free trial today!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="group px-10 py-5 bg-white text-blue-600 rounded-full hover:bg-gray-50 transition-all duration-300 font-bold text-lg shadow-2xl hover:shadow-white/50 hover:scale-105 transform relative overflow-hidden">
              <span className="relative z-10">Start Free Trial</span>
            </Link>
            <Link href="/pricing" className="px-10 py-5 bg-white/10 backdrop-blur-sm text-white border-2 border-white/30 rounded-full hover:bg-white/20 transition-all duration-300 font-bold text-lg hover:scale-105 transform">
              View Pricing
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 dark:bg-black text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">SchoolMaster</h3>
              <p className="text-gray-400">Transforming education management, one school at a time.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/features" className="hover:text-white transition-colors">Features</Link></li>
                <li><Link href="/pricing" className="hover:text-white transition-colors">Pricing</Link></li>
                <li><Link href="/how-it-works" className="hover:text-white transition-colors">How It Works</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
                <li><Link href="/book-demo" className="hover:text-white transition-colors">Book Demo</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400">
                <li>demo@schoolmaster.com</li>
                <li>+1 (555) 123-4567</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2026 SchoolMaster. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
