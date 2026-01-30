import React from 'react';
import { Quote, Star, TrendingUp } from 'lucide-react';

export default function Results() {
  const testimonials = [
    {
      name: "Jessica Park",
      role: "VP of Engineering",
      company: "TechCorp",
      result: "+$85k salary increase",
      quote: "I went from feeling stuck to landing my dream VP role in just 4 months. The confidence shift was incredible.",
      rating: 5,
      image: "👩‍💼"
    },
    {
      name: "Marcus Chen",
      role: "Founder & CEO",
      company: "StartupX",
      result: "3x revenue growth",
      quote: "The mindset coaching unlocked a level of clarity I didn't know was possible. My business exploded as a result.",
      rating: 5,
      image: "👨‍💼"
    },
    {
      name: "Sarah Williams",
      role: "Senior Product Manager",
      company: "Innovation Inc",
      result: "Promoted in 6 months",
      quote: "Finally broke through my career plateau. The strategic guidance and accountability made all the difference.",
      rating: 5,
      image: "👩‍💻"
    }
  ];

  return (
    <section id="results" className="relative py-16 md:py-32 px-6 bg-slate-900/50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-5 py-2 bg-purple-500/10 border border-purple-500/20 rounded-full text-purple-400 font-bold text-sm mb-6">
            <TrendingUp className="w-4 h-4" />
            CLIENT WINS
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black mb-6 leading-tight">
            Real People,
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600">
              Real Results
            </span>
          </h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto font-medium">
            Success stories from ambitious professionals who took the leap
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group relative bg-slate-800 rounded-3xl p-8 border-2 border-slate-700 hover:border-pink-500/50 transition-all hover:shadow-2xl hover:shadow-pink-500/20"
            >
              {/* Quote Icon */}
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-orange-500 to-pink-600 rounded-2xl flex items-center justify-center shadow-xl group-hover:rotate-12 transition-transform">
                <Quote className="w-6 h-6 text-white" />
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-orange-500 text-orange-500" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-slate-300 mb-6 leading-relaxed font-medium text-lg italic">
                "{testimonial.quote}"
              </p>

              {/* Result Badge */}
              <div className="inline-block px-4 py-2 bg-gradient-to-r from-orange-500/20 to-pink-500/20 border border-orange-500/30 rounded-full mb-6">
                <span className="text-orange-400 font-bold text-sm">{testimonial.result}</span>
              </div>

              {/* Author */}
              <div className="flex items-center gap-4 pt-4 border-t border-slate-700">
                <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-pink-600 rounded-2xl flex items-center justify-center text-2xl">
                  {testimonial.image}
                </div>
                <div>
                  <div className="font-bold text-lg">{testimonial.name}</div>
                  <div className="text-sm text-slate-400 font-medium">{testimonial.role}</div>
                  <div className="text-xs text-pink-400 font-semibold">{testimonial.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Social Proof */}
        <div className="bg-gradient-to-r from-orange-500/10 via-pink-500/10 to-purple-500/10 rounded-3xl p-10 border border-orange-500/20 text-center">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="text-4xl font-black mb-2 text-orange-400">100%</div>
              <div className="text-slate-300 font-semibold">Would Recommend</div>
            </div>
            <div>
              <div className="text-4xl font-black mb-2 text-pink-400">6 Weeks</div>
              <div className="text-slate-300 font-semibold">Average to First Win</div>
            </div>
            <div>
              <div className="text-4xl font-black mb-2 text-purple-400">$127k</div>
              <div className="text-slate-300 font-semibold">Avg. Value Created</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
