import React from 'react';
import { Sparkles, Compass, Zap, Trophy } from 'lucide-react';

export default function Approach() {
  const steps = [
    {
      number: "01",
      icon: <Compass className="w-8 h-8" />,
      title: "Discover & Align",
      description: "Deep dive into your goals, challenges, and vision. We create a crystal-clear roadmap for your transformation."
    },
    {
      number: "02",
      icon: <Zap className="w-8 h-8" />,
      title: "Strategize & Execute",
      description: "Build personalized action plans with weekly accountability. High-energy sessions keep momentum strong."
    },
    {
      number: "03",
      icon: <Trophy className="w-8 h-8" />,
      title: "Achieve & Celebrate",
      description: "Track measurable wins and breakthrough results. Celebrate milestones and set even bigger goals."
    }
  ];

  return (
    <section id="approach" className="relative py-16 md:py-32 px-6 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/5 to-transparent" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-5 py-2 bg-pink-500/10 border border-pink-500/20 rounded-full text-pink-400 font-bold text-sm mb-6">
            <Sparkles className="w-4 h-4" />
            MY APPROACH
          </div>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black mb-6 leading-tight">
            Simple Process,
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600">
              Powerful Results
            </span>
          </h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto font-medium">
            A proven 3-step framework that transforms potential into performance
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative group"
            >
              {/* Connector Line (desktop only) */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-20 left-full w-full h-0.5 bg-gradient-to-r from-orange-500/50 to-transparent -translate-x-4" />
              )}

              {/* Card */}
              <div className="relative bg-slate-800 rounded-3xl p-8 border-2 border-slate-700 hover:border-orange-500/50 transition-all hover:shadow-2xl hover:shadow-orange-500/20 h-full">
                {/* Number Badge */}
                <div className="absolute -top-6 -right-6 w-20 h-20 bg-gradient-to-br from-orange-500 to-pink-600 rounded-2xl flex items-center justify-center text-3xl font-black shadow-xl transform group-hover:rotate-12 transition-transform">
                  {step.number}
                </div>

                {/* Icon */}
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500/20 to-pink-500/20 rounded-2xl flex items-center justify-center mb-6 border border-orange-500/30 group-hover:scale-110 transition-transform">
                  <div className="text-orange-400">
                    {step.icon}
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-2xl font-black mb-4">{step.title}</h3>
                <p className="text-slate-300 leading-relaxed font-medium">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-12 border border-slate-700">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl font-black mb-2 bg-gradient-to-r from-orange-500 to-pink-600 bg-clip-text text-transparent">
                500+
              </div>
              <div className="text-slate-400 font-semibold">Clients Coached</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-black mb-2 bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
                92%
              </div>
              <div className="text-slate-400 font-semibold">Success Rate</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-black mb-2 bg-gradient-to-r from-purple-500 to-orange-600 bg-clip-text text-transparent">
                15+
              </div>
              <div className="text-slate-400 font-semibold">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-black mb-2 bg-gradient-to-r from-orange-600 to-pink-500 bg-clip-text text-transparent">
                4.9★
              </div>
              <div className="text-slate-400 font-semibold">Client Rating</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
