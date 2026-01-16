"use client";

import Link from "next/link";
import { ArrowRight, Play, Clock, BarChart3 } from "lucide-react";

export default function VideoTraining() {
  const courses = [
    {
      title: "Velocity Course",
      description:
        "Master the art of speed and strategy in real estate investing. Learn how to identify deals, negotiate hard, and close fast.",
      duration: "12 weeks",
      level: "Beginner to Intermediate",
      youtubeId: "MxNhUhc7sVA",
    },
    {
      title: "Negotiation Mastery",
      description:
        "Unlock the secrets to negotiating better deals. Control the conversation, maximize your profit margin, and build lasting relationships.",
      duration: "8 weeks",
      level: "Intermediate",
      youtubeId: "qdglWFyJqVY",
    },
    {
      title: "Private Money Mastery",
      description:
        "Learn to raise capital legally and ethically. Access unlimited funding for your deals and scale your business exponentially.",
      duration: "10 weeks",
      level: "Intermediate to Advanced",
      youtubeId: "MxNhUhc7sVA",
    },
    {
      title: "Property Analysis Pro",
      description:
        "Become an expert at analyzing deals. Master the metrics, spot problems early, and make confident investment decisions.",
      duration: "6 weeks",
      level: "All Levels",
      youtubeId: "qdglWFyJqVY",
    },
  ];

  return (
    <main className="min-h-screen bg-black text-white">
      {/* Hero */}
      <section className="relative py-20 sm:py-32 bg-black overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-yellow-500 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight mb-6">
            Video Training <span className="text-yellow-400">Courses</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Learn real estate investing from industry experts. Structured
            courses designed for every level.
          </p>
        </div>
      </section>

      {/* Courses */}
      <section className="py-20 sm:py-24 bg-gray-950/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {courses.map((course, i) => (
              <div
                key={i}
                className="group bg-gray-900 border border-gray-800 hover:border-yellow-500/50 rounded-xl overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-yellow-500/20"
              >
                {/* Video Preview */}
                <div className="relative h-48 bg-black overflow-hidden group-hover:shadow-lg transition-all duration-300">
                  <iframe
                    width="100%"
                    height="100%"
                    src={`https://www.youtube.com/embed/${course.youtubeId}?rel=0`}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="rounded-t-xl"
                  ></iframe>
                </div>

                {/* Content */}
                <div className="p-8">
                  <h3 className="text-xl font-bold text-white mb-3">
                    {course.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                    {course.description}
                  </p>

                  {/* Info */}
                  <div className="space-y-3 mb-6 pb-6 border-b border-gray-700">
                    <div className="flex items-center gap-2 text-gray-300 text-sm">
                      <Clock size={16} className="text-yellow-400" />
                      <span>{course.duration}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-300 text-sm">
                      <BarChart3 size={16} className="text-yellow-400" />
                      <span>{course.level}</span>
                    </div>
                  </div>

                  {/* CTA */}
                  <Link
                    href="/book-consultation"
                    className="inline-flex items-center gap-2 text-yellow-400 hover:text-yellow-300 font-bold text-sm group/link"
                  >
                    Enroll Now{" "}
                    <ArrowRight
                      size={14}
                      className="group-hover/link:translate-x-1 transition-transform"
                    />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Path */}
      <section className="py-20 sm:py-24 bg-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-black mb-4">
              Recommended Learning Path
            </h2>
            <p className="text-gray-300 text-lg">
              Start with foundational courses and advance as you grow
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                <span className="text-yellow-400 font-bold">1</span>
              </div>
              <div>
                <h3 className="font-bold text-white text-lg mb-2">
                  Velocity Course
                </h3>
                <p className="text-gray-400">
                  Build your foundation with the fundamentals of real estate
                  investing and deal identification
                </p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                <span className="text-yellow-400 font-bold">2</span>
              </div>
              <div>
                <h3 className="font-bold text-white text-lg mb-2">
                  Property Analysis Pro
                </h3>
                <p className="text-gray-400">
                  Master the metrics and analysis required to make confident
                  investment decisions
                </p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                <span className="text-yellow-400 font-bold">3</span>
              </div>
              <div>
                <h3 className="font-bold text-white text-lg mb-2">
                  Negotiation Mastery
                </h3>
                <p className="text-gray-400">
                  Develop elite negotiation skills to maximize profits and build
                  strategic partnerships
                </p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                <span className="text-yellow-400 font-bold">4</span>
              </div>
              <div>
                <h3 className="font-bold text-white text-lg mb-2">
                  Private Money Mastery
                </h3>
                <p className="text-gray-400">
                  Scale beyond your capital by mastering the art of ethical
                  capital raising
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-24 bg-gradient-to-b from-black to-gray-950">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <h2 className="text-4xl sm:text-5xl font-black">
            Ready to Start Learning?
          </h2>
          <p className="text-xl text-gray-300">
            Book a free consultation to discuss which course is right for your
            goals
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
