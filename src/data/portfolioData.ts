import {
  PortfolioInfo,
  ExperienceItem,
  EducationItem,
  PublicationItem,
  SkillGroup,
  ProjectItem,
} from '../types';
import profilePic from '../assets/images/profile_picture_1785478199254.jpg';

export const defaultPortfolioInfo: PortfolioInfo = {
  name: 'Alex Mercer',
  title: 'Systems Engineer & Computer Science Researcher',
  tagline: 'Building low-latency distributed storage systems and researching hardware-aware GPU memory acceleration for LLM inference.',
  avatarUrl: profilePic,
  shortBio: 'I specialize in distributed systems reliability, low-level concurrency, and GPU memory management. Currently a Senior Engineer at Nexus Distributed Systems, while preparing for graduate research (MS/PhD) focusing on distributed systems and AI compute infrastructure.',
  academicGoal: 'Focused on M.S. / Ph.D. research in Distributed Systems, GPU Interconnects, and KV-Cache Memory Management for Foundation Models.',
  currentRole: 'Senior Systems Engineer',
  company: 'Nexus Distributed Systems',
  location: 'San Francisco, CA',
  email: 'alex.mercer.cs@gmail.com',
  githubUrl: 'https://github.com/alexmercer-cs',
  linkedinUrl: 'https://linkedin.com/in/alexmercer-systems',
  scholarUrl: 'https://scholar.google.com/citations?user=alexmercer',
  orcidUrl: 'https://orcid.org/0000-0002-1823-9214',
  targetDegree: 'Ph.D. / M.S. Applicant',
  targetSpecialization: 'Distributed Systems & Machine Learning Infrastructure',
};

export const defaultExperiences: ExperienceItem[] = [
  {
    id: 'exp-1',
    role: 'Senior Infrastructure Engineer',
    company: 'Nexus Distributed Systems',
    location: 'San Francisco, CA',
    period: '2024 — Present',
    type: 'Industry',
    current: true,
    description: 'Leading low-latency replication and indexing for distributed vector database clusters.',
    highlights: [
      'Engineered a lock-free C++ indexing pipeline that reduced vector search p99 latency from 48ms to 12ms under heavy load.',
      'Designed consensus fallback protocols using Raft to maintain cluster availability across four global cloud regions.',
      'Established micro-benchmarking methodology for measuring CPU-to-GPU memory transfer bottlenecks across hardware generations.'
    ],
    techStack: ['C++20', 'Rust', 'Go', 'Raft Consensus', 'gRPC', 'eBPF', 'CUDA']
  },
  {
    id: 'exp-2',
    role: 'Graduate Research Assistant',
    company: 'Parallel & Distributed Computing Lab, UC Berkeley',
    location: 'Berkeley, CA',
    period: '2023 — 2024',
    type: 'Research',
    current: false,
    description: 'Investigated memory bandwidth limitations in multi-GPU pipeline parallelism.',
    highlights: [
      'Developed a custom PyTorch CUDA extension for dynamic KV-cache paging over PCIe Gen 5 buses.',
      'Co-authored research on heterogeneous attention cache offloading submitted to ICDCS.',
      'Built automated benchmarking harnesses measuring memory fragmentation under long-context LLM workloads.'
    ],
    techStack: ['PyTorch', 'CUDA C++', 'Python', 'NCCL', 'Distributed Systems']
  },
  {
    id: 'exp-3',
    role: 'Software Engineer II',
    company: 'Vanguard Data Systems',
    location: 'Austin, TX',
    period: '2022 — 2024',
    type: 'Industry',
    current: false,
    description: 'Developed backend microservices processing real-time transactional event streams.',
    highlights: [
      'Migrated core storage pipeline to asynchronous Go microservices on Kubernetes, reducing compute expenditure by 35%.',
      'Implemented distributed telemetry instrumentation using Apache Kafka and Prometheus processing 50,000 req/sec.'
    ],
    techStack: ['Go', 'Kubernetes', 'Apache Kafka', 'PostgreSQL', 'Docker']
  }
];

export const defaultEducation: EducationItem[] = [
  {
    id: 'edu-1',
    degree: 'B.S. in Computer Science & Applied Mathematics',
    institution: 'University of California, Berkeley',
    location: 'Berkeley, CA',
    period: '2018 — 2022',
    gpa: '3.92 / 4.00',
    honors: 'Summa Cum Laude, Regents & Chancellor Scholar',
    thesisTitle: 'Optimizing Non-Volatile Memory Architecture for In-Memory Database Indexes',
    thesisAdvisor: 'Prof. Marcus Thorne',
    coursework: [
      'Distributed Systems (CS162)',
      'Operating Systems & Kernel Dev',
      'Machine Learning Theory (CS189)',
      'Computer Architecture & GPU Parallelism',
      'Algorithms & Complexity (CS170)',
      'Numerical Optimization (MATH110)'
    ]
  }
];

