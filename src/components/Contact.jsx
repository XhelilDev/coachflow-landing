import React from 'react';
import { Send, Calendar, Sparkles } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="relative py-16 md:py-32 px-6 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-orange-500/5 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-orange-500/20 to-purple-500/20 rounded-full blur-3xl" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Main CTA Card */}
        <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 rounded-[2.5rem] p-12 md:p-16 border-2 border-slate-700 shadow-2xl">
          {/* Decorative Corner */}
          <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-orange-500 to-pink-600 opacity-20 rounded-tr-[2.5rem] rounded-bl-[2.5rem]" />
          
          {/* Content */}
          <div className="relative text-center space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-5 py-2 bg-orange-500/10 border border-orange-500/20 rounded-full text-orange-400 font-bold text-sm">
              <Sparkles className="w-4 h-4" />
              LIMITED SPOTS AVAILABLE
            </div>

            {/* Heading */}
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight">
              Ready to
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600">
                Transform Your Life?
              </span>
            </h2>

            {/* Description */}
            <p className="text-xl md:text-2xl text-slate-300 max-w-2xl mx-auto font-medium leading-relaxed">
              Book your free 30-minute strategy call. Let's explore your goals and see if we're a fit to work together.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-5 justify-center pt-6">
              <a 
                href="mailto:coach@coachflow.com"
                className="group inline-flex items-center justify-center gap-3 px-10 py-5 bg-gradient-to-r from-orange-500 to-pink-600 rounded-2xl font-bold text-lg hover:shadow-2xl hover:shadow-orange-500/50 transition-all hover:scale-105"
              >
                <Send className="w-5 h-5" />
                Send Message
              </a>
              <a 
                href="https://calendly.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-3 px-10 py-5 border-2 border-slate-600 hover:border-pink-500/50 hover:bg-slate-800/50 rounded-2xl font-bold text-lg transition-all hover:scale-105"
              >
                <Calendar className="w-5 h-5" />
                Book Free Call
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="pt-8 border-t border-slate-700">
              <div className="flex flex-wrap justify-center gap-8 text-sm text-slate-400 font-semibold">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <span>No commitment required</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <span>100% confidential</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <span>Response in 24 hours</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="mt-12 grid md:grid-cols-3 gap-6 text-center">
          <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700">
            <div className="text-orange-400 font-bold mb-2">📧 Email</div>
            <div className="text-slate-300 font-medium">coach@coachflow.com</div>
          </div>
          <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700">
            <div className="text-pink-400 font-bold mb-2">📞 Phone</div>
            <div className="text-slate-300 font-medium">+1 (555) 789-0123</div>
          </div>
          <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700">
            <div className="text-purple-400 font-bold mb-2">⏰ Hours</div>
            <div className="text-slate-300 font-medium">Mon-Fri, 9am-6pm EST</div>
          </div>
        </div>
      </div>
    </section>
  );
}
