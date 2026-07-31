import React, { useState } from 'react';
import { ExperienceItem } from '../types';
import { Briefcase, Building2, MapPin, Calendar, CheckCircle2 } from 'lucide-react';

interface ExperienceProps {
  experiences: ExperienceItem[];
}

export const Experience: React.FC<ExperienceProps> = ({ experiences }) => {
  const [filter, setFilter] = useState<'All' | 'Industry' | 'Research'>('All');

  const filteredExperiences = experiences.filter((exp) => {
    if (filter === 'All') return true;
    return exp.type === filter;
  });

  return (
    <section id="experience" className="py-16 md:py-20 border-b border-slate-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div className="flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-teal-400" />
            <h2 className="text-xl sm:text-2xl font-bold text-slate-100 tracking-tight">
              Work & Research Experience
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 p-1 bg-slate-800/80 rounded-lg border border-slate-700/60 self-start md:self-auto">
            {(['All', 'Industry', 'Research'] as const).map((type) => (
              <button
                key={type}
                onClick={() => setFilter(type)}
                className={`px-3 py-1 rounded-md text-xs font-mono transition-colors ${
                  filter === type
                    ? 'bg-slate-700 text-teal-300 font-semibold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Experience Timeline / Cards */}
        <div className="space-y-6">
          {filteredExperiences.map((exp) => (
            <div
              key={exp.id}
              className="bg-slate-800/40 border border-slate-800 hover:border-slate-700/80 rounded-lg p-6 transition-all"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-3">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-base sm:text-lg font-bold text-slate-100">
                      {exp.role}
                    </h3>
                    <span
                      className={`text-[11px] font-mono px-2 py-0.5 rounded border ${
                        exp.type === 'Research'
                          ? 'bg-indigo-950/60 border-indigo-700/60 text-indigo-300'
                          : 'bg-teal-950/60 border-teal-700/60 text-teal-300'
                      }`}
                    >
                      {exp.type}
                    </span>
                    {exp.current && (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-700/60 text-emerald-300">
                        Current
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400 mt-1">
                    <span className="flex items-center gap-1 text-slate-300 font-medium">
                      <Building2 className="w-3.5 h-3.5 text-slate-500" />
                      {exp.company}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-500" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-xs font-mono text-slate-400 shrink-0">
                  <Calendar className="w-3.5 h-3.5 text-slate-500" />
                  <span>{exp.period}</span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 mb-4">
                {exp.description}
              </p>

              {/* Bullet Highlights */}
              <ul className="space-y-2 mb-4">
                {exp.highlights.map((highlight, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-1" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              {/* Tech Stack Tags */}
              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-800/80">
                {exp.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-0.5 rounded bg-slate-800 border border-slate-700/60 text-[11px] font-mono text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
