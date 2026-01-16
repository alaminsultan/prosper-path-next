"use client";

import Link from "next/link";
import { ArrowRight, Award, Users, TrendingUp } from "lucide-react";

export default function About() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* Hero */}
      <section className="relative py-20 sm:py-32 bg-black overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-yellow-500 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight mb-6">
            Meet the Team Behind{" "}
            <span className="text-yellow-400">Prosper Path</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            With 16+ years of combined experience, our team has guided 500+
            investors to real estate success
          </p>
        </div>
      </section>

      {/* Team Members */}
      <section className="py-20 sm:py-24 bg-gray-950/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Manjit */}
            <div className="group bg-gray-900 border border-gray-800 hover:border-yellow-500/50 rounded-xl overflow-hidden transition-all duration-300">
              <div className="h-64 bg-gradient-to-b from-yellow-500/20 to-transparent"></div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-white mb-2">
                  Manjit Rukhra
                </h3>
                <p className="text-yellow-400 font-semibold mb-4">
                  Co-Founder & Lead Coach
                </p>
                <p className="text-gray-300 leading-relaxed">
                  With 16+ years in real estate investing, Manjit has
                  orchestrated over $100M in transactions and mentored 500+
                  successful investors. Direct, practical, and results-driven.
                </p>
              </div>
            </div>

            {/* Jill */}
            <div className="group bg-gray-900 border border-gray-800 hover:border-yellow-500/50 rounded-xl overflow-hidden transition-all duration-300">
              <div className="h-64 bg-gradient-to-b from-yellow-500/20 to-transparent"></div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-white mb-2">
                  Jill Rukhra
                </h3>
                <p className="text-yellow-400 font-semibold mb-4">
                  Co-Founder & Operations
                </p>
                <p className="text-gray-300 leading-relaxed">
                  Jill manages operations and client success with precision and
                  care. Her attention to detail ensures every investor receives
                  world-class support throughout their journey.
                </p>
              </div>
            </div>

            {/* Justin */}
            <div className="group bg-gray-900 border border-gray-800 hover:border-yellow-500/50 rounded-xl overflow-hidden transition-all duration-300">
              <div className="h-64 bg-gradient-to-b from-yellow-500/20 to-transparent"></div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-white mb-2">
                  Justin Craddock
                </h3>
                <p className="text-yellow-400 font-semibold mb-4">
                  Senior Coach
                </p>
                <p className="text-gray-300 leading-relaxed">
                  Justin brings specialized expertise in capital raising and
                  deal structuring. His real-world experience helps investors
                  navigate complex transactions with confidence.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="py-20 sm:py-24 bg-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-black mb-6">
              Our Mission
            </h2>
            <p className="text-xl text-gray-300 leading-relaxed">
              To democratize real estate investing by providing straightforward,
              proven systems that enable ordinary people to build generational
              wealth—regardless of their starting point or capital.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center space-y-4">
              <div className="flex justify-center">
                <div className="w-16 h-16 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                  <Award className="text-yellow-400" size={32} />
                </div>
              </div>
              <h3 className="text-xl font-bold text-white">Proven Systems</h3>
              <p className="text-gray-400">
                Battle-tested strategies that work in any market condition
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="flex justify-center">
                <div className="w-16 h-16 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                  <Users className="text-yellow-400" size={32} />
                </div>
              </div>
              <h3 className="text-xl font-bold text-white">Expert Support</h3>
              <p className="text-gray-400">
                Direct access to coaches with decades of combined experience
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="flex justify-center">
                <div className="w-16 h-16 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                  <TrendingUp className="text-yellow-400" size={32} />
                </div>
              </div>
              <h3 className="text-xl font-bold text-white">Real Results</h3>
              <p className="text-gray-400">
                500+ successful investors and $100M+ in managed transactions
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-24 bg-gradient-to-b from-black to-gray-950 text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <h2 className="text-4xl sm:text-5xl font-black">
            Ready to Transform Your Real Estate Future?
          </h2>
          <p className="text-xl text-gray-300">
            Schedule a free consultation with our team and discover your path to
            generational wealth
          </p>
          <Link
            href="/book-consultation"
            className="inline-flex items-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-4 px-10 rounded-lg transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl shadow-lg"
          >
            Book Your Free Call <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
