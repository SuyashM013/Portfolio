'use client';

import { useState, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Copy,
  Linkedin,
  Mail,
  Menu,
  Play,
  Terminal,
  X,
} from 'lucide-react';

const reveal = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};





const projects = [
  {
    number: '01',
    title: 'KidsLe',
    type: 'learning platform',
    year: '2024',
    description:
      'A playful, performant space for young learners — shaped around momentum, clarity, and the little wins that keep curiosity moving.',
    stack: ['React.js', 'Tailwinds CSS', 'Eleven Labs', 'GSAP'],
    color: '#d5e4d8',
    accent: '#37735e',
    github: 'https://github.com/SuyashM013/Kidz-Learning-web',
    live: 'https://kidzle.vercel.app/',
  },
  {
    number: '02',
    title: 'AI Mock Interview App',
    type: 'Interview / AI',
    year: '2025',
    description:
      'An AI-powered mock interview platform that simulates real-time interviews based on your chosen job role and experience level. Designed to help users practice and prepare with realistic, intelligent questions.',
    stack: ['Next.js', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'Clerk', 'Gemini AI', 'REST API', 'Docker'],
    color: '#f0d49a',
    accent: '#a35a4f',
    github: 'https://github.com/SuyashM013/AI-MOCK-INTERVIEW-PREP',
    live: 'https://ai-mock-interviewer-eosin.vercel.app/',

  },
  {
    number: '03',
    title: 'AI Collaborative Code Editor',
    type: 'Real time editor',
    year: '2025',
    description:
      'Code Colab is a real-time collaborative code editor built with Next.js, Socket.IO, and Gemini AI. It allows multiple users to join a shared coding room, write code together in real time, see each other cursors, get AI-powered code suggestions, and even request AI code reviews — all inside the browser',
    stack: ['Next.js', 'React', 'Node.js', 'Express', 'Socket.IO', 'Gemini AI', 'Ace Editor'],
    color: '#cbd3e0',
    accent: '#3c526d',
    github: 'https://github.com/SuyashM013/AI-Collaborative-Code-Editor',
    live: 'https://ai-collaborative-code-editor-lac.vercel.app/',
  },
  {
    number: '04',
    title: 'LeetLens',
    type: 'Leetcode browser extension',
    year: '2025',
    description:
      'A Chrome Extension that helps you while solving problems on LeetCode.It does not provide you with code you can ask for help, approaches, hints or documenting your code for posting solution or if you stuck with TC it will help',
    stack: ['JavaScript', 'React', 'Javascript ES6', 'Chrome Extension API'],
    color: '#ead5d0',
    accent: '#b94e44',
    github: 'https://github.com/SuyashM013/AI-Leetcode-Extention',
    live: 'https://ai-leetcode-extention.vercel.app/',
  },
  {
    number: '05',
    title: 'Agentic Data Migration Planner',
    type: 'Database Migration Planner',
    year: '2026',
    description:
      'An AI agent plans a migration from a source schema to a target schema. A person approves the plan. A deterministic backend dry-runs and executes it, quarantines bad records with field-level evidence, refuses to insert duplicates on retry, reconciles totals, and can roll the whole thing back.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'REST APIs', 'Gemini', 'Testing', 'Docker', 'CICD', 'Github Actions'],
    color: '#d5e4d8',
    accent: '#37735e',
    github: 'https://github.com/SuyashM013/Agentic-Data-Migration-Planner',
    live: 'https://agentic-data-migration-planner.vercel.app/',
  },
  {
    number: '06',
    title: 'Clodinary Image Gallery',
    type: 'Media Storage Application',
    year: '2025',
    description:
      'Image and Document Storage - FullStack Application that stores images into cloud and shows to all users, a kind of Digital Gallery',
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Cloudinary', 'Redis', 'REST API'],
    color: '#f0d49a',
    accent: '#a35a4f',
    github: 'https://github.com/SuyashM013/Cloudinary---FullStack-Media',
    live: 'https://cloudinary-full-stack-media.vercel.app/'
  },
  {
    number: '07',
    title: 'Ecommerce Store',
    type: 'Online Store',
    year: '2026',
    description:
      'Build a FullStack Ecommerce application with backend foused functionality, build reusable components and include payment methods with razorpay',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Cloudinary', 'Redis', 'RBAC', 'RazorPay'],
    color: '#cbd3e0',
    accent: '#3c526d',
    github: 'https://github.com/SuyashM013/Ecommerce_Backend_Main',
    live: 'https://ecommerce-backend-main-qequ.vercel.app/',

  },
];

