"use client";

import Link from "next/link";
import { Calendar, Clock, User, CheckCircle, ArrowRight } from "lucide-react";
import { useState } from "react";

export default function BookConsultation() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    experience: "beginner",
    preferredDate: "",
    preferredTime: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    alert(
      "Thank you! We will contact you shortly to confirm your consultation.",
    );
  };

  return (
    <main className="min-h-screen bg-black text-white">
      {/* Hero */}
      <section className="relative py-16 sm:py-24 bg-black overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-yellow-500 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight mb-4">
            Book Your Free <span className="text-yellow-400">Consultation</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-300">
            30-minute session with one of our expert coaches. No commitment, no
            pressure—just honest guidance.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 sm:py-24 bg-gray-950/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Form */}
            <div className="lg:col-span-2">
              <div className="bg-gray-900 border border-gray-800 p-8 rounded-xl">
                {/* Progress */}
                <div className="flex items-center gap-4 mb-12">
                  <div
                    className={`flex items-center justify-center w-10 h-10 rounded-full font-bold transition-all ${step >= 1 ? "bg-yellow-500 text-black" : "bg-gray-700 text-gray-400"}`}
                  >
                    1
                  </div>
                  <div
                    className={`flex-1 h-1 rounded transition-all ${step >= 2 ? "bg-yellow-500" : "bg-gray-700"}`}
                  ></div>
                  <div
                    className={`flex items-center justify-center w-10 h-10 rounded-full font-bold transition-all ${step >= 2 ? "bg-yellow-500 text-black" : "bg-gray-700 text-gray-400"}`}
                  >
                    2
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {step === 1 && (
                    <>
                      <h2 className="text-2xl font-bold text-white mb-6">
                        Your Information
                      </h2>

                      <div>
                        <label className="block text-sm font-bold text-white mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          className="w-full bg-gray-800 border border-gray-700 focus:border-yellow-500 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500/20 transition"
                          placeholder="John Doe"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-bold text-white mb-2">
                          Email *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          className="w-full bg-gray-800 border border-gray-700 focus:border-yellow-500 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500/20 transition"
                          placeholder="john@example.com"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-bold text-white mb-2">
                          Phone *
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          className="w-full bg-gray-800 border border-gray-700 focus:border-yellow-500 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500/20 transition"
                          placeholder="+1 (555) 000-0000"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-bold text-white mb-2">
                          Experience Level *
                        </label>
                        <select
                          value={formData.experience}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              experience: e.target.value,
                            })
                          }
                          className="w-full bg-gray-800 border border-gray-700 focus:border-yellow-500 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500/20 transition"
                        >
                          <option value="beginner">
                            Beginner - No experience
                          </option>
                          <option value="intermediate">
                            Intermediate - 1-5 years
                          </option>
                          <option value="advanced">Advanced - 5+ years</option>
                        </select>
                      </div>

                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-3 rounded-lg transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl shadow-lg mt-8"
                      >
                        Next Step
                      </button>
                    </>
                  )}

                  {step === 2 && (
                    <>
                      <h2 className="text-2xl font-bold text-white mb-6">
                        Schedule Your Call
                      </h2>

                      <div>
                        <label className="block text-sm font-bold text-white mb-2">
                          Preferred Date *
                        </label>
                        <input
                          type="date"
                          required
                          value={formData.preferredDate}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              preferredDate: e.target.value,
                            })
                          }
                          className="w-full bg-gray-800 border border-gray-700 focus:border-yellow-500 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500/20 transition"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-bold text-white mb-2">
                          Preferred Time *
                        </label>
                        <select
                          value={formData.preferredTime}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              preferredTime: e.target.value,
                            })
                          }
                          className="w-full bg-gray-800 border border-gray-700 focus:border-yellow-500 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500/20 transition"
                        >
                          <option value="">Select a time</option>
                          <option value="9am">9:00 AM</option>
                          <option value="10am">10:00 AM</option>
                          <option value="11am">11:00 AM</option>
                          <option value="1pm">1:00 PM</option>
                          <option value="2pm">2:00 PM</option>
                          <option value="3pm">3:00 PM</option>
                          <option value="4pm">4:00 PM</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-bold text-white mb-2">
                          Additional Message
                        </label>
                        <textarea
                          value={formData.message}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              message: e.target.value,
                            })
                          }
                          placeholder="Tell us about your goals and what you'd like to discuss..."
                          rows={4}
                          className="w-full bg-gray-800 border border-gray-700 focus:border-yellow-500 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500/20 transition resize-none"
                        />
                      </div>

                      <div className="flex gap-4">
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="flex-1 border-2 border-yellow-500/60 text-yellow-400 hover:border-yellow-400 hover:bg-yellow-500/10 font-bold py-3 rounded-lg transition-all duration-300"
                        >
                          Back
                        </button>
                        <button
                          type="submit"
                          className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-3 rounded-lg transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl shadow-lg"
                        >
                          Book Consultation
                        </button>
                      </div>
                    </>
                  )}
                </form>
              </div>
            </div>

            {/* Benefits */}
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-yellow-500/10 to-transparent border border-yellow-500/30 p-8 rounded-xl">
                <h3 className="text-xl font-bold text-white mb-6">
                  What You'll Get
                </h3>
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <CheckCircle
                      className="text-yellow-400 flex-shrink-0 mt-1"
                      size={20}
                    />
                    <div>
                      <p className="font-bold text-white text-sm">
                        30-Minute Session
                      </p>
                      <p className="text-gray-400 text-xs">
                        One-on-one with an expert coach
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle
                      className="text-yellow-400 flex-shrink-0 mt-1"
                      size={20}
                    />
                    <div>
                      <p className="font-bold text-white text-sm">
                        Personalized Plan
                      </p>
                      <p className="text-gray-400 text-xs">
                        Strategy tailored to your goals
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle
                      className="text-yellow-400 flex-shrink-0 mt-1"
                      size={20}
                    />
                    <div>
                      <p className="font-bold text-white text-sm">
                        No Commitment
                      </p>
                      <p className="text-gray-400 text-xs">
                        100% obligation-free consultation
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle
                      className="text-yellow-400 flex-shrink-0 mt-1"
                      size={20}
                    />
                    <div>
                      <p className="font-bold text-white text-sm">
                        Expert Guidance
                      </p>
                      <p className="text-gray-400 text-xs">
                        16+ years of real estate experience
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Info Box */}
              <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl">
                <p className="text-sm text-gray-300 leading-relaxed">
                  <span className="font-bold text-yellow-400">
                    Limited Availability
                  </span>
                  <br />
                  We only take on a select number of clients each month to
                  ensure premium service quality.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 sm:py-24 bg-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-black mb-12">Have Questions?</h2>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-yellow-400 hover:text-yellow-300 font-bold text-base"
          >
            Visit our FAQ page <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
