import React from 'react';
import {
  PortfolioInfo,
  ExperienceItem,
  EducationItem,
  PublicationItem,
  SkillGroup,
  ProjectItem,
} from '../types';
import { X, Download, Printer, ExternalLink, GraduationCap, Briefcase, BookOpen, Terminal } from 'lucide-react';

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
  info: PortfolioInfo;
  experiences: ExperienceItem[];
  education: EducationItem[];
  publications: PublicationItem[];
  skillGroups: SkillGroup[];
  projects: ProjectItem[];
}

export const CvModal: React.FC<CvModalProps> = ({
  isOpen,
  onClose,
  info,
  experiences,
  education,
  publications,
  skillGroups,
  projects,
}) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700/80 rounded-xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-800/80 border-b border-slate-700/80">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-teal-400" />
            <h2 className="text-base font-bold text-slate-100 font-mono">
              Curriculum Vitae — {info.name}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 rounded bg-slate-700 hover:bg-slate-600 text-slate-200 text-xs font-mono flex items-center gap-1.5 transition-colors"
            >
              <Printer className="w-3.5 h-3.5 text-teal-400" />
              <span>Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded hover:bg-slate-800 text-slate-400 hover:text-slate-100 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-8 font-sans text-slate-300 text-sm">
          
          {/* Header Summary */}
          <div className="border-b border-slate-800 pb-6 space-y-2">
            <h1 className="text-2xl font-bold text-slate-100">{info.name}</h1>
            <p className="text-sm font-mono text-teal-400">{info.title}</p>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-400 font-mono pt-1">
              <span>{info.email}</span>
              <span>&bull;</span>
              <span>{info.location}</span>
              <span>&bull;</span>
              <a href={info.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:text-slate-200 underline">
                GitHub
              </a>
              <span>&bull;</span>
              <a href={info.scholarUrl} target="_blank" rel="noopener noreferrer" className="hover:text-slate-200 underline">
                Google Scholar
              </a>
            </div>
          </div>

          {/* Academic Objective */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-wider text-teal-400 font-bold mb-2">
              Research Objective
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed bg-slate-800/40 p-3 rounded border border-slate-800">
              {info.academicGoal}
            </p>
          </div>

          {/* Education */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-wider text-teal-400 font-bold mb-3 flex items-center gap-2">
              <GraduationCap className="w-4 h-4" />
              Education
            </h2>
            <div className="space-y-4">
              {education.map((edu) => (
                <div key={edu.id} className="space-y-1">
                  <div className="flex justify-between font-bold text-slate-100 text-sm">
                    <span>{edu.institution} — {edu.degree}</span>
                    <span className="font-mono text-xs text-slate-400">{edu.period}</span>
                  </div>
                  <div className="text-xs text-slate-400">
                    GPA: <span className="text-slate-200 font-medium">{edu.gpa}</span> | {edu.honors}
                  </div>
                  {edu.thesisTitle && (
                    <div className="text-xs text-slate-300 italic pt-1">
                      Thesis: "{edu.thesisTitle}" (Advisor: {edu.thesisAdvisor})
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-wider text-teal-400 font-bold mb-3 flex items-center gap-2">
              <Briefcase className="w-4 h-4" />
              Professional & Research Experience
            </h2>
            <div className="space-y-4">
              {experiences.map((exp) => (
                <div key={exp.id} className="space-y-1.5">
                  <div className="flex justify-between font-bold text-slate-100 text-sm">
                    <span>{exp.role} &bull; <span className="font-normal text-slate-300">{exp.company}</span></span>
                    <span className="font-mono text-xs text-slate-400">{exp.period}</span>
                  </div>
                  <ul className="list-disc list-inside text-xs text-slate-300 space-y-1 pl-1">
                    {exp.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Publications */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-wider text-teal-400 font-bold mb-3 flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              Publications
            </h2>
            <div className="space-y-3">
              {publications.map((pub) => (
                <div key={pub.id} className="text-xs text-slate-300 space-y-0.5">
                  <div className="font-semibold text-slate-100">{pub.title}</div>
                  <div className="text-slate-400">{pub.authors.join(', ')}</div>
                  <div className="font-mono text-[11px] text-teal-300">{pub.venue} ({pub.year})</div>
                </div>
              ))}
            </div>
          </div>

          {/* Skills Matrix */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-wider text-teal-400 font-bold mb-3 flex items-center gap-2">
              <Terminal className="w-4 h-4" />
              Technical Skills Summary
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {skillGroups.map((group) => (
                <div key={group.categoryName} className="bg-slate-800/40 p-3 rounded border border-slate-800">
                  <div className="font-bold text-slate-200 mb-1">{group.categoryName}</div>
                  <div className="text-slate-400 font-mono">
                    {group.skills.map((s) => s.name).join(' • ')}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