export const defaultPublications: PublicationItem[] = [
  {
    id: 'pub-1',
    title: 'FlexCache: Dynamic KV-Cache Page Offloading for Memory-Constrained Foundation Models',
    authors: ['Alex Mercer', 'David R. Chen', 'Prof. Eleanor Vance'],
    venue: 'IEEE International Conference on Distributed Computing Systems (ICDCS)',
    year: 2025,
    type: 'Conference',
    doi: '10.1109/ICDCS.2025.1042',
    pdfUrl: '#',
    abstract: 'Large language model inference is constrained by Key-Value (KV) cache memory capacity during long-context generation. We introduce FlexCache, a kernel-level memory management framework that dynamically pages cold KV tensors to host DRAM using NVMe-over-Fabrics without stalling attention computation loops.',
    citationsCount: 14
  },
  {
    id: 'pub-2',
    title: 'Benchmarking Lock-Free Skip Lists on Non-Uniform Memory Access (NUMA) Systems',
    authors: ['Alex Mercer', 'Prof. Marcus Thorne'],
    venue: 'ACM SIGMOD Student Research Competition',
    year: 2022,
    type: 'Conference',
    doi: '10.1145/3514221.35201',
    pdfUrl: '#',
    abstract: 'An empirical evaluation of concurrent index structures under thread congestion across multi-socket NUMA nodes, demonstrating throughput gains via thread-local hazard pointer pools.',
    citationsCount: 29
  }
];

export const defaultSkillGroups: SkillGroup[] = [
  {
    categoryName: 'Systems & Infrastructure',
    skills: [
      { name: 'C++20 / C', description: 'Low-level memory management, multithreading, CMake' },
      { name: 'Rust', description: 'Async runtime (Tokio), safety abstractions, zero-copy I/O' },
      { name: 'Go (Golang)', description: 'High-concurrency microservices, gRPC, channel design' },
      { name: 'Distributed Systems', description: 'Consensus protocols (Raft/Paxos), distributed storage' },
      { name: 'Linux Kernel', description: 'eBPF tracing, memory paging, io_uring' }
    ]
  },
  {
    categoryName: 'Machine Learning Compute',
    skills: [
      { name: 'CUDA C++', description: 'Custom GPU kernels, memory allocation, warp synchronization' },
      { name: 'PyTorch Internals', description: 'Custom C++/CUDA extensions, tensor memory hooks' },
      { name: 'LLM Acceleration', description: 'vLLM integration, tensor parallelism, KV-cache paging' },
      { name: 'Distributed ML', description: 'NCCL collective communication, multi-node training' }
    ]
  },
  {
    categoryName: 'Data & Networking',
    skills: [
      { name: 'PostgreSQL & SQL', description: 'Query optimization, schema migration, transaction isolation' },
      { name: 'Vector Databases', description: 'HNSW indexing, vector search quantization' },
      { name: 'Protocols & Middleware', description: 'gRPC, Protocol Buffers, Apache Kafka, Docker, Kubernetes' }
    ]
  }
];

export const defaultProjects: ProjectItem[] = [
  {
    id: 'proj-1',
    title: 'Aether-KV: Distributed GPU KV-Cache Engine',
    category: 'Research',
    description: 'GPU memory paging engine designed to offload inactive attention contexts to host RAM over PCIe, reducing memory starvation in long-context LLM serving.',
    keyOutcomes: [
      '3.2x higher batch throughput on memory-constrained GPU nodes',
      'Integrated directly into vLLM allocation loops to bypass PyTorch caching overheads',
      'Open-source research artifact with 400+ GitHub stars'
    ],
    techStack: ['C++', 'CUDA', 'PyTorch', 'vLLM', 'Python'],
    githubUrl: 'https://github.com/alexmercer-cs/aether-kv',
    paperUrl: 'https://arxiv.org/abs/2403.00000'
  },
  {
    id: 'proj-2',
    title: 'ChronoConsensus: Asynchronous Raft Engine in Rust',
    category: 'Systems',
    description: 'Zero-allocation distributed consensus implementation written in pure Rust using Tokio and Linux io_uring for persistent SSD log appends.',
    keyOutcomes: [
      'Processed 1.2M write entries/second across a 5-node cluster',
      'Validated resilience under network partitions using automated fault injection'
    ],
    techStack: ['Rust', 'Tokio', 'io_uring', 'FlatBuffers'],
    githubUrl: 'https://github.com/alexmercer-cs/chrono-consensus'
  },
  {
    id: 'proj-3',
    title: 'KernelBench: eBPF System Performance Profiler',
    category: 'Systems',
    description: 'Developer-focused CLI tool using eBPF tracepoints to map kernel lock contention and page faults directly to high-level application stack traces.',
    keyOutcomes: [
      'Real-time TUI interface with zero kernel recompilation required',
      'Exportable flamegraphs for system memory and I/O bottleneck diagnosis'
    ],
    techStack: ['Go', 'eBPF', 'C', 'Linux Kernel'],
    githubUrl: 'https://github.com/alexmercer-cs/kernelbench'
  },
  {
    id: 'proj-4',
    title: 'Neural-Quant: Post-Training Weight Quantization',
    category: 'ML Infrastructure',
    description: 'Sub-4-bit weight quantization algorithm evaluating second-order Hessian information to compress transformer layers with minimal perplexity impact.',
    keyOutcomes: [
      '2.8x compression ratio on Llama-3 8B with < 0.15 perplexity degradation',
      'Triton kernel executing compressed matrix multiplication'
    ],
    techStack: ['Python', 'PyTorch', 'Triton', 'NumPy'],
    githubUrl: 'https://github.com/alexmercer-cs/neural-quant'
  }
];
