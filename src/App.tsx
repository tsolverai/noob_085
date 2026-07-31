import React, { useState, useEffect } from 'react';
import {
  defaultPortfolioInfo,
  defaultExperiences,
  defaultEducation,
  defaultPublications,
  defaultSkillGroups,
  defaultProjects,
} from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Education } from './components/Education';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';
import { CvModal } from './components/CvModal';
import { Footer } from './components/Footer';

export function App() {
  const [info] = useState(defaultPortfolioInfo);
  const [experiences] = useState(defaultExperiences);
  const [education] = useState(defaultEducation);
  const [publications] = useState(defaultPublications);
  const [skillGroups] = useState(defaultSkillGroups);
  const [projects] = useState(defaultProjects);

  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  // Active section scroll tracking
  useEffect(() => {
    const sections = ['hero', 'about', 'experience', 'education', 'skills', 'projects', 'contact'];
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans selection:bg-teal-500 selection:text-slate-950">
      
      {/* Top Navbar */}
      <Navbar
        info={info}
        activeSection={activeSection}
        onOpenCvModal={() => setCvModalOpen(true)}
      />

      {/* Main Sections */}
      <main id="main-content">
        <Hero info={info} onOpenCvModal={() => setCvModalOpen(true)} />
        <About info={info} />
        <Experience experiences={experiences} />
        <Education education={education} publications={publications} />
        <Skills skillGroups={skillGroups} />
        <Projects projects={projects} />
        <Contact info={info} />
      </main>

      {/* Footer */}
      <Footer info={info} />

      {/* Full CV Modal */}
      <CvModal
        isOpen={cvModalOpen}
        onClose={() => setCvModalOpen(false)}
        info={info}
        experiences={experiences}
        education={education}
        publications={publications}
        skillGroups={skillGroups}
        projects={projects}
      />

    </div>
  );
}

export default App;
