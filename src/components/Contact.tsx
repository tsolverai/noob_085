import React, { useState } from 'react';
import { PortfolioInfo, ContactFormData } from '../types';
import { Mail, Github, Linkedin, BookOpen, Send, CheckCircle2 } from 'lucide-react';

interface ContactProps {
  info: PortfolioInfo;
}

export const Contact: React.FC<ContactProps> = ({ info }) => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-16 md:py-20 border-b border-slate-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center gap-2 mb-8">
          <Mail className="w-5 h-5 text-teal-400" />
          <h2 className="text-xl sm:text-2xl font-bold text-slate-100 tracking-tight">
            Contact & Inquiries
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Direct Communication Channels */}
          <div className="space-y-6">
            <p className="text-sm text-slate-300 leading-relaxed">
              I am open to discussions regarding academic collaborations, graduate admissions inquiries, research preprints, or low-latency systems opportunities.
            </p>

            <div className="space-y-3">
              <a
                href={`mailto:${info.email}`}
                className="flex items-center gap-3 p-4 bg-slate-800/40 border border-slate-800 hover:border-slate-700/80 rounded-lg text-slate-200 transition-colors group"
              >
                <div className="w-9 h-9 rounded bg-slate-800 flex items-center justify-center text-teal-400 group-hover:bg-slate-700 transition-colors">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-mono text-slate-400">Direct Academic Email</div>
                  <div className="text-sm font-medium text-slate-100 group-hover:text-teal-300 transition-colors">
                    {info.email}
                  </div>
                </div>
              </a>

              {info.scholarUrl && (
                <a
                  href={info.scholarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-4 bg-slate-800/40 border border-slate-800 hover:border-slate-700/80 rounded-lg text-slate-200 transition-colors group"
                >
                  <div className="w-9 h-9 rounded bg-slate-800 flex items-center justify-center text-teal-400 group-hover:bg-slate-700 transition-colors">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-slate-400">Google Scholar Profile</div>
                    <div className="text-sm font-medium text-slate-100 group-hover:text-teal-300 transition-colors">
                      Publications & Citations
                    </div>
                  </div>
                </a>
              )}

              {info.githubUrl && (
                <a
                  href={info.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-4 bg-slate-800/40 border border-slate-800 hover:border-slate-700/80 rounded-lg text-slate-200 transition-colors group"
                >
                  <div className="w-9 h-9 rounded bg-slate-800 flex items-center justify-center text-teal-400 group-hover:bg-slate-700 transition-colors">
                    <Github className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-slate-400">GitHub Organization / Code</div>
                    <div className="text-sm font-medium text-slate-100 group-hover:text-teal-300 transition-colors">
                      github.com/alexmercer-cs
                    </div>
                  </div>
                </a>
              )}
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-slate-800/40 border border-slate-800 p-6 rounded-lg">
            {submitted ? (
              <div className="py-8 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-teal-400 mx-auto" />
                <h3 className="text-base font-bold text-slate-100">Message Received</h3>
                <p className="text-xs text-slate-300 max-w-sm mx-auto">
                  Thank you for reaching out. I will review your message and respond shortly.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', email: '', subject: '', message: '' });
                  }}
                  className="mt-4 px-3.5 py-1.5 rounded bg-slate-800 text-xs text-slate-300 hover:text-slate-100 font-mono"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded text-xs text-slate-100 focus:outline-none focus:border-teal-400"
                    placeholder="e.g. Dr. Sarah Jenkins"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1">
                    Your Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded text-xs text-slate-100 focus:outline-none focus:border-teal-400"
                    placeholder="s.jenkins@berkeley.edu"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded text-xs text-slate-100 focus:outline-none focus:border-teal-400"
                    placeholder="Research inquiry / PhD application"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1">
                    Message *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded text-xs text-slate-100 focus:outline-none focus:border-teal-400"
                    placeholder="Please write your inquiry here..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded bg-teal-500 hover:bg-teal-400 text-slate-950 font-medium text-xs font-mono flex items-center justify-center gap-2 transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>
        </div>

      </div>
    </section>
  );
};
