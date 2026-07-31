import React from 'react';
import { PortfolioInfo } from '../types';
import { Github, Linkedin, Mail, BookOpen } from 'lucide-react';

interface FooterProps {
  info: PortfolioInfo;
}

export const Footer: React.FC<FooterProps> = ({ info }) => {
  return (
    <footer className="py-10 bg-slate-950 border-t border-slate-800/80 text-xs text-slate-400">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        
        <div>
          <p className="text-slate-300 font-semibold">{info.name}</p>
          <p className="text-slate-500">{info.title}</p>
        </div>

        <div className="flex items-center gap-4 text-slate-400">
          {info.githubUrl && (
            <a href={info.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:text-slate-200 transition-colors">
              <Github className="w-4 h-4" />
            </a>
          )}
          {info.scholarUrl && (
            <a href={info.scholarUrl} target="_blank" rel="noopener noreferrer" className="hover:text-slate-200 transition-colors">
              <BookOpen className="w-4 h-4" />
            </a>
          )}
          {info.linkedinUrl && (
            <a href={info.linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:text-slate-200 transition-colors">
              <Linkedin className="w-4 h-4" />
            </a>
          )}
          <a href={`mailto:${info.email}`} className="hover:text-slate-200 transition-colors">
            <Mail className="w-4 h-4" />
          </a>
        </div>

        <div className="font-mono text-[11px] text-slate-500">
          &copy; {new Date().getFullYear()} {info.name}. All rights reserved.
        </div>

      </div>
    </footer>
  );
};
