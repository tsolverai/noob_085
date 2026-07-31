import React from 'react';
import { PortfolioInfo } from '../types';
import {
  Github,
  Linkedin,
  Mail,
  GraduationCap,
  BookOpen,
  FileText,
  MapPin,
  Building2,
  Sparkles,
  ShieldCheck,
  Cpu,
} from 'lucide-react';

interface HeroProps {
  info: PortfolioInfo;
  onOpenCvModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ info, onOpenCvModal }) => {
  return (
    <section id="hero" className="relative pt-24 pb-16 md:pt-32 md:pb-20 border-b border-slate-800/80 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-teal-500/10 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Main Hero Content (Left side on desktop) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Target Status Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-slate-800/90 border border-slate-700/80 text-xs font-mono text-teal-300">
              <GraduationCap className="w-3.5 h-3.5 text-teal-400" />
              <span>{info.targetDegree} &bull; {info.targetSpecialization}</span>
            </div>

            {/* Name & Role */}
            <div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-100 leading-tight">
                {info.name}
              </h1>

              <div className="flex flex-wrap items-center gap-y-2 gap-x-4 text-xs sm:text-sm font-medium text-slate-300 mt-3">
                <span className="flex items-center gap-1.5 text-slate-200">
                  <Building2 className="w-4 h-4 text-slate-400" />
                  {info.currentRole} at {info.company}
                </span>
                <span className="text-slate-600 hidden sm:inline">&bull;</span>
                <span className="flex items-center gap-1.5 text-slate-400">
                  <MapPin className="w-4 h-4 text-slate-400" />
                  {info.location}
                </span>
              </div>
            </div>

            {/* Tagline */}
            <p className="text-sm sm:text-base md:text-lg text-slate-300 leading-relaxed">
              {info.tagline}
            </p>

            {/* Academic Objective Box */}
            <div className="p-4 rounded-lg bg-slate-800/60 border border-slate-700/60 shadow-sm">
              <div className="text-xs font-mono uppercase tracking-wider text-teal-400 mb-1 flex items-center gap-2">
                <BookOpen className="w-3.5 h-3.5" />
                Academic & Research Focus
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {info.academicGoal}
              </p>
            </div>

            {/* Action Buttons & Social Links */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                id="hero-cv-btn"
                onClick={onOpenCvModal}
                className="px-4 py-2.5 rounded-lg bg-teal-500 hover:bg-teal-400 text-slate-950 font-medium text-xs sm:text-sm transition-colors flex items-center gap-2 shadow-sm font-mono"
              >
                <FileText className="w-4 h-4" />
                <span>View Curriculum Vitae</span>
              </button>

              <a
                href="#contact"
                className="px-4 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-medium text-xs sm:text-sm transition-colors flex items-center gap-1.5"
              >
                <span>Get in Touch</span>
              </a>

              <div className="h-6 w-px bg-slate-800 hidden sm:block mx-1" />

              <div className="flex items-center gap-2">
                {info.githubUrl && (
                  <a
                    href={info.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700/80 transition-colors"
                    title="GitHub Profile"
                    aria-label="GitHub Profile"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                )}

                {info.scholarUrl && (
                  <a
                    href={info.scholarUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700/80 transition-colors"
                    title="Google Scholar Profile"
                    aria-label="Google Scholar Profile"
                  >
                    <BookOpen className="w-4 h-4" />
                  </a>
                )}

                {info.linkedinUrl && (
                  <a
                    href={info.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700/80 transition-colors"
                    title="LinkedIn Profile"
                    aria-label="LinkedIn Profile"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                )}

                <a
                  href={`mailto:${info.email}`}
                  className="p-2.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700/80 transition-colors"
                  title="Email"
                  aria-label="Email Address"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>

          {/* Profile Picture & Visual Cards Column (Right side on desktop) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
            <div className="relative w-full max-w-xs sm:max-w-sm group">
              
              {/* Outer Subtle Glow & Border Frame */}
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-teal-500/20 via-slate-700/40 to-teal-500/10 blur-sm group-hover:blur-md transition-all duration-300" />

              {/* Main Image Container */}
              <div className="relative rounded-2xl bg-slate-800/90 border border-slate-700/80 overflow-hidden shadow-2xl">
                {info.avatarUrl ? (
                  <img
                    src={info.avatarUrl}
                    alt={info.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-80 sm:h-96 object-cover object-center transform group-hover:scale-[1.02] transition-transform duration-300"
                  />
                ) : (
                  <div className="w-full h-80 sm:h-96 bg-slate-800 flex items-center justify-center text-slate-500 font-mono text-xs">
                    No photo provided
                  </div>
                )}

                {/* Bottom Gradient Overlay */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent p-4 flex flex-col justify-end">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-200">
                    <span className="flex items-center gap-1.5 font-semibold text-teal-300">
                      <Sparkles className="w-3.5 h-3.5" />
                      {info.name}
                    </span>
                    <span className="text-[11px] text-slate-400">UC Berkeley CS</span>
                  </div>
                </div>
              </div>

              {/* Floating Badge 1: Top Right */}
              <div className="absolute -top-3 -right-3 px-3 py-1.5 bg-slate-900/95 border border-teal-500/40 rounded-lg shadow-xl backdrop-blur-md flex items-center gap-2 text-xs font-mono text-teal-300">
                <ShieldCheck className="w-4 h-4 text-teal-400" />
                <span>ICDCS '25 Author</span>
              </div>

              {/* Floating Badge 2: Bottom Left */}
              <div className="absolute -bottom-3 -left-3 px-3 py-1.5 bg-slate-900/95 border border-slate-700/80 rounded-lg shadow-xl backdrop-blur-md flex items-center gap-2 text-xs font-mono text-slate-300">
                <Cpu className="w-4 h-4 text-teal-400" />
                <span>GPU Acceleration</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
