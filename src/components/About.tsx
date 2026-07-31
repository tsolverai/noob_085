import React from 'react';
import { PortfolioInfo } from '../types';
import { User, Cpu, BookMarked, Terminal } from 'lucide-react';

interface AboutProps {
  info: PortfolioInfo;
}

export const About: React.FC<AboutProps> = ({ info }) => {
  return (
    <section id="about" className="py-16 md:py-20 border-b border-slate-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex items-center gap-2 mb-8">
          <User className="w-5 h-5 text-teal-400" />
          <h2 className="text-xl sm:text-2xl font-bold text-slate-100 tracking-tight">
            Background & Research Interests
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Narrative */}
          <div className="lg:col-span-2 space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
            <p>
              I am a systems engineer and computer science researcher focused on the intersection of distributed storage systems, operating system kernels, and hardware acceleration for modern machine learning workloads.
            </p>

            <p>
              Currently at <strong className="text-slate-100 font-semibold">{info.company}</strong>, I architect distributed vector search indices and low-latency storage pipelines handling high-throughput queries. My work centers on eliminating memory overheads and cache misses across multi-tier CPU-GPU memory hierarchies.
            </p>

            <p>
              My long-term academic aim is to pursue Ph.D. research developing memory-efficient compute abstractions for distributed foundation model inference, specifically addressing Key-Value cache page fragmentations and PCIe/NVLink memory bottlenecks.
            </p>
          </div>

          {/* Quick Core Facts Column */}
          <div className="bg-slate-800/40 border border-slate-800 p-5 rounded-lg space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-wider text-teal-400 font-semibold">
              Research Focus Areas
            </h3>

            <div className="space-y-3 text-xs sm:text-sm text-slate-300">
              <div className="flex items-start gap-2.5">
                <Cpu className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-slate-200">GPU Memory & Acceleration</span>
                  <p className="text-slate-400 text-xs mt-0.5">KV-cache paging, CUDA kernels, vLLM integrations</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Terminal className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-slate-200">Distributed Consensus & Storage</span>
                  <p className="text-slate-400 text-xs mt-0.5">Raft protocols, lock-free indexing, log replication</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <BookMarked className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-slate-200">Systems & Kernel Profiling</span>
                  <p className="text-slate-400 text-xs mt-0.5">eBPF instrumentation, lock contention analysis</p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
