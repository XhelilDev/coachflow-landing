import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e, sectionId) => {
    e.preventDefault();
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 90;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
      setIsMenuOpen(false);
    }
  };

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-slate-900/95 backdrop-blur-xl shadow-2xl shadow-orange-500/5' 
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 py-5">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3 group cursor-pointer">
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 via-pink-500 to-purple-600 rounded-2xl rotate-6 group-hover:rotate-12 transition-transform duration-300" />
              <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 text-white" />
            </div>
            <div>
              <div className="text-2xl font-black tracking-tight">COACH<span className="text-orange-500">FLOW</span></div>
              <div className="text-xs text-slate-400 font-medium -mt-1">Transform & Thrive</div>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            <a 
              href="#services" 
              onClick={(e) => scrollToSection(e, 'services')}
              className="px-5 py-2 text-slate-300 hover:text-white font-semibold transition-all hover:bg-slate-800/50 rounded-xl cursor-pointer"
            >
              Services
            </a>
            <a 
              href="#approach" 
              onClick={(e) => scrollToSection(e, 'approach')}
              className="px-5 py-2 text-slate-300 hover:text-white font-semibold transition-all hover:bg-slate-800/50 rounded-xl cursor-pointer"
            >
              Approach
            </a>
            <a 
              href="#results" 
              onClick={(e) => scrollToSection(e, 'results')}
              className="px-5 py-2 text-slate-300 hover:text-white font-semibold transition-all hover:bg-slate-800/50 rounded-xl cursor-pointer"
            >
              Results
            </a>
            <a 
              href="#contact" 
              onClick={(e) => scrollToSection(e, 'contact')}
              className="ml-3 px-7 py-3 bg-gradient-to-r from-orange-500 to-pink-600 rounded-2xl font-bold hover:shadow-lg hover:shadow-orange-500/50 transition-all hover:scale-105 cursor-pointer"
            >
              Let's Talk
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-slate-300 hover:text-white transition-colors"
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-slate-900/98 backdrop-blur-xl border-t border-slate-800">
          <div className="px-6 py-6 space-y-3">
            <a 
              href="#services" 
              onClick={(e) => scrollToSection(e, 'services')}
              className="block px-4 py-3 text-slate-300 hover:text-white hover:bg-slate-800/50 rounded-xl transition-all cursor-pointer font-semibold"
            >
              Services
            </a>
            <a 
              href="#approach" 
              onClick={(e) => scrollToSection(e, 'approach')}
              className="block px-4 py-3 text-slate-300 hover:text-white hover:bg-slate-800/50 rounded-xl transition-all cursor-pointer font-semibold"
            >
              Approach
            </a>
            <a 
              href="#results" 
              onClick={(e) => scrollToSection(e, 'results')}
              className="block px-4 py-3 text-slate-300 hover:text-white hover:bg-slate-800/50 rounded-xl transition-all cursor-pointer font-semibold"
            >
              Results
            </a>
            <a 
              href="#contact" 
              onClick={(e) => scrollToSection(e, 'contact')}
              className="block px-7 py-4 bg-gradient-to-r from-orange-500 to-pink-600 rounded-2xl font-bold text-center cursor-pointer hover:shadow-lg hover:shadow-orange-500/50 transition-all"
            >
              Let's Talk
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
