import React, { useState } from 'react';
import { EducationItem, PublicationItem } from '../types';
import {
  GraduationCap,
  BookOpen,
  Award,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  FileText,
  MapPin,
  Calendar,
} from 'lucide-react';

interface EducationProps {
  education: EducationItem[];
  publications: PublicationItem[];
}

export const Education: React.FC<EducationProps> = ({ education, publications }) => {
  const [expandedAbstracts, setExpandedAbstracts] = useState<Record<string, boolean>>({});

  const toggleAbstract = (id: string) => {
    setExpandedAbstracts((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section id="education" className="py-16 md:py-20 border-b border-slate-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Education Section */}
        <div>
          <div className="flex items-center gap-2 mb-8">
            <GraduationCap className="w-5 h-5 text-teal-400" />
            <h2 className="text-xl sm:text-2xl font-bold text-slate-100 tracking-tight">
              Academic Qualifications
            </h2>
          </div>

          <div className="space-y-6">
            {education.map((edu) => (
              <div
                key={edu.id}
                className="bg-slate-800/40 border border-slate-800 rounded-lg p-6 space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-100">
                      {edu.degree}
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-3 text-xs text-slate-400 mt-1">
                      <span className="font-medium text-slate-200">{edu.institution}</span>
                      <span>&bull;</span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-500" />
                        {edu.location}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-xs font-mono text-slate-400 shrink-0">
                    <span className="px-2 py-0.5 rounded bg-teal-950/80 border border-teal-800/80 text-teal-300 font-semibold">
                      GPA: {edu.gpa}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-slate-500" />
                      {edu.period}
                    </span>
                  </div>
                </div>

                {edu.honors && (
                  <div className="flex items-center gap-2 text-xs font-mono text-teal-300 bg-slate-800/80 px-3 py-1.5 rounded border border-slate-700/60 w-fit">
                    <Award className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                    <span>{edu.honors}</span>
                  </div>
                )}

                {edu.thesisTitle && (
                  <div className="text-xs sm:text-sm bg-slate-900/60 p-3.5 rounded border border-slate-800/80">
                    <span className="font-mono text-xs text-slate-400 block mb-0.5 uppercase tracking-wider">
                      Undergraduate Senior Thesis
                    </span>
                    <p className="font-medium text-slate-200 italic">
                      "{edu.thesisTitle}"
                    </p>
                    {edu.thesisAdvisor && (
                      <p className="text-xs text-slate-400 mt-1">
                        Advisor: {edu.thesisAdvisor}
                      </p>
                    )}
                  </div>
                )}

                <div>
                  <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">
                    Relevant Upper-Division Coursework
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {edu.coursework.map((course) => (
                      <span
                        key={course}
                        className="px-2.5 py-0.5 rounded bg-slate-800 border border-slate-700/60 text-[11px] font-mono text-slate-300"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Peer-Reviewed Publications */}
        <div>
          <div className="flex items-center gap-2 mb-8">
            <BookOpen className="w-5 h-5 text-teal-400" />
            <h2 className="text-xl sm:text-2xl font-bold text-slate-100 tracking-tight">
              Publications & Papers
            </h2>
          </div>

          <div className="space-y-4">
            {publications.map((pub) => {
              const isExpanded = !!expandedAbstracts[pub.id];

              return (
                <div
                  key={pub.id}
                  className="bg-slate-800/40 border border-slate-800 rounded-lg p-5 space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-300">
                          {pub.type} &bull; {pub.year}
                        </span>
                        {pub.citationsCount !== undefined && (
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-teal-950/60 border border-teal-800/60 text-teal-300">
                            {pub.citationsCount} Citations
                          </span>
                        )}
                      </div>

                      <h3 className="text-sm sm:text-base font-bold text-slate-100 leading-snug">
                        {pub.title}
                      </h3>

                      <p className="text-xs text-slate-300 font-mono">
                        {pub.authors.map((author, idx) => (
                          <span
                            key={idx}
                            className={author.includes('Alex Mercer') ? 'text-teal-300 font-bold underline' : ''}
                          >
                            {author}
                            {idx < pub.authors.length - 1 ? ', ' : ''}
                          </span>
                        ))}
                      </p>

                      <p className="text-xs text-slate-400 font-sans italic">
                        {pub.venue}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 self-start shrink-0 pt-1 sm:pt-0">
                      {pub.pdfUrl && (
                        <a
                          href={pub.pdfUrl}
                          className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-mono text-slate-200 flex items-center gap-1 transition-colors"
                        >
                          <FileText className="w-3.5 h-3.5 text-teal-400" />
                          <span>PDF</span>
                        </a>
                      )}
                      {pub.doi && (
                        <span className="text-[11px] font-mono text-slate-500">
                          DOI: {pub.doi}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Abstract Toggle */}
                  <div>
                    <button
                      onClick={() => toggleAbstract(pub.id)}
                      className="text-xs font-mono text-teal-400 hover:text-teal-300 flex items-center gap-1 focus:outline-none"
                    >
                      <span>{isExpanded ? 'Hide Abstract' : 'Read Abstract'}</span>
                      {isExpanded ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </button>

                    {isExpanded && (
                      <div className="mt-3 p-3 bg-slate-900/80 rounded border border-slate-800 text-xs text-slate-300 leading-relaxed">
                        {pub.abstract}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
