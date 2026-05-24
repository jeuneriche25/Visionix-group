import React from 'react';
import { Shield, Menu, X } from 'lucide-react';

const Navbar = ({ scrolled, isMenuOpen, setIsMenuOpen }) => (
  <nav className={`fixed w-full z-50 transition-all duration-300 ${
    scrolled ? 'bg-white/90 backdrop-blur-md shadow-lg py-4' : 'bg-transparent py-6'
  }`}>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="bg-blue-600 p-1.5 rounded-lg text-white">
            <Shield size={24} fill="currentColor" />
          </div>
          <span className="text-2xl font-black tracking-tighter text-slate-900">
            VISIONIX<span className="text-blue-600">.</span>
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-10">
          {['Accueil', 'Services', 'Expertise', 'Contact'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className="text-sm font-bold text-slate-600 hover:text-blue-600 transition-colors uppercase tracking-widest"
            >
              {item}
            </a>
          ))}
          <a href="#contact" className="bg-slate-900 text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-blue-700 transition-all shadow-lg">
            DEVIS GRATUIT
          </a>
        </div>

        {/* Mobile Button */}
        <button className="md:hidden text-slate-900" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>
    </div>

    {/* Mobile Menu */}
    {isMenuOpen && (
      <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-slate-100 p-6 flex flex-col space-y-4 shadow-2xl">
        {['Accueil', 'Services', 'Expertise', 'Contact'].map((item) => (
          <a key={item} href={`#${item.toLowerCase()}`} className="text-lg font-bold text-slate-800" onClick={() => setIsMenuOpen(false)}>
            {item}
          </a>
        ))}
      </div>
    )}
  </nav>
);

export default Navbar;