'use client'

import Link from 'next/link'
import { Star, TrendingUp, Users, Award, ArrowRight, CheckCircle, Zap, Shield, Briefcase, Target, BarChart3, Rocket } from 'lucide-react'

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white overflow-hidden">
      {/* Premium Hero - Full Width */}
      <section className="relative pt-32 pb-32 md:pt-48 md:pb-48 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-96 h-96 bg-yellow-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-yellow-600 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-yellow-400 rounded-full blur-3xl opacity-5"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-10">
              <div className="space-y-8">
                <div className="inline-block">
                  <span className="text-yellow-400 font-black text-xs uppercase tracking-[0.2em] border border-yellow-500/50 px-5 py-3 rounded-full bg-yellow-500/10 hover:bg-yellow-500/20 transition-all">✨ Elite Real Estate Coaching</span>
                </div>
                
                <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black leading-[1.05] tracking-tighter">
                  Build <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">Generational</span> Wealth Fast
                </h1>
                
                <p className="text-xl sm:text-2xl text-gray-300 leading-relaxed max-w-xl font-light">
                  Master real estate investing with zero capital. Join 500+ successful investors who've built $100M+ in assets with our proven system.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-5 pt-8">
                <Link href="/book-consultation" className="group inline-flex items-center justify-center gap-3 bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black font-black text-lg py-5 px-10 rounded-xl transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-yellow-500/40 shadow-xl">
                  Book Free Call <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link href="/video-training" className="inline-flex items-center justify-center gap-2 border-2 border-yellow-500/70 text-yellow-400 hover:border-yellow-400 hover:bg-yellow-500/15 px-10 py-5 rounded-xl font-black text-lg transition-all duration-300">
                  Watch Case Studies
                </Link>
              </div>

              <div className="flex flex-wrap gap-8 pt-8 text-sm font-semibold">
                <div className="flex items-center gap-2"><CheckCircle className="text-yellow-400 flex-shrink-0" size={20} /><span className="text-gray-300">100% Free</span></div>
                <div className="flex items-center gap-2"><CheckCircle className="text-yellow-400 flex-shrink-0" size={20} /><span className="text-gray-300">No Strings</span></div>
                <div className="flex items-center gap-2"><CheckCircle className="text-yellow-400 flex-shrink-0" size={20} /><span className="text-gray-300">Expert Led</span></div>
              </div>
            </div>

            {/* Hero Video with Premium Frame */}
            <div className="relative hidden lg:block group">
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/30 to-yellow-600/10 rounded-3xl blur-3xl group-hover:blur-2xl transition-all duration-500"></div>
              <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-2 border border-yellow-500/50 group-hover:border-yellow-400/80 transition-all duration-300 overflow-hidden shadow-2xl">
                <div className="bg-black rounded-3xl overflow-hidden">
                  <div className="aspect-video w-full">
                    <iframe width="100%" height="100%" src="https://www.youtube.com/embed/MxNhUhc7sVA?rel=0" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen className="rounded-2xl"></iframe>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-16 bg-gray-950/80 border-t border-b border-yellow-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-gray-500 font-bold text-xs uppercase tracking-[0.2em] mb-12">Featured & Trusted By</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center max-w-4xl mx-auto">
            <div className="flex justify-center hover:scale-110 transition-transform">
              <img src="/images/ABC-News-968e3738-8bd613ea-640w.png" alt="ABC News" className="h-9 opacity-60 hover:opacity-100 transition-all grayscale hover:grayscale-0 filter" />
            </div>
            <div className="flex justify-center hover:scale-110 transition-transform">
              <img src="/images/NBC-d2dfe323-520a12d2-640w.png" alt="NBC" className="h-9 opacity-60 hover:opacity-100 transition-all grayscale hover:grayscale-0 filter" />
            </div>
            <div className="flex justify-center bg-gray-900 h-14 rounded-lg items-center hover:bg-yellow-500/10 transition-all">
              <p className="text-gray-400 text-xs font-bold">500+ Investors</p>
            </div>
            <div className="flex justify-center bg-gray-900 h-14 rounded-lg items-center hover:bg-yellow-500/10 transition-all">
              <p className="text-gray-400 text-xs font-bold">$100M+ Managed</p>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Stats - Hero Section */}
      <section className="py-24 sm:py-32 bg-gradient-to-b from-black to-gray-950/50 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-yellow-500"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 mb-16">
            <div className="text-center group cursor-default">
              <div className="text-6xl sm:text-7xl font-black text-yellow-400 group-hover:scale-125 transition-transform duration-300">16+</div>
              <p className="text-gray-300 font-bold text-lg mt-3">Years Experience</p>
              <p className="text-gray-500 text-sm mt-1">Industry Leadership</p>
            </div>
            <div className="text-center group cursor-default">
              <div className="text-6xl sm:text-7xl font-black text-yellow-400 group-hover:scale-125 transition-transform duration-300">500+</div>
              <p className="text-gray-300 font-bold text-lg mt-3">Successful Investors</p>
              <p className="text-gray-500 text-sm mt-1">Proven Track Record</p>
            </div>
            <div className="text-center group cursor-default">
              <div className="text-6xl sm:text-7xl font-black text-yellow-400 group-hover:scale-125 transition-transform duration-300">$100M+</div>
              <p className="text-gray-300 font-bold text-lg mt-3">In Transactions</p>
              <p className="text-gray-500 text-sm mt-1">Client Portfolios</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us - Premium Cards */}
      <section className="py-24 sm:py-32 bg-black relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 space-y-4">
            <div className="inline-block">
              <span className="text-yellow-400 font-black text-xs uppercase tracking-[0.2em] border border-yellow-500/50 px-5 py-3 rounded-full bg-yellow-500/10">Why Prosper Path</span>
            </div>
            <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-tight">The Competitive Edge</h2>
            <p className="text-gray-400 text-xl max-w-2xl mx-auto">Strategies and expertise that deliver measurable results. Start your journey with proven systems.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="group bg-gradient-to-br from-gray-900 to-gray-800/50 border border-gray-800 hover:border-yellow-500/60 p-10 rounded-2xl transition-all duration-300 hover:bg-gray-900 hover:shadow-2xl hover:shadow-yellow-500/20 hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-500/30 to-yellow-600/10 group-hover:from-yellow-500/40 group-hover:to-yellow-600/20 rounded-xl flex items-center justify-center mb-6 transition-all">
                <Zap className="text-yellow-400" size={32} />
              </div>
              <h3 className="text-2xl font-black text-white mb-4">Zero Capital Start</h3>
              <p className="text-gray-300 text-base leading-relaxed">Master raising capital legally with FFBA & accredited investor strategies. Start your empire without your own cash.</p>
              <ul className="mt-6 space-y-2 text-sm text-gray-400">
                <li className="flex items-center gap-2"><span className="text-yellow-400">→</span> Legal capital raising</li>
                <li className="flex items-center gap-2"><span className="text-yellow-400">→</span> No experience needed</li>
              </ul>
            </div>

            <div className="group bg-gradient-to-br from-gray-900 to-gray-800/50 border border-gray-800 hover:border-yellow-500/60 p-10 rounded-2xl transition-all duration-300 hover:bg-gray-900 hover:shadow-2xl hover:shadow-yellow-500/20 hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-500/30 to-yellow-600/10 group-hover:from-yellow-500/40 group-hover:to-yellow-600/20 rounded-xl flex items-center justify-center mb-6 transition-all">
                <Shield className="text-yellow-400" size={32} />
              </div>
              <h3 className="text-2xl font-black text-white mb-4">Proven Systems</h3>
              <p className="text-gray-300 text-base leading-relaxed">Battle-tested frameworks that have delivered consistent results for 500+ investors across multiple markets.</p>
              <ul className="mt-6 space-y-2 text-sm text-gray-400">
                <li className="flex items-center gap-2"><span className="text-yellow-400">→</span> Tested methodologies</li>
                <li className="flex items-center gap-2"><span className="text-yellow-400">→</span> Market-proven</li>
              </ul>
            </div>

            <div className="group bg-gradient-to-br from-gray-900 to-gray-800/50 border border-gray-800 hover:border-yellow-500/60 p-10 rounded-2xl transition-all duration-300 hover:bg-gray-900 hover:shadow-2xl hover:shadow-yellow-500/20 hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-500/30 to-yellow-600/10 group-hover:from-yellow-500/40 group-hover:to-yellow-600/20 rounded-xl flex items-center justify-center mb-6 transition-all">
                <Briefcase className="text-yellow-400" size={32} />
              </div>
              <h3 className="text-2xl font-black text-white mb-4">Expert Guidance</h3>
              <p className="text-gray-300 text-base leading-relaxed">Direct coaching from 16+ year veterans. Personalized strategies tailored to your specific goals and experience.</p>
              <ul className="mt-6 space-y-2 text-sm text-gray-400">
                <li className="flex items-center gap-2"><span className="text-yellow-400">→</span> 1-on-1 coaching</li>
                <li className="flex items-center gap-2"><span className="text-yellow-400">→</span> Personalized plans</li>
              </ul>
            </div>

            <div className="group bg-gradient-to-br from-gray-900 to-gray-800/50 border border-gray-800 hover:border-yellow-500/60 p-10 rounded-2xl transition-all duration-300 hover:bg-gray-900 hover:shadow-2xl hover:shadow-yellow-500/20 hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-500/30 to-yellow-600/10 group-hover:from-yellow-500/40 group-hover:to-yellow-600/20 rounded-xl flex items-center justify-center mb-6 transition-all">
                <Target className="text-yellow-400" size={32} />
              </div>
              <h3 className="text-2xl font-black text-white mb-4">Deal Flow Access</h3>
              <p className="text-gray-300 text-base leading-relaxed">Connect with our network of wholesalers, brokers, and deal sources. Never miss an opportunity again.</p>
              <ul className="mt-6 space-y-2 text-sm text-gray-400">
                <li className="flex items-center gap-2"><span className="text-yellow-400">→</span> Deal network</li>
                <li className="flex items-center gap-2"><span className="text-yellow-400">→</span> Off-market deals</li>
              </ul>
            </div>

            <div className="group bg-gradient-to-br from-gray-900 to-gray-800/50 border border-gray-800 hover:border-yellow-500/60 p-10 rounded-2xl transition-all duration-300 hover:bg-gray-900 hover:shadow-2xl hover:shadow-yellow-500/20 hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-500/30 to-yellow-600/10 group-hover:from-yellow-500/40 group-hover:to-yellow-600/20 rounded-xl flex items-center justify-center mb-6 transition-all">
                <BarChart3 className="text-yellow-400" size={32} />
              </div>
              <h3 className="text-2xl font-black text-white mb-4">Analytics & Tools</h3>
              <p className="text-gray-300 text-base leading-relaxed">Professional analysis spreadsheets, deal trackers, and market research tools. Make data-driven decisions.</p>
              <ul className="mt-6 space-y-2 text-sm text-gray-400">
                <li className="flex items-center gap-2"><span className="text-yellow-400">→</span> Excel templates</li>
                <li className="flex items-center gap-2"><span className="text-yellow-400">→</span> Market analysis</li>
              </ul>
            </div>

            <div className="group bg-gradient-to-br from-gray-900 to-gray-800/50 border border-gray-800 hover:border-yellow-500/60 p-10 rounded-2xl transition-all duration-300 hover:bg-gray-900 hover:shadow-2xl hover:shadow-yellow-500/20 hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-500/30 to-yellow-600/10 group-hover:from-yellow-500/40 group-hover:to-yellow-600/20 rounded-xl flex items-center justify-center mb-6 transition-all">
                <Users className="text-yellow-400" size={32} />
              </div>
              <h3 className="text-2xl font-black text-white mb-4">Community Access</h3>
              <p className="text-gray-300 text-base leading-relaxed">Join an exclusive community of ambitious investors. Network, share deals, and grow together with peers.</p>
              <ul className="mt-6 space-y-2 text-sm text-gray-400">
                <li className="flex items-center gap-2"><span className="text-yellow-400">→</span> Private community</li>
                <li className="flex items-center gap-2"><span className="text-yellow-400">→</span> Networking events</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof - Testimonials Section */}
      <section className="py-24 sm:py-32 bg-gradient-to-b from-gray-950/50 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 space-y-4">
            <div className="inline-block">
              <span className="text-yellow-400 font-black text-xs uppercase tracking-[0.2em] border border-yellow-500/50 px-5 py-3 rounded-full bg-yellow-500/10">Success Stories</span>
            </div>
            <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white">Real Results From Real Investors</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-yellow-500/15 to-transparent border border-yellow-500/40 p-10 rounded-2xl hover:border-yellow-500/70 transition-all duration-300 hover:shadow-lg hover:shadow-yellow-500/30">
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (<Star key={i} size={20} className="fill-yellow-400 text-yellow-400" />))}
              </div>
              <p className="text-gray-200 mb-8 text-lg leading-relaxed italic font-medium">"Straight to the point, no fluff. Manjit's approach is refreshingly direct. The results speak louder than any testimonial."</p>
              <div className="space-y-1 border-t border-yellow-500/20 pt-6">
                <p className="font-black text-white text-lg">Brendan Skilton-Douglas</p>
                <p className="text-sm text-gray-400">Real Estate Investor</p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-yellow-500/15 to-transparent border border-yellow-500/40 p-10 rounded-2xl hover:border-yellow-500/70 transition-all duration-300 hover:shadow-lg hover:shadow-yellow-500/30">
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (<Star key={i} size={20} className="fill-yellow-400 text-yellow-400" />))}
              </div>
              <p className="text-gray-200 mb-8 text-lg leading-relaxed italic font-medium">"Transformed my entire investment strategy in weeks. The confidence and knowledge I gained is priceless. Highly recommend."</p>
              <div className="space-y-1 border-t border-yellow-500/20 pt-6">
                <p className="font-black text-white text-lg">Sarah Mitchell</p>
                <p className="text-sm text-gray-400">Portfolio Builder</p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-yellow-500/15 to-transparent border border-yellow-500/40 p-10 rounded-2xl hover:border-yellow-500/70 transition-all duration-300 hover:shadow-lg hover:shadow-yellow-500/30">
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (<Star key={i} size={20} className="fill-yellow-400 text-yellow-400" />))}
              </div>
              <p className="text-gray-200 mb-8 text-lg leading-relaxed italic font-medium">"I went from zero deals to closing 3 properties in 6 months. This program is a game-changer for serious investors."</p>
              <div className="space-y-1 border-t border-yellow-500/20 pt-6">
                <p className="font-black text-white text-lg">Marcus Johnson</p>
                <p className="text-sm text-gray-400">Active Investor</p>
              </div>
            </div>
          </div>

          <div className="text-center mt-16">
            <Link href="/testimonials" className="inline-flex items-center gap-3 text-yellow-400 hover:text-yellow-300 font-black text-lg group">
              Read 100+ More Success Stories <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 sm:py-32 bg-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-96 h-96 bg-yellow-500 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 space-y-4">
            <div className="inline-block">
              <span className="text-yellow-400 font-black text-xs uppercase tracking-[0.2em] border border-yellow-500/50 px-5 py-3 rounded-full bg-yellow-500/10">Your Journey</span>
            </div>
            <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white">How It Works</h2>
            <p className="text-gray-400 text-xl max-w-2xl mx-auto">Simple, proven steps to build your real estate empire</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="relative">
              <div className="bg-gradient-to-br from-yellow-500/20 to-transparent border border-yellow-500/40 rounded-2xl p-8 text-center h-full flex flex-col justify-between">
                <div>
                  <div className="text-5xl font-black text-yellow-400 mb-4">1</div>
                  <h3 className="text-2xl font-black text-white mb-3">Schedule Call</h3>
                  <p className="text-gray-400">Book your free 30-minute consultation with one of our expert coaches</p>
                </div>
              </div>
              <div className="hidden lg:block absolute -right-4 top-1/2 -translate-y-1/2 text-gray-600 font-black text-2xl">→</div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-yellow-500/20 to-transparent border border-yellow-500/40 rounded-2xl p-8 text-center h-full flex flex-col justify-between">
                <div>
                  <div className="text-5xl font-black text-yellow-400 mb-4">2</div>
                  <h3 className="text-2xl font-black text-white mb-3">Discover Plan</h3>
                  <p className="text-gray-400">Get a personalized investment strategy based on your goals and experience</p>
                </div>
              </div>
              <div className="hidden lg:block absolute -right-4 top-1/2 -translate-y-1/2 text-gray-600 font-black text-2xl">→</div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-yellow-500/20 to-transparent border border-yellow-500/40 rounded-2xl p-8 text-center h-full flex flex-col justify-between">
                <div>
                  <div className="text-5xl font-black text-yellow-400 mb-4">3</div>
                  <h3 className="text-2xl font-black text-white mb-3">Join Program</h3>
                  <p className="text-gray-400">Access our full training, tools, community, and ongoing support</p>
                </div>
              </div>
              <div className="hidden lg:block absolute -right-4 top-1/2 -translate-y-1/2 text-gray-600 font-black text-2xl">→</div>
            </div>

            <div>
              <div className="bg-gradient-to-br from-yellow-500/20 to-transparent border border-yellow-500/40 rounded-2xl p-8 text-center h-full flex flex-col justify-between">
                <div>
                  <div className="text-5xl font-black text-yellow-400 mb-4">4</div>
                  <h3 className="text-2xl font-black text-white mb-3">Build Wealth</h3>
                  <p className="text-gray-400">Execute deals, scale your portfolio, and achieve financial freedom</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA - Ultra Premium */}
      <section className="relative py-32 sm:py-48 bg-gradient-to-b from-black via-gray-950/30 to-black overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-yellow-500 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-10">
            <h2 className="text-6xl sm:text-7xl lg:text-8xl font-black leading-tight">
              Transform Your Financial Future <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">Today</span>
            </h2>
            
            <p className="text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Don't let another day go by without taking action. Limited spots available for our elite coaching program.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center pt-8">
              <Link href="/book-consultation" className="group inline-flex items-center justify-center gap-3 bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black font-black text-xl py-6 px-12 rounded-2xl transition-all duration-300 transform hover:-translate-y-3 hover:shadow-2xl hover:shadow-yellow-500/50 shadow-2xl">
                Book Your Call Now <Rocket size={24} className="group-hover:translate-y-1 transition-transform" />
              </Link>
              <Link href="/contact" className="inline-flex items-center justify-center gap-2 border-3 border-yellow-500/70 text-yellow-400 hover:border-yellow-400 hover:bg-yellow-500/20 px-12 py-6 rounded-2xl font-black text-xl transition-all duration-300">
                Get In Touch
              </Link>
            </div>

            <div className="pt-12 text-sm text-gray-500 font-bold">
              ✓ 100% Free Consultation  ✓ No Commitment  ✓ 30-Minute 1-on-1 Session  ✓ Expert Guidance
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