const experience = [
  {
    period: 'MAR — APR 2025',
    role: 'Full-Stack Development Intern',
    company: 'Cognifyz Technologies',
    mark: 'CT',
  },
  {
    period: 'JAN — FEB 2025',
    role: 'Web Developer Intern',
    company: 'VirtuNexa',
    mark: 'VN',
  },
  {
    period: 'JAN — FEB 2025',
    role: 'AI & Data Analytics Intern',
    company: 'Edunet Foundation · Green Skills Focus',
    mark: 'EF',
  },
  {
    period: 'NOV 2024',
    role: 'Freelance Builder · Hackathon Samadhan 1.0',
    company: 'AI healthcare chatbot for better first answers',
    mark: 'HS',
  },
];

const certifications = [
  'Backend Domination',
  'Generative AI: The Evolution of Thoughtful Online Search',
  'Salesforce Certified Agentforce Specialist',
  'CSS Crash Course',
  'Python Programming',
  'Wipro Data Science',
  'Fundamentals of Docker and Kubernetes',
];

const navItems: [string, string][] = [
  ['01', 'about'],
  ['02', 'builds'],
  ['03', 'toolkit'],
  ['04', 'path'],
  ['05', 'contact'],
];

function SectionLabel({ number, children }: { number: string; children: ReactNode }) {
  return (
    <div className="mb-10 flex items-center gap-4">
      <span className="mono text-[11px] text-[#a35a4f]">{number}</span>
      <span className="h-px w-10 bg-[#a35a4f]/50" />
      <span className="eyebrow">{children}</span>
    </div>
  );
}

