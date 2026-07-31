import React, { useState, useEffect } from 'react';
import { PortfolioInfo } from '../types';
import { Menu, X, FileText, ChevronRight } from 'lucide-react';

interface NavbarProps {
  info: PortfolioInfo;
  activeSection: string;
  onOpenCvModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  info,
  activeSection,
  onOpenCvModal,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'hero', label: 'Overview' },
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'education', label: 'Education & Papers' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
  ];

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        isScrolled
          ? 'bg-slate-900/95 backdrop-blur-md border-b border-slate-800/80 py-3 shadow-md'
          : 'bg-slate-900/80 border-b border-slate-800/40 py-4'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand */}
        <button
          onClick={() => scrollToSection('hero')}
          className="flex items-center gap-3 text-left focus:outline-none group"
        >
          <div className="w-9 h-9 rounded-lg bg-slate-800 border border-slate-700/80 flex items-center justify-center text-slate-100 font-bold text-sm">
            AM
          </div>
          <div>
            <div className="font-semibold text-slate-100 text-sm sm:text-base group-hover:text-teal-400 transition-colors">
              {info.name}
            </div>
            <p className="text-xs text-slate-400 font-mono hidden sm:block">
              {info.title}
            </p>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => scrollToSection(item.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  isActive
                    ? 'text-teal-400 bg-slate-800 font-semibold'
                    : 'text-slate-300 hover:text-slate-100 hover:bg-slate-800/50'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Action Button */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            id="view-cv-modal-btn"
            onClick={onOpenCvModal}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-mono transition-colors"
          >
            <FileText className="w-3.5 h-3.5 text-teal-400" />
            <span>Curriculum Vitae</span>
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className="flex sm:hidden items-center gap-2">
          <button
            id="mobile-cv-btn"
            onClick={onOpenCvModal}
            className="p-2 text-slate-300 bg-slate-800 rounded-lg border border-slate-700 text-xs"
            title="View CV"
          >
            <FileText className="w-4 h-4 text-teal-400" />
          </button>
          <button
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-slate-300 hover:text-slate-100 bg-slate-800 border border-slate-700 focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-slate-900 border-b border-slate-800 px-4 pt-3 pb-6 space-y-1 mt-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                activeSection === item.id
                  ? 'bg-slate-800 text-teal-400 font-semibold'
                  : 'text-slate-300 hover:bg-slate-800/50'
              }`}
            >
              <span>{item.label}</span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            </button>
          ))}
          <div className="pt-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCvModal();
              }}
              className="w-full py-2 bg-slate-800 text-slate-200 border border-slate-700 text-xs font-mono rounded-lg flex items-center justify-center gap-2"
            >
              <FileText className="w-4 h-4 text-teal-400" />
              <span>Full CV / Resume</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
