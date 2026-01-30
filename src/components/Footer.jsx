import React from 'react';
import { Sparkles, Instagram, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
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
    <footer className="relative border-t border-slate-800 py-12 md:py-16 px-6 bg-slate-900/50">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 via-pink-500 to-purple-600 rounded-2xl rotate-6" />
                <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-2xl font-black tracking-tight">COACH<span className="text-orange-500">FLOW</span></div>
                <div className="text-xs text-slate-400 font-medium">Transform & Thrive</div>
              </div>
            </div>
            <p className="text-slate-400 max-w-md leading-relaxed font-medium">
              High-impact coaching for ambitious professionals ready to unlock their full potential and achieve extraordinary results.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-4 mt-6">
              <a 
                href="#" 
                className="w-10 h-10 bg-slate-800 hover:bg-gradient-to-br hover:from-orange-500 hover:to-pink-600 rounded-xl flex items-center justify-center transition-all hover:scale-110"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-slate-800 hover:bg-gradient-to-br hover:from-orange-500 hover:to-pink-600 rounded-xl flex items-center justify-center transition-all hover:scale-110"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-slate-800 hover:bg-gradient-to-br hover:from-orange-500 hover:to-pink-600 rounded-xl flex items-center justify-center transition-all hover:scale-110"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-black mb-4 text-lg">Quick Links</h3>
            <div className="space-y-3">
              <a 
                href="#services" 
                onClick={(e) => scrollToSection(e, 'services')}
                className="block text-slate-400 hover:text-orange-400 transition-colors font-medium cursor-pointer"
              >
                Services
              </a>
              <a 
                href="#approach" 
                onClick={(e) => scrollToSection(e, 'approach')}
                className="block text-slate-400 hover:text-orange-400 transition-colors font-medium cursor-pointer"
              >
                Approach
              </a>
              <a 
                href="#results" 
                onClick={(e) => scrollToSection(e, 'results')}
                className="block text-slate-400 hover:text-orange-400 transition-colors font-medium cursor-pointer"
              >
                Results
              </a>
              <a 
                href="#contact" 
                onClick={(e) => scrollToSection(e, 'contact')}
                className="block text-slate-400 hover:text-orange-400 transition-colors font-medium cursor-pointer"
              >
                Contact
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-black mb-4 text-lg">Get in Touch</h3>
            <div className="space-y-3 text-slate-400 font-medium">
              <p>coach@coachflow.com</p>
              <p>+1 (555) 789-0123</p>
              <p className="text-sm">Available Mon-Fri<br />9am-6pm EST</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm font-medium">
            © 2025 CoachFlow. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm font-medium">
            <a href="#" className="text-slate-500 hover:text-orange-400 transition-colors">Privacy Policy</a>
            <a href="#" className="text-slate-500 hover:text-orange-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
