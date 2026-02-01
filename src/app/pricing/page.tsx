"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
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
  }, []);

  const plans = [
    {
      name: "Starter",
      description: "Perfect for small schools and institutions getting started",
      monthlyPrice: 49,
      annualPrice: 490,
      studentLimit: "Up to 200 students",
      features: [
        "Student & Staff Management",
        "Attendance Tracking",
        "Basic Reporting",
        "Parent Portal Access",
        "Email Support",
        "5 GB Storage",
        "Mobile App Access",
      ],
      notIncluded: [
        "Advanced Analytics",
        "Custom Branding",
        "API Access",
        "Priority Support",
      ],
      popular: false,
      cta: "Start Free Trial",
    },
    {
      name: "Professional",
      description: "For growing schools that need advanced features",
      monthlyPrice: 99,
      annualPrice: 990,
      studentLimit: "Up to 500 students",
      features: [
        "Everything in Starter",
        "Advanced Analytics & Reports",
        "Timetable Management",
        "Fee Management",
        "SMS Notifications",
        "Library Management",
        "Transport Management",
        "50 GB Storage",
        "Priority Email Support",
        "Custom Fields",
      ],
      notIncluded: [
        "Custom Branding",
        "API Access",
        "Dedicated Account Manager",
      ],
      popular: true,
      cta: "Start Free Trial",
    },
    {
      name: "Enterprise",
      description: "Complete solution for large institutions",
      monthlyPrice: 199,
      annualPrice: 1990,
      studentLimit: "Unlimited students",
      features: [
        "Everything in Professional",
        "Custom Branding (White Label)",
        "API Access & Integrations",
        "Advanced Security Features",
        "Dedicated Account Manager",
        "24/7 Phone & Email Support",
        "Unlimited Storage",
        "Custom Module Development",
        "On-premise Deployment Option",
        "Training & Onboarding",
        "Service Level Agreement (SLA)",
      ],
      notIncluded: [],
      popular: false,
      cta: "Contact Sales",
    },
  ];

  const addons = [
    { name: "Additional Students (per 100)", price: "$10/month" },
    { name: "Extra Storage (100 GB)", price: "$15/month" },
    { name: "SMS Credits (1000 SMS)", price: "$20/month" },
    { name: "Advanced Biometric Integration", price: "$99/month" },
    { name: "Custom Module Development", price: "Custom Quote" },
  ];

  const faqs = [
    {
      question: "Can I switch plans later?",
      answer: "Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately, and we'll prorate any charges or credits.",
    },
    {
      question: "What happens after the free trial?",
      answer: "Your 14-day free trial includes full access to all features in your selected plan. No credit card required to start. After the trial, choose a plan to continue or cancel anytime.",
    },
    {
      question: "Do you offer discounts for annual billing?",
      answer: "Yes! Annual billing saves you 2 months (approximately 17% discount) compared to monthly billing. Plus, you get priority support and free training.",
    },
    {
      question: "Is there a setup fee?",
      answer: "No setup fees! We provide free onboarding and training for all plans. Enterprise customers get dedicated implementation support at no extra cost.",
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and bank transfers for annual plans. Enterprise customers can also pay via invoice.",
    },
    {
      question: "Can I cancel anytime?",
      answer: "Absolutely! There are no long-term contracts. Cancel anytime from your account settings. For annual plans, we offer a 30-day money-back guarantee.",
    },
    {
      question: "What if I need more than the plan limits?",
      answer: "We offer flexible add-ons for additional students, storage, and features. Contact our sales team for custom pricing if your needs exceed our standard plans.",
    },
    {
      question: "Is my data secure and backed up?",
      answer: "Yes! All plans include bank-level encryption, daily automated backups, and 99.9% uptime guarantee. We're SOC 2 Type II certified and GDPR compliant.",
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
              <Link href="/features" className="text-gray-800 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Features</Link>
              <Link href="/how-it-works" className="text-gray-800 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">How It Works</Link>
              <Link href="/pricing" className="text-gray-700 dark:text-blue-400 font-medium">Pricing</Link>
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
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Animated gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 dark:from-slate-900 dark:via-emerald-900/20 dark:to-teal-900/20">
          <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        </div>
        
        {/* Floating price tags */}
        <div className="absolute top-24 left-20 animate-float">
          <div className="w-24 h-24 bg-gradient-to-br from-emerald-400 to-teal-400 rounded-2xl shadow-2xl flex items-center justify-center text-white font-bold text-xl transform rotate-12">
            $49
          </div>
        </div>
        <div className="absolute top-40 right-32 animate-float" style={{ animationDelay: "1.5s" }}>
          <div className="w-32 h-32 bg-gradient-to-br from-teal-400 to-cyan-400 rounded-2xl shadow-2xl flex items-center justify-center text-white font-bold text-2xl transform -rotate-12">
            $99
          </div>
        </div>
        <div className="absolute bottom-32 left-1/3 animate-float" style={{ animationDelay: "3s" }}>
          <div className="w-28 h-28 bg-gradient-to-br from-cyan-400 to-blue-400 rounded-2xl shadow-2xl flex items-center justify-center text-white font-bold text-xl transform rotate-6">
            $199
          </div>
        </div>
        
        {/* Floating orbs */}
        <div className="absolute top-20 right-10 w-72 h-72 bg-emerald-400 rounded-full blur-3xl opacity-20 animate-pulse" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-teal-400 rounded-full blur-3xl opacity-20 animate-pulse" style={{ animationDelay: "1s" }} />
        
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="animate-fade-in">
            <div className="inline-block px-5 py-2 bg-gradient-to-r from-emerald-100 to-teal-100 dark:from-emerald-900/30 dark:to-teal-900/30 border border-emerald-200 dark:border-emerald-800 rounded-full text-sm font-semibold mb-6 hover:scale-105 transition-transform duration-300">
              <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">💰 Simple, Transparent Pricing</span>
            </div>
            <h1 className="text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
              Choose the Perfect Plan for<br />
              <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent animate-gradient">Your School</span>
            </h1>
            <p className="text-xl lg:text-2xl text-gray-800 dark:text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed">
              Start with a 14-day free trial. No credit card required. Cancel anytime.
            </p>
            
            {/* Trust badges */}
            <div className="flex flex-wrap justify-center gap-6 mb-12">
              {[
                { icon: "✅", text: "14-Day Free Trial" },
                { icon: "💳", text: "No Credit Card" },
                { icon: "🔄", text: "Cancel Anytime" },
                { icon: "💰", text: "Money-Back Guarantee" },
              ].map((item, i) => (
                <div key={i} className="px-5 py-3 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-full border border-slate-200 dark:border-slate-700 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 animate-scale-in" style={{ animationDelay: `${i * 100}ms` }}>
                  <span className="text-xl mr-2">{item.icon}</span>
                  <span className="font-semibold text-gray-900 dark:text-white text-sm">{item.text}</span>
                </div>
              ))}
            </div>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-4 mb-4 animate-slide-in" style={{ animationDelay: "300ms" }}>
            <span className={`text-lg font-semibold transition-colors ${
              !isAnnual ? "text-gray-900 dark:text-white scale-110" : "text-gray-500 dark:text-gray-400"
            }`}>
              Monthly
            </span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className="relative w-20 h-10 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-emerald-300 dark:focus:ring-emerald-700 shadow-lg hover:shadow-xl hover:scale-105"
            >
              <span
                className={`absolute top-1 left-1 w-8 h-8 bg-white rounded-full transition-transform duration-300 shadow-md ${
                  isAnnual ? "translate-x-10" : ""
                }`}
              />
            </button>
            <span className={`text-lg font-semibold transition-colors ${
              isAnnual ? "text-gray-900 dark:text-white scale-110" : "text-gray-500 dark:text-gray-400"
            }`}>
              Annual
            </span>
            <span className="px-3 py-1 bg-gradient-to-r from-emerald-100 to-teal-100 dark:from-emerald-900/30 dark:to-teal-900/30 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 rounded-full text-sm font-semibold shadow-lg animate-bounce-slow">
              Save 17%
            </span>
          </div>
        </div>
      </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 -mt-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`relative bg-white dark:bg-slate-800 rounded-2xl shadow-xl ${
                  plan.popular
                    ? "border-2 border-blue-500 dark:border-blue-400 transform scale-105"
                    : "border border-slate-200 dark:border-slate-700"
                } p-8`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-blue-600 to-blue-600 text-white text-sm font-semibold rounded-full">
                    Most Popular
                  </div>
                )}

                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-gray-800 dark:text-gray-300 text-sm mb-4">
                    {plan.description}
                  </p>
                  <div className="mb-2">
                    <span className="text-5xl font-bold text-gray-900 dark:text-white">
                      ${isAnnual ? plan.annualPrice : plan.monthlyPrice}
                    </span>
                    <span className="text-gray-800 dark:text-gray-300 text-lg">
                      /{isAnnual ? "year" : "month"}
                    </span>
                  </div>
                  {isAnnual && (
                    <p className="text-sm text-gray-700 dark:text-blue-400">
                      ${(plan.annualPrice / 12).toFixed(2)}/month billed annually
                    </p>
                  )}
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                    {plan.studentLimit}
                  </p>
                </div>

                <Link
                  href="/contact"
                  className={`block w-full py-3 px-6 rounded-full text-center font-semibold transition-all mb-6 ${
                    plan.popular
                      ? "bg-gradient-to-r from-blue-600 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700 shadow-lg shadow-blue-500/30"
                      : "bg-blue-100 dark:bg-slate-700 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-slate-600"
                  }`}
                >
                  {plan.cta}
                </Link>

                <div className="space-y-3">
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">
                    What&apos;s included:
                  </p>
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <svg
                        className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5"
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
                      <span className="text-sm text-gray-700 dark:text-gray-300">
                        {feature}
                      </span>
                    </div>
                  ))}
                  {plan.notIncluded.length > 0 && (
                    <>
                      {plan.notIncluded.map((feature, i) => (
                        <div key={i} className="flex items-start gap-3 opacity-50">
                          <svg
                            className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M6 18L18 6M6 6l12 12"
                            />
                          </svg>
                          <span className="text-sm text-gray-500 dark:text-gray-400">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Add-ons Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-800">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Optional Add-ons
            </h2>
            <p className="text-xl text-gray-800 dark:text-gray-300">
              Customize your plan with additional features
            </p>
          </div>
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-lg overflow-hidden">
            {addons.map((addon, index) => (
              <div
                key={index}
                className={`flex justify-between items-center p-6 ${
                  index !== addons.length - 1
                    ? "border-b border-slate-200 dark:border-slate-700"
                    : ""
                }`}
              >
                <span className="text-gray-900 dark:text-white font-medium">
                  {addon.name}
                </span>
                <span className="text-gray-700 dark:text-blue-400 font-semibold">
                  {addon.price}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Compare Plans
            </h2>
            <p className="text-xl text-gray-800 dark:text-gray-300">
              Find the perfect fit for your institution
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b-2 border-slate-200 dark:border-slate-700">
                  <th className="text-left py-4 px-6 text-gray-900 dark:text-white font-semibold">
                    Feature
                  </th>
                  {plans.map((plan, i) => (
                    <th
                      key={i}
                      className="text-center py-4 px-6 text-gray-900 dark:text-white font-semibold"
                    >
                      {plan.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="text-sm">
                {[
                  "Student Management",
                  "Attendance Tracking",
                  "Basic Reports",
                  "Parent Portal",
                  "Advanced Analytics",
                  "Timetable Management",
                  "Fee Management",
                  "SMS Notifications",
                  "Custom Branding",
                  "API Access",
                  "Priority Support",
                  "Dedicated Manager",
                ].map((feature, index) => (
                  <tr
                    key={index}
                    className="border-b border-slate-200 dark:border-slate-800"
                  >
                    <td className="py-4 px-6 text-gray-700 dark:text-gray-300">
                      {feature}
                    </td>
                    <td className="py-4 px-6 text-center">
                      {index < 4 ? (
                        <span className="text-blue-500">✓</span>
                      ) : (
                        <span className="text-gray-300 dark:text-blue-600">-</span>
                      )}
                    </td>
                    <td className="py-4 px-6 text-center">
                      {index < 8 ? (
                        <span className="text-blue-500">✓</span>
                      ) : (
                        <span className="text-gray-300 dark:text-blue-600">-</span>
                      )}
                    </td>
                    <td className="py-4 px-6 text-center">
                      <span className="text-blue-500">✓</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-800">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-800 dark:text-gray-300">
              Everything you need to know about pricing
            </p>
          </div>
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white dark:bg-slate-900 rounded-xl p-6 shadow-sm"
              >
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  {faq.question}
                </h3>
                <p className="text-gray-800 dark:text-gray-300">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Still Have Questions?
          </h2>
          <p className="text-xl text-blue-50 mb-8">
            Our team is here to help you find the right plan for your school
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="px-8 py-4 bg-white text-blue-600 rounded-full hover:bg-blue-100 transition-all font-semibold text-lg shadow-xl"
            >
              Talk to Sales
            </Link>
            <Link
              href="/contact"
              className="px-8 py-4 bg-transparent text-white border-2 border-white rounded-full hover:bg-white hover:text-blue-600 transition-all font-semibold text-lg"
            >
              Start Free Trial
            </Link>
          </div>
          <p className="text-blue-50 mt-6 text-sm">
            ✓ 14-day free trial  ✓ No credit card required  ✓ Cancel anytime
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
