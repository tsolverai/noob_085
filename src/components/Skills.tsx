import React from 'react';
import { SkillGroup } from '../types';
import { Terminal, Cpu, Database } from 'lucide-react';

interface SkillsProps {
  skillGroups: SkillGroup[];
}

export const Skills: React.FC<SkillsProps> = ({ skillGroups }) => {
  const getCategoryIcon = (index: number) => {
    switch (index % 3) {
      case 0:
        return <Cpu className="w-5 h-5 text-teal-400" />;
      case 1:
        return <Terminal className="w-5 h-5 text-teal-400" />;
      default:
        return <Database className="w-5 h-5 text-teal-400" />;
    }
  };

  return (
    <section id="skills" className="py-16 md:py-20 border-b border-slate-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center gap-2 mb-8">
          <Terminal className="w-5 h-5 text-teal-400" />
          <h2 className="text-xl sm:text-2xl font-bold text-slate-100 tracking-tight">
            Technical Competencies
          </h2>
        </div>

        {/* Skill Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {skillGroups.map((group, groupIdx) => (
            <div
              key={group.categoryName}
              className="bg-slate-800/40 border border-slate-800 rounded-lg p-6 flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-center gap-2.5 pb-3 border-b border-slate-800/80 mb-4">
                  {getCategoryIcon(groupIdx)}
                  <h3 className="font-bold text-slate-100 text-sm sm:text-base">
                    {group.categoryName}
                  </h3>
                </div>

                <div className="space-y-3">
                  {group.skills.map((skill) => (
                    <div key={skill.name} className="space-y-0.5">
                      <div className="text-xs font-semibold font-mono text-slate-200">
                        {skill.name}
                      </div>
                      {skill.description && (
                        <p className="text-[11px] text-slate-400 leading-tight">
                          {skill.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
