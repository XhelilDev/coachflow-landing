import React from 'react';
import { ArrowRight, Zap, TrendingUp, Award } from 'lucide-react';

export default function Hero() {
  const scrollToSection = (e, sectionId) => {
    e.preventDefault();
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 90;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center px-6 pt-24 pb-12 md:pb-20 overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-orange-500/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      
      {/* Geometric Shapes */}
      <div className="absolute top-40 right-1/4 w-24 h-24 border-4 border-pink-500/30 rotate-45 animate-spin-slow" />
      <div className="absolute bottom-40 left-1/3 w-16 h-16 bg-orange-500/20 rounded-lg rotate-12" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Side - Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-orange-500/10 to-pink-500/10 border-2 border-orange-500/20 rounded-full">
              <Zap className="w-4 h-4 text-orange-500" />
              <span className="text-orange-400 font-bold text-sm tracking-wide">RESULTS-DRIVEN COACHING</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-black leading-[0.95] tracking-tight">
              Turn Your
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600">
                Potential
              </span>
              Into Power
            </h1>

            {/* Description */}
            <p className="text-xl md:text-2xl text-slate-300 leading-relaxed max-w-xl font-medium">
              Break through limits. Build momentum. Become unstoppable. 
              <span className="text-orange-400 font-bold"> High-impact coaching</span> for ambitious professionals.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a 
                href="#contact"
                onClick={(e) => scrollToSection(e, 'contact')}
                className="group inline-flex items-center justify-center gap-3 px-8 py-5 bg-gradient-to-r from-orange-500 to-pink-600 rounded-2xl font-bold text-lg hover:shadow-2xl hover:shadow-orange-500/50 transition-all hover:scale-105 cursor-pointer"
              >
                Start Your Journey
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#services"
                onClick={(e) => scrollToSection(e, 'services')}
                className="inline-flex items-center justify-center gap-3 px-8 py-5 border-2 border-slate-700 hover:border-orange-500/50 rounded-2xl font-bold text-lg hover:bg-slate-800/50 transition-all cursor-pointer"
              >
                See How It Works
              </a>
            </div>

            {/* Quick Stats */}
            <div className="flex gap-8 pt-8 border-t border-slate-800">
              <div>
                <div className="text-4xl font-black bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">87%</div>
                <div className="text-sm text-slate-400 font-semibold mt-1">Achieve Goals Faster</div>
              </div>
              <div>
                <div className="text-4xl font-black bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">3x</div>
                <div className="text-sm text-slate-400 font-semibold mt-1">Performance Boost</div>
              </div>
            </div>
          </div>

          {/* Right Side - Visual Card */}
          <div className="relative">
            {/* Main Card */}
            <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-3xl border border-slate-700 shadow-2xl">
              {/* Accent Corner */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-orange-500 to-pink-600 rounded-bl-3xl rounded-tr-3xl opacity-20" />
              
              <div className="relative space-y-6">
                {/* Feature Item 1 */}
                <div className="flex items-start gap-4 p-5 bg-slate-900/50 rounded-2xl border-l-4 border-orange-500 hover:border-pink-500 transition-all group">
                  <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-pink-600 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <TrendingUp className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <div className="text-lg font-bold mb-1">Accelerated Growth</div>
                    <div className="text-slate-400">Rapid progress with proven frameworks</div>
                  </div>
                </div>

                {/* Feature Item 2 */}
                <div className="flex items-start gap-4 p-5 bg-slate-900/50 rounded-2xl border-l-4 border-pink-500 hover:border-purple-500 transition-all group">
                  <div className="w-14 h-14 bg-gradient-to-br from-pink-500 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Zap className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <div className="text-lg font-bold mb-1">High-Energy Sessions</div>
                    <div className="text-slate-400">Transformative 1-on-1 experiences</div>
                  </div>
                </div>

                {/* Feature Item 3 */}
                <div className="flex items-start gap-4 p-5 bg-slate-900/50 rounded-2xl border-l-4 border-purple-500 hover:border-orange-500 transition-all group">
                  <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-orange-600 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Award className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <div className="text-lg font-bold mb-1">Proven Results</div>
                    <div className="text-slate-400">Track progress with measurable outcomes</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-6 bg-gradient-to-r from-orange-500 to-pink-600 px-6 py-4 rounded-2xl shadow-xl transform hover:rotate-3 transition-transform">
              <div className="text-sm font-bold mb-1">🏆 Top Rated</div>
              <div className="text-2xl font-black">4.9/5.0</div>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