function MotionIn({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : 'hidden'}
      whileInView="visible"
      viewport={{ once: true, margin: '-70px' }}
      variants={reveal}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

function Cube() {
  return (
    <div
      className="relative h-[280px] w-[280px] sm:h-[380px] sm:w-[380px]"
      aria-label="A floating wireframe cube"
    >
      <div className="absolute inset-[10%] rounded-full border border-[#293342]/20" />
      <div className="absolute inset-[20%] rounded-full border border-dashed border-[#a35a4f]/60" />
      <motion.div
        className="absolute inset-[23%] [transform-style:preserve-3d]"
        animate={{ rotateX: [0, 360], rotateY: [0, 360], rotateZ: [0, 90] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
      >
        <div className="absolute inset-0 border-2 border-[#eb725b] bg-[#eb725b]/10 [transform:translateZ(72px)]" />
        <div className="absolute inset-0 border-2 border-[#3c7662] bg-[#3c7662]/10 [transform:rotateY(90deg)translateZ(72px)]" />
        <div className="absolute inset-0 border-2 border-[#d7a950] bg-[#d7a950]/10 [transform:rotateX(90deg)translateZ(72px)]" />
        <div className="absolute inset-0 border border-[#293342]/50 [transform:translateZ(-72px)]" />
      </motion.div>
      <span className="absolute left-0 top-1/2 -translate-y-1/2 mono text-[10px] uppercase tracking-[.2em] text-[#3c7662]">
        depth / 03
      </span>
      <span className="absolute right-0 top-1/2 -translate-y-1/2 mono text-[10px] uppercase tracking-[.2em] text-[#a35a4f]">
        motion / on
      </span>
      <span className="absolute bottom-3 left-1/2 -translate-x-1/2 mono text-[10px] uppercase tracking-[.2em] text-[#293342]/60">
        the curious object
      </span>
    </div>
  );
}

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activeNote, setActiveNote] = useState<'now' | 'learn' | 'play'>('now');

  const [activeProject, setActiveProject] = useState(null);
  const [expandedProject, setExpandedProject] = useState(null);

  const copyEmail = async () => {
    await navigator.clipboard?.writeText('mishrasuyash013@gmail.com');
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <main className="portfolio-shell">

      {/* NAVIGATION BAR  */}
      <nav className="fixed left-0 right-0 top-0 z-40 border-b border-[#293342]/15 bg-[#f4f0e5]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1380px] items-center justify-between px-5 py-4 sm:px-8 lg:px-12">

          <button onClick={() => scrollTo('top')} className="flex items-center gap-3 text-left" data-testid="button-home">
            <span className="grid h-9 w-9 place-items-center border border-[#293342] text-sm font-bold">SM</span>
            <span className=" text-sm font-semibold tracking-tight uppercase sm:block">
              Suyash Mishra
            </span>

          </button>
          <div className="hidden items-center gap-7 md:flex">
            {navItems.map(([num, label]) => (
              <button
                key={label}
                onClick={() => scrollTo(label)}
                className="group flex items-center gap-2 text-[11px] uppercase tracking-[.12em] text-[#293342]/65 transition-colors hover:text-[#a35a4f]"
                data-testid={`button-nav-${label}`}
              >
                <span className="mono text-[9px] text-[#a35a4f]">{num}</span>
                {label}
              </button>
            ))}
          </div>

          <div className="hidden items-center gap-5  md:flex">

            <a
              href="mailto:mishrasuyash013@gmail.com"
              className="hidden items-center gap-2 text-xs font-semibold md:flex"
              data-testid="link-nav-contact"
            >
              Let&apos;s talk <ArrowUpRight size={14} />
            </a>

            <button onClick={() => window.open('https://drive.google.com/file/d/19ACnrY_BNPwnvJRuJVZTRmptC9IIsZ0c/view?usp=sharinghttps://www.linkedin.com/in/suyash-mishra-013/', '_blank')} className="hidden items-center gap-2 text-xs font-semibold md:flex bg-[#f4f0e5]/80 px-3 py-2 " data-testid="link-nav-linkedin">
              Resume <ArrowDown size={14} />
            </button>
          </div>


          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="grid h-9 w-9 place-items-center border border-[#293342] md:hidden"
            aria-label="Toggle menu"
            data-testid="button-toggle-menu"
          >
            {menuOpen ? <X size={17} /> : <Menu size={17} />}
          </button>

        </div>
        {menuOpen && (
          <div className="border-t border-[#293342]/15 bg-[#e7d6a5] px-5 py-5 md:hidden">
            {navItems.map(([num, label]) => (
              <button
                key={label}
                onClick={() => scrollTo(label)}
                className="flex w-full items-center gap-3 border-b border-[#293342]/15 py-3 text-left text-sm uppercase tracking-[.14em]"
                data-testid={`button-mobile-nav-${label}`}
              >
                <span className="mono text-[10px] text-[#a35a4f]">{num}</span>
                {label}
              </button>
            ))}
          </div>
        )}
      </nav>


      {/* TOP SECTION - 1st Section */}
      <section
        id="top"
        className="relative mx-auto flex min-h-[760px] max-w-[1380px] items-center overflow-hidden px-5 pb-16 pt-36 sm:px-8 lg:min-h-[860px] lg:px-12"
      >

        <div className="grid w-full gap-12 lg:grid-cols-[1fr_.8fr] lg:items-center">
          <div className="relative z-10">
            <MotionIn>
              <div className="eyebrow mb-7">Independent builder · 2026 edition</div>
            </MotionIn>

            <MotionIn delay={0.08}>
              <h1 className="display max-w-[790px] text-[clamp(4rem,10vw,9rem)] leading-[.84] tracking-[-.065em] text-[#293342]">
                Make it
                <br />
                <span className="ml-[.12em] text-[#a35a4f]">tangible.</span>
              </h1>
            </MotionIn>

            <MotionIn delay={0.16}>
              <p className="mt-9 max-w-[480px] text-base leading-7 text-[#293342]/70 sm:text-lg">
                I&apos;m Suyash — a full-stack developer  who turns complicated technology
                into things you can feel, use, and remember.
              </p>
            </MotionIn>

            <MotionIn delay={0.24} className="mt-9 flex flex-wrap items-center gap-3">
              <button
                onClick={() => scrollTo('builds')}
                className="ink-button inline-flex items-center gap-3 px-5 py-3 text-sm font-semibold"
                data-testid="button-explore-builds"
              >
                Explore the builds <ArrowDown size={15} />
              </button>
              <a
                href="mailto:mishrasuyash013@gmail.com"
                className="paper-button inline-flex items-center gap-3 px-5 py-3 text-sm font-semibold"
                data-testid="link-hero-email"
              >
                Start a conversation <ArrowUpRight size={15} />
              </a>
            </MotionIn>

            <MotionIn delay={0.32} className="mt-14 flex items-center gap-4">
              <span className="h-px w-16 bg-[#293342]/30" />
              <span className="mono text-[10px] uppercase tracking-[.18em] text-[#293342]/55">
                Scroll to inspect
              </span>
            </MotionIn>
          </div>

          <MotionIn
            className="relative flex min-h-[340px] items-center justify-center lg:min-h-[520px]"
            delay={0.2}
          >
            <div className="absolute h-56 w-56 rounded-full bg-[#e7d6a5]/80 blur-2xl sm:h-72 sm:w-72" />
            <Cube />
            <div className="float-object absolute bottom-1 right-6 w-36 border border-[#293342]/30 bg-[#f4f0e5] p-3 object-shadow sm:right-12">
              <div className="mb-4 flex items-center justify-between">
                <Terminal size={15} />
                <span className="mono text-[9px]">00:01</span>
              </div>
              <div className="mono text-[10px] leading-5 text-[#3c7662]">
                <span className="text-[#a35a4f]">const</span> curiosity ={' '}
                <span className="text-[#a35a4f]">true</span>;
                <br />
                build({'{'} feeling: &apos;real&apos; {'}'});
              </div>
            </div>
          </MotionIn>
        </div>


        <div className="absolute bottom-10 left-5 right-5 flex items-center justify-between border-t border-[#293342]/20 pt-3 sm:left-8 sm:right-8 lg:left-12 lg:right-12">

          <span className="mono text-[10px] uppercase tracking-[.16em] text-[#293342]/55">

            01 — field note / introduction
          </span>

          <span className="mono text-[10px] text-[#293342]/55">© 2025</span>
        </div>
      </section>

      {/* ABOUT SECTION - 2nd Section */}
      <section id="about" className="bg-[#293342] text-[#f4f0e5]">
        <div className="mx-auto grid max-w-[1380px] gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[.75fr_1.25fr] lg:px-12 lg:py-32">
          <MotionIn>

            <SectionLabel number="01">The person behind the pixels</SectionLabel>

            <div className="display text-4xl leading-tight text-[#e7d6a5] sm:text-5xl">
              A developer&apos;s notebook, not a checklist.
            </div>
            <div className="mt-10 flex items-center gap-4">
              <span className="grid h-11 w-11 place-items-center rounded-full border border-[#eb725b] font-semibold text-[#eb725b]">
                SM
              </span>
              <div>
                <div className="text-sm font-semibold">Suyash Mishra</div>

              </div>
            </div>
          </MotionIn>
          <MotionIn delay={0.12} className="max-w-2xl text-lg leading-8 text-[#f4f0e5]/76 sm:text-xl">
            <p>
              I&apos;m a Computer Science Engineering graduate at LNCT Group of Colleges, and a
              hands-on builder by instinct. I like the part where a system stops being abstract —
              where an API becomes a useful gesture, an interface earns trust, and a rough idea
              becomes something another person can use.
            </p>
            <p className="mt-7">
              My work lives between full-stack development, modern UI, and the infrastructure that
              keeps good ideas moving. Lately, I&apos;ve been advancing my DevOps practice with
              Docker, GitHub Actions, Kubernetes, and cloud deployments.
            </p>
            <div className="mt-10 grid grid-cols-2 gap-7 border-t border-[#f4f0e5]/20 pt-6 sm:grid-cols-3">
              <div>
                <div className="display text-3xl text-[#eb725b]">08</div>
                <div className="mono mt-1 text-[10px] uppercase tracking-wider text-[#f4f0e5]/50">
                  featured builds
                </div>
              </div>
              <div>
                <div className="display text-3xl text-[#e7d6a5]">03</div>
                <div className="mono mt-1 text-[10px] uppercase tracking-wider text-[#f4f0e5]/50">
                  internships
                </div>
              </div>
              <div>
                <div className="display text-3xl text-[#7bb39b]">∞</div>
                <div className="mono mt-1 text-[10px] uppercase tracking-wider text-[#f4f0e5]/50">
                  things to learn
                </div>
              </div>
            </div>
          </MotionIn>
        </div>
      </section>

      {/* PROJECTS SECTION - 3rd Section */}
      {/* <section id="builds" className="mx-auto max-w-[1380px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <MotionIn>
          <SectionLabel number="02">Selected builds</SectionLabel>
        </MotionIn>
        
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <MotionIn>
            <h2 className="display max-w-2xl text-5xl leading-[.95] tracking-tight sm:text-7xl">
              Ideas I refused
              <br />
              <span className="text-[#a35a4f]">to leave flat.</span>
            </h2>
          </MotionIn>
          <MotionIn delay={0.1} className="max-w-xs text-sm leading-6 text-[#293342]/65">
            Each project started as a question. The interesting part was making the answer feel
            alive.
          </MotionIn>
        </div>

        {/* PROJECTS CARDS 
        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project, index) => (

            <MotionIn key={project.title} delay={index * 0.06}>

              <article
                className="project-card relative min-h-[360px] overflow-hidden border border-[#293342]/20 p-6"
                style={{ backgroundColor: project.color }}
                data-testid={`card-project-${index}`}
              >

                <div className="flex items-start justify-between">
                  <span className="mono text-xs text-[#293342]/55">{project.number}</span>
                  <span className="mono text-[10px] uppercase tracking-[.15em] text-[#293342]/55">
                    {project.year}
                  </span>
                </div>

                <div
                  className="absolute right-[-30px] top-16 h-48 w-48 rounded-full border-[24px] opacity-20"
                  style={{ borderColor: project.accent }}
                />
                <div
                  className="absolute right-12 top-28 h-28 w-28 rotate-12 border-2 opacity-60"
                  style={{ borderColor: project.accent }}
                />

                <div className="relative mt-24 max-w-sm">
                  <div className="eyebrow" style={{ color: project.accent }}>
                    {project.type}
                  </div>
                  <h3 className="display mt-2 text-4xl tracking-tight">{project.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#293342]/70">{project.description}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <span
                        key={item}
                        className="border border-[#293342]/20 px-2 py-1 mono text-[9px] uppercase tracking-wide"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex absolute bottom-3 right-3 gap-2 flex-col  justify-end items-end ">


                  <button className="ink-button inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold" onClick={() => window.open(project.github, '_blank')}>Github <ArrowUpRight size={17} /></button>

                  <button className="ink-button inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold" onClick={() => window.open(project.live, '_blank')}>See Live <ArrowUpRight size={17} /></button>
                </div>


              </article>
            </MotionIn>
          ))}
        </div>
      </section> */}


      {/* PROJECTS SECTION - Interactive Horizontal Carousel */}
      <section
        id="builds"
        className="mx-auto max-w-[1380px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
      >
        <MotionIn>
          <SectionLabel number="02">Selected builds</SectionLabel>
        </MotionIn>

        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <MotionIn>
            <h2 className="display max-w-2xl text-5xl leading-[.95] tracking-tight sm:text-7xl">
              Ideas I refused
              <br />
              <span className="text-[#a35a4f]">to leave flat.</span>
            </h2>
          </MotionIn>

          <MotionIn delay={0.1} className="max-w-xs text-sm leading-6 text-[#293342]/65">
            Each project started as a question. The interesting part was making
            the answer feel alive.
          </MotionIn>
        </div>

        {/* CAROUSEL HEADER */}
        <div className="mb-5 flex items-center justify-between">
          <span className="mono text-[10px] uppercase tracking-[.2em] text-[#293342]/50">
            Explore the collection
          </span>

          <span className="mono text-[10px] uppercase tracking-widest text-[#293342]/50">
            {String(projects.length).padStart(2, "0")} Projects
            <span className="ml-3">← Scroll →</span>
          </span>
        </div>

        {/* HORIZONTAL CAROUSEL */}
        <div className="project-carousel relative">
          <div
            className="
        grid grid-flow-col
        auto-cols-[85%]
        gap-4
        overflow-x-auto
        overflow-y-hidden
        snap-x snap-mandatory
        pb-6
        md:auto-cols-[calc((100%-1rem)/2)]
        lg:auto-cols-[calc((100%-3rem)/3)]
      "
            style={{ scrollbarWidth: "thin" }}
          >
            {projects.map((project, index) => {
              const isActive = activeProject === index;
              const hasActive = activeProject !== null;

              return (
                <MotionIn key={project.title} delay={index * 0.04}>
                  <article
                    onMouseEnter={() => setActiveProject(index)}
                    onMouseLeave={() => setActiveProject(null)}
                    onFocus={() => setActiveProject(index)}
                    onBlur={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget)) {
                        setActiveProject(null);
                      }
                    }}
                    className={`
                project-card group relative flex h-[490px]
                flex-col overflow-hidden snap-start
                border border-[#293342]/20 p-5 sm:p-6
                transition-all duration-500 ease-out
                ${isActive ? "scale-[1.015] shadow-2xl z-10" : ""}
                ${hasActive && !isActive
                        ? "brightness-[0.48] blur-[1px] scale-[0.98]"
                        : "brightness-100"
                      }
              `}
                    style={{ backgroundColor: project.color }}
                    data-testid={`card-project-${index}`}
                  >
                    {/* TOP DETAILS */}
                    <div className="relative z-10 flex items-start justify-between">
                      <span className="mono text-xs text-[#293342]/55">
                        {project.number}
                      </span>

                      <span className="mono text-[10px] uppercase tracking-[.15em] text-[#293342]/55">
                        {project.year}
                      </span>
                    </div>

                    {/* ABSTRACT DECORATION */}
                    <div
                      className={`
                  pointer-events-none absolute -right-10 top-16
                  h-48 w-48 rounded-full border-[24px]
                  opacity-20 transition-transform duration-700
                  ${isActive ? "scale-125 rotate-45" : ""}
                `}
                      style={{ borderColor: project.accent }}
                    />

                    <div
                      className={`
                  pointer-events-none absolute right-12 top-28
                  h-28 w-28 rotate-12 border-2 opacity-60
                  transition-transform duration-700
                  ${isActive ? "rotate-45 scale-125" : ""}
                `}
                      style={{ borderColor: project.accent }}
                    />

                    {/* CARD CONTENT */}
                    <div className="relative z-10 mt-14 bg-red-300 flex flex-1 flex-col">
                      <div
                        className="eyebrow"
                        style={{ color: project.accent }}
                      >
                        {project.type}
                      </div>

                      <h3 className="display mt-2 text-3xl leading-tight tracking-tight sm:text-4xl">
                        {project.title}
                      </h3>

                      {/* DESCRIPTION */}
                      <div className="mt-4">
                        <p
                          className={`text-sm leading-6 text-[#293342]/70 ${expandedProject === index
                            ? "max-h-28 overflow-y-auto pr-1"
                            : "line-clamp-4"
                            }`}
                        >
                          {project.description}
                        </p>

                        {project.description?.length > 110 && (
                          <button
                            onClick={() =>
                              setExpandedProject(
                                expandedProject === index ? null : index
                              )
                            }
                            className="mt-2 mono text-[9px] uppercase tracking-widest underline underline-offset-4 opacity-70 hover:opacity-100"
                          >
                            {expandedProject === index ? "Show less ↑" : "Read more ↓"}
                          </button>
                        )}
                      </div>

                      {/* TECHNOLOGY STACK */}
                      <div className="mt-auto pt-5">
                        <div className="flex flex-wrap gap-2">
                          {project.stack.map((item) => (
                            <span
                              key={item}
                              className="border border-[#293342]/20 px-2 py-1 mono text-[9px] uppercase tracking-wide"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* CARD FOOTER */}
                    <div className="relative z-10 mt-5 flex items-center justify-between border-t border-[#293342]/20 pt-4">
                      <span className="mono text-[9px] uppercase tracking-widest text-[#293342]/50">
                        Project {project.number}
                      </span>

                      <div className="flex gap-2">
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ink-button inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold"
                          >
                            Code <ArrowUpRight size={14} />
                          </a>
                        )}

                        {project.live && (
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ink-button inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold"
                          >
                            Live <ArrowUpRight size={14} />
                          </a>
                        )}
                      </div>
                    </div>

                  </article>
                </MotionIn>
              );
            })}
          </div>
        </div>

        {/* BOTTOM INDICATOR */}
        <div className="mt-5 flex items-center justify-between">
          <span className="mono text-[9px] uppercase tracking-widest text-[#293342]/45">
            Drag to explore
          </span>

          <span className="mono text-[9px] uppercase tracking-widest text-[#a35a4f]">
            End of collection — {String(projects.length).padStart(2, "0")}
          </span>
        </div>
      </section>




      <section id="toolkit" className="bg-[#d5e4d8]">
        <div className="mx-auto max-w-[1380px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
          <MotionIn>
            <SectionLabel number="03">The working toolkit</SectionLabel>
            <div className="grid gap-12 lg:grid-cols-[.7fr_1.3fr]">
              <h2 className="display max-w-md text-5xl leading-[.95] sm:text-7xl">
                Good tools.
                <br />
                <i>Better instincts.</i>
              </h2>
              <div>
                <p className="max-w-xl text-lg leading-8 text-[#293342]/70">
                  I work across the stack, following the problem instead of guarding a layer. This
                  is the current arrangement of tools on my desk.
                </p>
                <div className="mt-10 grid max-w-3xl grid-cols-2 gap-x-5 gap-y-0 sm:grid-cols-3">
                  {[
                    ['01', 'Full-stack', 'Mongo · Express · React · Node'],
                    ['02', 'Frontend', 'Next.js · modern UI'],
                    ['03', 'Backend', 'APIs · Socket.io · DBMS'],
                    ['04', 'DevOps', 'Docker · Kubernetes · AWS'],
                    ['05', 'Automation', 'GitHub Actions · CI/CD'],
                    ['06', 'Languages', 'C++ · Java · Python'],
                  ].map(([num, title, detail]) => (
                    <div key={num} className="border-t border-[#293342]/25 py-5">
                      <div className="mono text-[10px] text-[#a35a4f]">{num}</div>
                      <div className="mt-2 text-lg font-semibold">{title}</div>
                      <div className="mt-1 text-xs leading-5 text-[#293342]/60">{detail}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </MotionIn>
          <MotionIn delay={0.15} className="mt-16 border-y border-[#293342]/25 py-5">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <span className="mono text-[10px] uppercase tracking-widest text-[#a35a4f]">
                Also in the kit
              </span>
              {['OOP', 'DBMS', 'Socket.io', 'Competitive programming', 'Performance', 'Curiosity'].map(
                (skill, index) => (
                  <span key={skill} className="text-sm text-[#293342]/72">
                    {skill}
                    {index < 5 && <span className="ml-5 text-[#a35a4f]">·</span>}
                  </span>
                ),
              )}
            </div>
          </MotionIn>
        </div>
      </section>

      <section id="path" className="mx-auto max-w-[1380px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <MotionIn>
          <SectionLabel number="04">The path so far</SectionLabel>
          <div className="grid gap-14 lg:grid-cols-[.7fr_1.3fr]">
            <div>
              <h2 className="display text-5xl leading-[.95] sm:text-7xl">
                Small steps.
                <br />
                <span className="text-[#3c7662]">Real mileage.</span>
              </h2>
              <p className="mt-8 max-w-sm text-sm leading-6 text-[#293342]/65">
                From school in Sagar to building in Bhopal, every stop has made the next problem
                more interesting.
              </p>
            </div>
            <div className="timeline-line relative space-y-0 pl-9">
              {experience.map((item, index) => (
                <MotionIn
                  key={item.company}
                  delay={index * 0.08}
                  className="relative border-b border-[#293342]/15 pb-8 pt-1 first:pt-0"
                >
                  <span className="timeline-dot absolute -left-[1px] top-1 grid h-4 w-4 place-items-center rounded-full border border-[#a35a4f] bg-[#f4f0e5]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#a35a4f]" />
                  </span>
                  <div className="mono text-[10px] tracking-[.12em] text-[#a35a4f]">
                    {item.period}
                  </div>
                  <div className="mt-2 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-semibold">{item.role}</h3>
                      <p className="mt-1 text-sm text-[#293342]/60">{item.company}</p>
                    </div>
                    <span className="hidden border border-[#293342]/20 px-2 py-1 mono text-[10px] text-[#293342]/60 sm:block">
                      {item.mark}
                    </span>
                  </div>
                </MotionIn>
              ))}
            </div>
          </div>
        </MotionIn>
      </section>

      <section className="bg-[#e7d6a5]">
        <div className="mx-auto max-w-[1380px] px-5 py-24 sm:px-8 lg:px-12 lg:py-28">
          <MotionIn>
            <SectionLabel number="05">Proof of curiosity</SectionLabel>
            <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
              <div>
                <h2 className="display text-5xl leading-[.95] sm:text-7xl">
                  Receipts
                  <br />
                  from the <i>rabbit holes.</i>
                </h2>
                <p className="mt-7 max-w-sm text-sm leading-6 text-[#293342]/65">
                  Certifications, side quests, and the occasional deep dive that turns into a
                  useful tool.
                </p>
              </div>
              <div className="grid gap-x-8 sm:grid-cols-2">
                {certifications.map((cert, index) => (
                  <div key={cert} className="group flex gap-4 border-t border-[#293342]/25 py-5">
                    <span className="mono text-[10px] text-[#a35a4f]">0{index + 1}</span>
                    <div className="text-sm leading-5 group-hover:text-[#a35a4f]">{cert}</div>
                    <ArrowUpRight
                      size={15}
                      className="ml-auto shrink-0 opacity-40 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </div>
                ))}
              </div>
            </div>
          </MotionIn>
        </div>
      </section>

      <section className="bg-[#293342] text-[#f4f0e5]">
        <div className="mx-auto grid max-w-[1380px] gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[1.1fr_.9fr] lg:px-12 lg:py-32">
          <MotionIn>
            <SectionLabel number="06">A live margin note</SectionLabel>
            <h2 className="display max-w-xl text-5xl leading-[.95] text-[#e7d6a5] sm:text-7xl">
              What&apos;s on
              <br />
              the bench?
            </h2>
            <div className="mt-10 flex flex-wrap gap-2">
              {(['now', 'learn', 'play'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveNote(tab)}
                  className={`border px-4 py-2 mono text-[10px] uppercase tracking-[.14em] transition-colors ${activeNote === tab
                    ? 'border-[#eb725b] bg-[#eb725b] text-[#f4f0e5]'
                    : 'border-[#f4f0e5]/25 text-[#f4f0e5]/60 hover:border-[#e7d6a5]'
                    }`}
                  data-testid={`button-note-${tab}`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div className="mt-8 min-h-[108px] max-w-xl border-l-2 border-[#eb725b] pl-5 text-base leading-7 text-[#f4f0e5]/75">
              {activeNote === 'now' &&
                'Turning deployment workflows into a calmer part of the creative process — Docker, GitHub Actions, and cloud deployments in rotation.'}
              {activeNote === 'learn' &&
                'Going deeper on Kubernetes, systems thinking, and the small performance choices that compound into a better product.'}
              {activeNote === 'play' &&
                'Gaming, competitive programming in C++, and poking at the edges of how things work. Curiosity is part of the stack.'}
            </div>
          </MotionIn>
          <MotionIn delay={0.12} className="relative flex min-h-[300px] items-center justify-center">
            <div className="grid-paper absolute inset-5 rotate-3 border border-[#f4f0e5]/20 opacity-40" />
            <div className="float-object-alt relative w-64 rotate-[-5deg] border border-[#293342] bg-[#f4f0e5] p-5 text-[#293342] object-shadow">
              <div className="flex justify-between">
                <span className="mono text-[9px] uppercase tracking-widest">lab note / 006</span>
                <span className="text-[#eb725b]">
                  <Play size={14} fill="currentColor" />
                </span>
              </div>
              <p className="display mt-9 text-3xl leading-tight">
                &ldquo;The best interface is a small act of hospitality.&rdquo;
              </p>
              <div className="mt-9 border-t border-[#293342]/20 pt-3 mono text-[9px] text-[#293342]/55">
                — found while building
              </div>
            </div>
          </MotionIn>
        </div>
      </section>

      <section id="contact" className="relative overflow-hidden bg-[#eb725b] text-[#293342]">
        <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full border-[40px] border-[#f4f0e5]/20" />
        <div className="absolute bottom-[-90px] left-[-30px] h-64 w-64 rounded-full border-[30px] border-[#293342]/10" />
        <div className="relative mx-auto max-w-[1380px] px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
          <MotionIn>
            <SectionLabel number="07">Open channel</SectionLabel>
            <div className="max-w-4xl">
              <h2 className="display text-[clamp(3.5rem,9vw,8.5rem)] leading-[.82] tracking-[-.06em]">
                Let&apos;s build
                <br />
                <span className="text-[#f4f0e5]">the next thing.</span>
              </h2>
              <p className="mt-10 max-w-md text-lg leading-7 text-[#293342]/72">
                Have a product, a strange idea, or a problem with too many moving parts? I&apos;d
                like to hear the version that&apos;s still on paper.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <a
                  href="mailto:mishrasuyash013@gmail.com"
                  className="inline-flex items-center gap-3 border border-[#293342] bg-[#293342] px-5 py-3 text-sm font-semibold text-[#f4f0e5] transition-transform hover:-translate-y-1"
                  data-testid="link-contact-email"
                >
                  <Mail size={16} /> mishrasuyash013@gmail.com
                </a>
                <button
                  onClick={copyEmail}
                  className="inline-flex items-center gap-3 border border-[#293342]/50 px-5 py-3 text-sm font-semibold transition-transform hover:-translate-y-1"
                  data-testid="button-copy-email"
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}{' '}
                  {copied ? 'Copied' : 'Copy email'}
                </button>
              </div>
            </div>
          </MotionIn>
          <MotionIn
            delay={0.14}
            className="mt-20 flex flex-col justify-between gap-6 border-t border-[#293342]/30 pt-5 sm:flex-row sm:items-end"
          >
            <div>
              <div className="mono text-[10px] uppercase tracking-[.16em]">Based in</div>
              <div className="mt-2 text-sm">Bhopal, Madhya Pradesh, India</div>
            </div>
            <div className="flex gap-5">
              <a
                href="https://www.linkedin.com/in/mishrasuyash013"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold hover:text-[#f4f0e5]"
                data-testid="link-linkedin"
              >
                <Linkedin size={16} /> LinkedIn
              </a>
              <a
                href="https://mishrasuyash013.wixstudio.com/portfolio"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold hover:text-[#f4f0e5]"
                data-testid="link-existing-portfolio"
              >
                Existing portfolio <ArrowUpRight size={15} />
              </a>
            </div>
          </MotionIn>
        </div>
      </section>

      <footer className="bg-[#293342] px-5 py-6 text-[#f4f0e5]/55 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-[1380px] flex-col justify-between gap-3 sm:flex-row">
          <span className="mono text-[10px] uppercase tracking-[.16em]">
            Suyash Mishra / field notes
          </span>
          <span className="mono text-[10px]">Made with curiosity · Bhopal, India</span>
          <a
            href="https://www.linkedin.com/in/mishrasuyash013"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-[10px] hover:text-[#e7d6a5]"
            data-testid="link-footer-linkedin"
          >
            <Linkedin size={12} /> find me online
          </a>
        </div>
      </footer>
    </main>
  );
}
