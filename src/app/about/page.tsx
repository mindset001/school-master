"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";

export default function About() {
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
  const team = [
    {
      name: "Sarah Mitchell",
      role: "CEO & Founder",
      bio: "Former school principal with 15+ years in education technology",
      image: "👩‍💼",
    },
    {
      name: "James Chen",
      role: "CTO",
      bio: "Tech visionary with expertise in cloud infrastructure and security",
      image: "👨‍💻",
    },
    {
      name: "Maria Rodriguez",
      role: "Head of Product",
      bio: "Product strategist passionate about user experience and education",
      image: "👩‍🎓",
    },
    {
      name: "David Thompson",
      role: "Customer Success Lead",
      bio: "Dedicated to ensuring every school achieves their goals with SchoolMaster",
      image: "👨‍🏫",
    },
    {
      name: "Aisha Patel",
      role: "Head of Engineering",
      bio: "Full-stack engineer committed to building scalable, reliable systems",
      image: "👩‍🔬",
    },
    {
      name: "Michael O'Brien",
      role: "Sales Director",
      bio: "Helping schools worldwide discover the power of modern management",
      image: "👨‍💼",
    },
  ];

  const values = [
    {
      icon: "🎯",
      title: "Education First",
      description: "We believe in empowering educators to focus on what matters most - teaching and inspiring students.",
    },
    {
      icon: "🤝",
      title: "Customer Success",
      description: "Your success is our success. We're committed to providing exceptional support and resources.",
    },
    {
      icon: "🔒",
      title: "Security & Privacy",
      description: "We take data protection seriously with enterprise-grade security and compliance standards.",
    },
    {
      icon: "💡",
      title: "Innovation",
      description: "Continuously evolving our platform with cutting-edge features and user feedback.",
    },
    {
      icon: "🌍",
      title: "Global Impact",
      description: "Making quality school management accessible to institutions worldwide.",
    },
    {
      icon: "🚀",
      title: "Simplicity",
      description: "Complex problems deserve simple solutions. We make school management effortless.",
    },
  ];

  const milestones = [
    {
      year: "2020",
      title: "The Beginning",
      description: "SchoolMaster was founded with a mission to simplify school management through technology.",
    },
    {
      year: "2021",
      title: "First 100 Schools",
      description: "Reached our first major milestone, serving 100 schools across 5 countries.",
    },
    {
      year: "2022",
      title: "Mobile App Launch",
      description: "Released native iOS and Android apps, making SchoolMaster accessible on-the-go.",
    },
    {
      year: "2023",
      title: "International Expansion",
      description: "Expanded to 20+ countries with multi-language support and local payment options.",
    },
    {
      year: "2024",
      title: "AI-Powered Features",
      description: "Introduced AI-driven analytics and predictive insights for better decision-making.",
    },
    {
      year: "2025",
      title: "500+ Schools & Growing",
      description: "Proud to serve 500+ schools managing 50,000+ students worldwide.",
    },
  ];

  const stats = [
    { number: "500+", label: "Schools Worldwide" },
    { number: "50,000+", label: "Students Managed" },
    { number: "20+", label: "Countries" },
    { number: "98%", label: "Customer Satisfaction" },
    { number: "99.9%", label: "Uptime Guarantee" },
    { number: "24/7", label: "Support Available" },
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
              <Link href="/features" className="text-gray-800 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Features</Link>
              <Link href="/how-it-works" className="text-gray-800 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">How It Works</Link>
              <Link href="/pricing" className="text-gray-800 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Pricing</Link>
              <Link href="/about" className="text-gray-700 dark:text-blue-400 font-medium">About</Link>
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
        <div className="absolute inset-0 bg-gradient-to-br from-violet-50 via-purple-50 to-fuchsia-50 dark:from-slate-900 dark:via-violet-900/20 dark:to-purple-900/20">
          <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        </div>
        
        {/* Floating elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-violet-400 rounded-full blur-3xl opacity-20 animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-400 rounded-full blur-3xl opacity-20 animate-float" style={{ animationDelay: "2s" }} />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-fuchsia-400 rounded-full blur-3xl opacity-10 animate-pulse" />
        
        {/* Floating achievement badges */}
        <div className="absolute top-32 left-24 animate-float hidden lg:block">
          <div className="w-32 h-32 bg-gradient-to-br from-violet-500 to-purple-500 rounded-2xl shadow-2xl p-4 flex flex-col items-center justify-center text-white transform rotate-6">
            <div className="text-4xl font-bold">500+</div>
            <div className="text-xs font-semibold">Schools</div>
          </div>
        </div>
        <div className="absolute top-40 right-28 animate-float hidden lg:block" style={{ animationDelay: "1.5s" }}>
          <div className="w-28 h-28 bg-gradient-to-br from-purple-500 to-fuchsia-500 rounded-2xl shadow-2xl p-4 flex flex-col items-center justify-center text-white transform -rotate-12">
            <div className="text-3xl font-bold">20+</div>
            <div className="text-xs font-semibold">Countries</div>
          </div>
        </div>
        <div className="absolute bottom-40 left-1/3 animate-float hidden lg:block" style={{ animationDelay: "3s" }}>
          <div className="w-36 h-36 bg-gradient-to-br from-fuchsia-500 to-pink-500 rounded-2xl shadow-2xl p-4 flex flex-col items-center justify-center text-white transform rotate-3">
            <div className="text-4xl font-bold">98%</div>
            <div className="text-xs font-semibold">Satisfaction</div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center animate-fade-in">
            <div className="inline-block px-5 py-2 bg-gradient-to-r from-violet-100 to-purple-100 dark:from-violet-900/30 dark:to-purple-900/30 border border-violet-200 dark:border-violet-800 rounded-full text-sm font-semibold mb-6 hover:scale-105 transition-transform duration-300">
              <span className="bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">🌟 Our Story</span>
            </div>
            <h1 className="text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
              Empowering Schools Through<br />
              <span className="bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 bg-clip-text text-transparent animate-gradient">Technology</span>
            </h1>
            <p className="text-xl lg:text-2xl text-gray-800 dark:text-gray-300 max-w-3xl mx-auto mb-12 leading-relaxed">
              We're on a mission to transform education management by making it simple, efficient, and accessible to schools worldwide.
            </p>
            
            {/* Mission highlights */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {[
                { icon: "🎯", text: "Mission-Driven" },
                { icon: "🌍", text: "Global Impact" },
                { icon: "💡", text: "Innovation First" },
                { icon: "🤝", text: "Customer Success" },
              ].map((item, i) => (
                <div key={i} className="px-5 py-3 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-full border border-slate-200 dark:border-slate-700 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 animate-scale-in" style={{ animationDelay: `${i * 100}ms` }}>
                  <span className="text-2xl mr-2">{item.icon}</span>
                  <span className="font-semibold text-gray-900 dark:text-white">{item.text}</span>
                </div>
              ))}
            </div>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-in" style={{ animationDelay: "400ms" }}>
              <Link href="/contact" className="group px-10 py-5 bg-gradient-to-r from-violet-600 to-purple-600 text-white rounded-full hover:from-violet-700 hover:to-purple-700 transition-all duration-300 font-bold text-lg shadow-2xl shadow-violet-500/50 hover:shadow-violet-600/60 hover:scale-105 transform relative overflow-hidden">
                <span className="relative z-10">Join Our Mission</span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-fuchsia-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Link>
              <Link href="#team" className="px-10 py-5 bg-white dark:bg-slate-800 text-violet-600 dark:text-violet-400 rounded-full hover:bg-white dark:hover:bg-slate-700 transition-all duration-300 font-bold text-lg shadow-xl hover:shadow-2xl hover:scale-105 transform border-2 border-violet-200 dark:border-violet-800">
                Meet the Team →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-gray-700 dark:text-blue-400 mb-2">
                  {stat.number}
                </div>
                <div className="text-sm text-gray-800 dark:text-gray-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
                Our Mission
              </h2>
              <div className="space-y-4 text-lg text-gray-800 dark:text-gray-300">
                <p>
                  Founded in 2020, SchoolMaster was born from a simple observation: schools were spending too much time on administrative tasks and not enough time on what really matters - education.
                </p>
                <p>
                  Our founder, Sarah Mitchell, a former school principal, experienced firsthand the challenges of managing a school with outdated systems. She envisioned a platform that would be intuitive, powerful, and affordable for schools of all sizes.
                </p>
                <p>
                  Today, we're proud to serve over 500 schools across 20+ countries, helping them save time, reduce costs, and improve communication with parents and students.
                </p>
                <p className="font-semibold text-gray-700 dark:text-blue-400">
                  Our goal is simple: make school management effortless so educators can focus on inspiring the next generation.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-blue-400 to-blue-600 rounded-3xl shadow-2xl shadow-blue-500/30 flex items-center justify-center p-12">
                <div className="text-white text-center">
                  <div className="text-8xl mb-6">🎓</div>
                  <div className="text-3xl font-bold mb-3">Making Education Better</div>
                  <div className="text-blue-100 text-lg">One School at a Time</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-800 dark:text-gray-300">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="p-8 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-500 transition-all"
              >
                <div className="text-5xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-800 dark:text-gray-300">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-800">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Our Journey
            </h2>
            <p className="text-xl text-gray-800 dark:text-gray-300">
              Growing together with schools worldwide
            </p>
          </div>
          <div className="space-y-8">
            {milestones.map((milestone, index) => (
              <div
                key={index}
                className="flex gap-8 items-start"
              >
                <div className="flex-shrink-0 w-24 text-right">
                  <div className="inline-block px-4 py-2 bg-slate-500 text-white font-bold rounded-full">
                    {milestone.year}
                  </div>
                </div>
                <div className="flex-grow pb-8 border-l-2 border-blue-500 pl-8 relative">
                  <div className="absolute -left-2 top-0 w-4 h-4 bg-slate-500 rounded-full"></div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {milestone.title}
                  </h3>
                  <p className="text-gray-800 dark:text-gray-300">
                    {milestone.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-800 dark:text-gray-300">
              Passionate people dedicated to transforming education
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-white dark:bg-slate-800 rounded-2xl p-8 text-center hover:shadow-xl transition-shadow border border-slate-200 dark:border-slate-700"
              >
                <div className="text-7xl mb-4">{member.image}</div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                  {member.name}
                </h3>
                <div className="text-gray-700 dark:text-blue-400 font-medium mb-3">
                  {member.role}
                </div>
                <p className="text-gray-800 dark:text-gray-300 text-sm">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications & Awards */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Trust & Recognition
            </h2>
            <p className="text-xl text-gray-800 dark:text-gray-300">
              Certified and trusted by industry leaders
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: "🏆", title: "Best EdTech 2024", org: "Education Awards" },
              { icon: "🔒", title: "SOC 2 Type II", org: "Certified" },
              { icon: "🌍", title: "GDPR Compliant", org: "Data Protection" },
              { icon: "⭐", title: "4.9/5 Rating", org: "G2 Reviews" },
            ].map((cert, index) => (
              <div
                key={index}
                className="bg-white dark:bg-slate-900 rounded-xl p-6 text-center border border-slate-200 dark:border-slate-700"
              >
                <div className="text-5xl mb-3">{cert.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                  {cert.title}
                </h3>
                <p className="text-sm text-gray-800 dark:text-gray-400">
                  {cert.org}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Join Our Growing Community
          </h2>
          <p className="text-xl text-blue-50 mb-8">
            Be part of the schools that are transforming education management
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
            ✓ No credit card required  ✓ 14-day free trial  ✓ Setup in minutes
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
