"use client";

import Link from "next/link";
import { Mail, Phone, MapPin, ArrowRight, Plus, Minus } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  return (
    <main className="min-h-screen bg-black text-white">
      {/* Hero */}
      <section className="relative py-20 sm:py-32 bg-black overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-yellow-500 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight mb-6">
            Get In <span className="text-yellow-400">Touch</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Have questions? We'd love to hear from you. Reach out and let's
            start building your wealth.
          </p>
        </div>
      </section>

      {/* Contact Info + Form */}
      <section className="py-20 sm:py-24 bg-gray-950/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold mb-8">Contact Information</h2>

                <div className="space-y-6">
                  <div className="flex gap-4">
                    <Mail
                      className="text-yellow-400 flex-shrink-0 mt-1"
                      size={24}
                    />
                    <div>
                      <p className="font-bold text-white mb-1">Email</p>
                      <a
                        href="mailto:hello@prosperpath.com"
                        className="text-gray-300 hover:text-yellow-400 transition"
                      >
                        hello@prosperpath.com
                      </a>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Phone
                      className="text-yellow-400 flex-shrink-0 mt-1"
                      size={24}
                    />
                    <div>
                      <p className="font-bold text-white mb-1">Phone</p>
                      <a
                        href="tel:+1234567890"
                        className="text-gray-300 hover:text-yellow-400 transition"
                      >
                        +1 (234) 567-8900
                      </a>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <MapPin
                      className="text-yellow-400 flex-shrink-0 mt-1"
                      size={24}
                    />
                    <div>
                      <p className="font-bold text-white mb-1">Office</p>
                      <p className="text-gray-300">
                        123 Investor Drive
                        <br />
                        Success City, ST 12345
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-8 border-t border-gray-700">
                <h3 className="font-bold text-white mb-4">Business Hours</h3>
                <div className="space-y-2 text-gray-300 text-sm">
                  <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                  <p>Saturday: 10:00 AM - 4:00 PM</p>
                  <p>Sunday: Closed</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-gray-900 border border-gray-800 p-8 rounded-xl">
              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-white mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    className="w-full bg-gray-800 border border-gray-700 focus:border-yellow-500 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500/20 transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-white mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    className="w-full bg-gray-800 border border-gray-700 focus:border-yellow-500 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500/20 transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-white mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    className="w-full bg-gray-800 border border-gray-700 focus:border-yellow-500 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500/20 transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-white mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    className="w-full bg-gray-800 border border-gray-700 focus:border-yellow-500 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500/20 transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-white mb-2">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    className="w-full bg-gray-800 border border-gray-700 focus:border-yellow-500 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500/20 transition resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-3 rounded-lg transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl shadow-lg"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 sm:py-24 bg-black">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-black mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-300 text-lg">
              Get answers to common questions about our coaching program
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "How long is the free consultation?",
                a: "Our free consultation is 30 minutes. During this time, we'll understand your goals and determine if our coaching program is right for you.",
              },
              {
                q: "Do you offer guarantees?",
                a: "We guarantee effort and expertise. While we can't guarantee investment returns, our proven systems have helped 500+ investors succeed.",
              },
              {
                q: "What's the investment to get started?",
                a: "You can start our coaching program at various investment levels. We work with individuals at all stages. Schedule a call to discuss options.",
              },
              {
                q: "Can I get a refund?",
                a: "Yes, we offer a 30-day money-back guarantee if you're not satisfied with our program.",
              },
              {
                q: "Do you work with beginners?",
                a: "Absolutely! We have dedicated coaching tracks for beginners through advanced investors. Everyone starts somewhere.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-gray-900 border border-gray-800 hover:border-yellow-500/50 rounded-xl transition-all duration-300 overflow-hidden"
              >
                <button
                  onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-800/50 transition"
                >
                  <h3 className="font-bold text-white text-lg">{item.q}</h3>
                  {expandedFaq === i ? (
                    <Minus className="text-yellow-400 flex-shrink-0" />
                  ) : (
                    <Plus className="text-yellow-400 flex-shrink-0" />
                  )}
                </button>
                {expandedFaq === i && (
                  <div className="px-6 pb-6 text-gray-300 border-t border-gray-800">
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-24 bg-gradient-to-b from-black to-gray-950">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <h2 className="text-4xl sm:text-5xl font-black">
            Still Have Questions?
          </h2>
          <p className="text-xl text-gray-300">
            Book a free consultation with our team
          </p>
          <Link
            href="/book-consultation"
            className="inline-flex items-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-4 px-10 rounded-lg transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl shadow-lg"
          >
            Schedule Your Call <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
