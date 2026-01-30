import React, { useState } from 'react';
import { Rocket, Brain, Target, ArrowUpRight } from 'lucide-react';

export default function Services() {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const services = [
    {
      icon: <Rocket className="w-10 h-10" />,
      color: "from-orange-500 to-pink-600",
      borderColor: "border-orange-500",
      title: "Career Acceleration",
      tagline: "Fast-track your success",
      description: "Break through career plateaus and land your dream role. Strategic positioning, leadership presence, and negotiation mastery.",
      features: ["Executive presence", "Promotion strategy", "Salary negotiation", "Leadership skills"]
    },
    {
      icon: <Brain className="w-10 h-10" />,
      color: "from-pink-500 to-purple-600",
      borderColor: "border-pink-500",
      title: "Mindset Mastery",
      tagline: "Rewire for excellence",
      description: "Eliminate self-doubt and unlock peak performance. Build unshakeable confidence and mental resilience.",
      features: ["Confidence building", "Limiting beliefs", "Peak performance", "Stress management"]
    },
    {
      icon: <Target className="w-10 h-10" />,
      color: "from-purple-500 to-orange-600",
      borderColor: "border-purple-500",
      title: "Goal Domination",
      tagline: "Turn dreams into reality",
      description: "Create and execute bulletproof action plans. Achieve audacious goals with accountability and momentum.",
      features: ["Goal setting", "Action planning", "Accountability", "Progress tracking"]
    }
  ];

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
    <section id="services" className="relative py-16 md:py-32 px-6 bg-slate-900/50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-block px-5 py-2 bg-orange-500/10 border border-orange-500/20 rounded-full text-orange-400 font-bold text-sm mb-6">
            WHAT I OFFER
          </div>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black mb-6 leading-tight">
            Coaching That
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600">
              Gets Results
            </span>
          </h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto font-medium">
            Three powerful programs designed to transform your career, mindset, and achievements
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`group relative bg-slate-800 rounded-3xl p-8 border-2 transition-all duration-300 cursor-pointer ${
                hoveredIndex === index
                  ? `${service.borderColor} shadow-2xl scale-105`
                  : 'border-slate-700 hover:border-slate-600'
              }`}
            >
              {/* Top Badge */}
              <div className={`inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br ${service.color} rounded-2xl mb-6 group-hover:scale-110 transition-transform shadow-lg`}>
                {service.icon}
              </div>

              {/* Content */}
              <div className="space-y-4">
                <div>
                  <h3 className="text-2xl font-black mb-2">{service.title}</h3>
                  <p className="text-orange-400 font-bold text-sm uppercase tracking-wide">{service.tagline}</p>
                </div>

                <p className="text-slate-300 leading-relaxed font-medium">
                  {service.description}
                </p>

                {/* Features List */}
                <div className="grid grid-cols-2 gap-3 pt-4">
                  {service.features.map((feature, idx) => (
                    <div 
                      key={idx}
                      className="flex items-center gap-2 text-sm"
                    >
                      <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.color}`} />
                      <span className="text-slate-400 font-medium">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Learn More Link */}
                <a
                  href="#contact"
                  onClick={(e) => scrollToSection(e, 'contact')}
                  className={`inline-flex items-center gap-2 mt-6 text-orange-400 font-bold group-hover:gap-3 transition-all`}
                >
                  Get Started
                  <ArrowUpRight className="w-5 h-5" />
                </a>
              </div>

              {/* Decorative Corner */}
              <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${service.color} opacity-10 rounded-tr-3xl rounded-bl-3xl`} />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-slate-400 mb-6 text-lg font-medium">Not sure which program fits you?</p>
          <a
            href="#contact"
            onClick={(e) => scrollToSection(e, 'contact')}
            className="inline-flex items-center gap-2 px-8 py-4 border-2 border-orange-500/50 hover:bg-orange-500/10 rounded-2xl font-bold transition-all hover:scale-105 cursor-pointer"
          >
            Schedule a Free Discovery Call
            <ArrowUpRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
