"use client";

import Link from "next/link";
import { ArrowRight, Download, FileText } from "lucide-react";

export default function Media() {
  const resources = [
    {
      title: "Real Estate Investing 101",
      description:
        "A complete beginner's guide to understanding real estate fundamentals",
      type: "PDF Guide",
    },
    {
      title: "Deal Analysis Spreadsheet",
      description:
        "Professional-grade spreadsheet template for analyzing investment properties",
      type: "Excel Template",
    },
    {
      title: "Negotiation Checklists",
      description:
        "Advanced checklists used by our top investors to close deals",
      type: "Checklist",
    },
    {
      title: "Capital Raising Framework",
      description:
        "Legal strategies for raising private capital for your deals",
      type: "Framework",
    },
    {
      title: "Market Analysis Guide",
      description:
        "Learn to identify emerging markets and hot investment zones",
      type: "Guide",
    },
    {
      title: "Team Building Blueprint",
      description:
        "Assemble the perfect team to execute your investment strategy",
      type: "Blueprint",
    },
  ];

  return (
    <main className="min-h-screen bg-black text-white">
      {/* Hero */}
      <section className="relative py-20 sm:py-32 bg-black overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-yellow-500 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight mb-6">
            Resources & <span className="text-yellow-400">Downloads</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Access powerful tools and templates used by top investors. Free
            resources to accelerate your success.
          </p>
        </div>
      </section>

      {/* Resources */}
      <section className="py-20 sm:py-24 bg-gray-950/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resources.map((resource, i) => (
              <div
                key={i}
                className="group bg-gray-900 border border-gray-800 hover:border-yellow-500/50 p-8 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-yellow-500/20 hover:-translate-y-1"
              >
                <div className="flex items-start justify-between mb-4">
                  <FileText
                    className="text-yellow-400 flex-shrink-0"
                    size={32}
                  />
                  <span className="text-xs uppercase tracking-wider font-bold text-yellow-400 bg-yellow-500/20 px-3 py-1 rounded-full">
                    {resource.type}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white mb-3">
                  {resource.title}
                </h3>
                <p className="text-gray-400 text-sm mb-6">
                  {resource.description}
                </p>

                <button className="inline-flex items-center gap-2 text-yellow-400 hover:text-yellow-300 font-bold text-sm group/link">
                  Download{" "}
                  <Download
                    size={14}
                    className="group-hover/link:translate-y-1 transition-transform"
                  />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Press Coverage */}
      <section className="py-20 sm:py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-black mb-4">
              Featured In
            </h2>
            <p className="text-gray-300 text-lg">
              See what major publications are saying about Prosper Path
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 items-center">
            <div className="flex justify-center">
              <img
                src="/images/ABC-News-968e3738-8bd613ea-640w.png"
                alt="ABC News"
                className="h-10 opacity-50 hover:opacity-100 transition-all duration-300 grayscale hover:grayscale-0"
              />
            </div>
            <div className="flex justify-center">
              <img
                src="/images/NBC-d2dfe323-520a12d2-640w.png"
                alt="NBC"
                className="h-10 opacity-50 hover:opacity-100 transition-all duration-300 grayscale hover:grayscale-0"
              />
            </div>
            <div className="flex justify-center bg-gray-900 h-16 rounded-lg items-center">
              <p className="text-gray-500 text-sm font-bold">CNN</p>
            </div>
            <div className="flex justify-center bg-gray-900 h-16 rounded-lg items-center">
              <p className="text-gray-500 text-sm font-bold">Forbes</p>
            </div>
            <div className="flex justify-center bg-gray-900 h-16 rounded-lg items-center">
              <p className="text-gray-500 text-sm font-bold">Bloomberg</p>
            </div>
            <div className="flex justify-center bg-gray-900 h-16 rounded-lg items-center">
              <p className="text-gray-500 text-sm font-bold">CNBC</p>
            </div>
          </div>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="py-20 sm:py-24 bg-gray-950/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-black mb-4">
              Our Community
            </h2>
            <p className="text-gray-300 text-lg">
              Meet the successful investors in our program
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="aspect-square bg-gradient-to-br from-yellow-500/20 to-transparent border border-yellow-500/30 rounded-xl flex items-center justify-center hover:border-yellow-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-yellow-500/20"
              >
                <p className="text-gray-400 text-sm">Community Photo</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-24 bg-gradient-to-b from-black to-gray-950">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <h2 className="text-4xl sm:text-5xl font-black">
            Ready to Access All Resources?
          </h2>
          <p className="text-xl text-gray-300">
            Book a consultation to get unlimited access to our resource library
          </p>
          <Link
            href="/book-consultation"
            className="inline-flex items-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-4 px-10 rounded-lg transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl shadow-lg"
          >
            Schedule Your Free Call <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
