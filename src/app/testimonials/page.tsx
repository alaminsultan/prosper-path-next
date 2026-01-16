'use client'

import Link from 'next/link'
import { Star, ArrowRight } from 'lucide-react'

export default function Testimonials() {
  const testimonials = [
    {
      name: "Brendan Skilton-Douglas",
      title: "Real Estate Investor",
      text: "Straight to the point, no fluff. Manjit's approach is refreshingly direct. The results speak louder than any testimonial.",
    },
    {
      name: "Sarah Mitchell",
      title: "Portfolio Builder",
      text: "Transformed my entire investment strategy in weeks. The confidence and knowledge I gained is priceless. Highly recommend.",
    },
    {
      name: "Marcus Johnson",
      title: "Active Investor",
      text: "I went from zero deals to closing 3 properties in 6 months. This program is a game-changer for serious investors.",
    },
    {
      name: "Jennifer Adams",
      title: "New Investor",
      text: "As a complete beginner, I was intimidated. But the team made everything clear and actionable. Now I'm working on my first deal!",
    },
    {
      name: "David Chen",
      title: "Portfolio Manager",
      text: "The deal analysis tools and frameworks alone are worth 10x the program cost. Exceptional value and expert guidance.",
    },
    {
      name: "Lisa Rodriguez",
      title: "Real Estate Entrepreneur",
      text: "Best decision I made for my business. The network, knowledge, and mentorship are invaluable for scaling fast.",
    },
  ]

  return (
    <main className="min-h-screen bg-black text-white">
      <section className="relative py-24 sm:py-40 bg-black overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-yellow-500 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-block mb-6">
            <span className="text-yellow-400 font-black text-xs uppercase tracking-[0.2em] border border-yellow-500/50 px-5 py-3 rounded-full bg-yellow-500/10">Success Stories</span>
          </div>
          <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black leading-tight mb-6">
            What Our <span className="text-yellow-400">Clients Say</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Real results from real investors. See how our coaching has transformed their financial futures.
          </p>
        </div>
      </section>

      <section className="py-24 sm:py-32 bg-gray-950/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, i) => (
              <div key={i} className="bg-gradient-to-br from-yellow-500/15 to-transparent border border-yellow-500/40 p-10 rounded-2xl hover:border-yellow-500/70 transition-all duration-300 hover:shadow-lg hover:shadow-yellow-500/30 group hover:-translate-y-2">
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, j) => (<Star key={j} size={20} className="fill-yellow-400 text-yellow-400" />))}
                </div>
                <p className="text-gray-200 mb-8 text-lg leading-relaxed italic font-medium">"{testimonial.text}"</p>
                <div className="space-y-1 border-t border-yellow-500/20 pt-6">
                  <p className="font-black text-white text-lg">{testimonial.name}</p>
                  <p className="text-sm text-gray-400">{testimonial.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-32 bg-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-yellow-500"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-5xl sm:text-6xl font-black text-white">By The Numbers</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="text-6xl sm:text-7xl font-black text-yellow-400">500+</div>
              <p className="text-gray-300 font-bold text-lg mt-3">Satisfied Clients</p>
              <p className="text-gray-500 text-sm mt-1">Who've achieved their goals</p>
            </div>
            <div className="text-center">
              <div className="text-6xl sm:text-7xl font-black text-yellow-400">\+</div>
              <p className="text-gray-300 font-bold text-lg mt-3">In Transactions</p>
              <p className="text-gray-500 text-sm mt-1">Managed by our clients</p>
            </div>
            <div className="text-center">
              <div className="text-6xl sm:text-7xl font-black text-yellow-400">16+</div>
              <p className="text-gray-300 font-bold text-lg mt-3">Years of Experience</p>
              <p className="text-gray-500 text-sm mt-1">Combined expertise</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-32 bg-gradient-to-b from-black to-gray-950">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <h2 className="text-5xl sm:text-6xl font-black">Ready to Join Our Success Stories?</h2>
          <p className="text-xl text-gray-300">Schedule your free consultation and start your journey to financial freedom</p>
          <Link href="/book-consultation" className="inline-flex items-center gap-3 bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black font-black text-lg py-5 px-10 rounded-xl transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-yellow-500/40 shadow-xl">
            Book Your Free Call <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </main>
  )
}
