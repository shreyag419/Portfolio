import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub } from 'react-icons/fa';
import { HiArrowLongRight, HiArrowLongDown } from 'react-icons/hi2';
import { projectsData } from '../../data/projects';

// Extract the single flagship project (VisualFind) and secondary projects
const flagshipProject = projectsData.find((p) => p.featured) || projectsData[0];
const secondaryProjects = projectsData.filter((p) => p.id !== flagshipProject.id);

// Flagship Showcase Card Component
const FlagshipShowcase = ({ project }) => {
  return (
    <motion.div
      className="w-full card overflow-hidden border border-white/[0.06] bg-white/[0.01] shadow-[0_30px_60px_rgba(0,0,0,0.4)]"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Decorative colored glow line */}
      <div className="h-[4px] w-full" style={{ background: `linear-gradient(90deg, ${project.color}, transparent 80%)` }} />

      <div className="p-8 md:p-12 lg:p-14">
        {/* Main Grid: Left Column Copy, Right Column Image/Highlight */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column (Details) */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="flex items-center gap-3.5 mb-6">
              <span className="font-mono text-[0.65rem] font-bold uppercase tracking-[0.2em] text-[var(--accent-soft)] bg-[var(--accent-glow)] px-3.5 py-1.5 rounded-full border border-[var(--border-accent)]">
                Featured System
              </span>
              <span className="text-xs font-mono text-[var(--text-muted)] tracking-wider">
                {project.subtitle}
              </span>
            </div>

            <h3 className="text-4xl md:text-5xl font-black tracking-tight text-[var(--text-primary)] mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
              {project.title}
            </h3>

            {/* Overview */}
            <p className="text-[var(--text-secondary)] text-base md:text-lg leading-relaxed mb-8">
              {project.description}
            </p>

            {/* Key Problem & Solution breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 p-6 rounded-2xl bg-white/[0.01] border border-white/[0.04]">
              <div>
                <h4 className="font-mono text-[0.68rem] text-[var(--text-muted)] uppercase tracking-wider mb-2">The Problem</h4>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {project.problem}
                </p>
              </div>
              <div className="border-t md:border-t-0 md:border-l border-white/5 pt-5 md:pt-0 md:pl-6">
                <h4 className="font-mono text-[0.68rem] text-[var(--accent-soft)] uppercase tracking-wider mb-2">The Solution</h4>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* GitHub Link */}
            <div className="flex items-center gap-4">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider bg-white/[0.03] border border-white/[0.08] hover:border-white/20 px-6 py-3 rounded-full hover:bg-white/[0.06] transition-all hover:scale-102 active:scale-98"
              >
                <FaGithub size={15} /> Source Code on GitHub
              </a>
            </div>
          </div>

          {/* Right Column (Visual Image + Highlights) */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            {/* Interactive Image Frame */}
            <div className="relative group rounded-2xl overflow-hidden border border-white/[0.08] shadow-2xl bg-black">
              <img
                src={project.image}
                alt={project.title}
                className="w-full aspect-[16/10] object-cover transition-transform duration-750 group-hover:scale-102"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-base)]/80 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Key Features list */}
            <div className="p-6 rounded-2xl bg-white/[0.01] border border-white/[0.04]">
              <h4 className="text-xs font-mono uppercase tracking-[0.15em] text-[var(--text-muted)] mb-4 border-b border-white/5 pb-2">
                Key Features & Capabilities
              </h4>
              <ul className="flex flex-col gap-3">
                {project.highlights.map((h, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-xs text-[var(--text-secondary)]">
                    <span className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style={{ backgroundColor: project.color }} />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>

        {/* Workflow Section */}
        <div className="mt-14 pt-10 border-t border-white/[0.05]">
          <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-[var(--text-muted)] mb-8 text-center">
            System Workflow Ingestion Pipeline
          </h4>

          {/* Flow cards */}
          <div className="flex flex-col lg:flex-row items-center justify-between gap-3 lg:gap-2">
            {project.workflow.map((item, idx) => {
              const isLast = idx === project.workflow.length - 1;
              return (
                <React.Fragment key={idx}>
                  {/* Step Box */}
                  <div className="w-full lg:w-[15%] p-4 rounded-xl border border-white/[0.04] bg-white/[0.01] flex flex-col items-center text-center hover:bg-white/[0.03] hover:border-white/10 transition-all duration-300 group">
                    <span className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center text-[0.65rem] font-bold text-[var(--text-muted)] mb-2.5 group-hover:bg-[var(--accent-glow)] group-hover:text-[var(--accent-soft)] transition-colors">
                      {idx + 1}
                    </span>
                    <h5 className="text-xs font-bold text-[var(--text-primary)] mb-1 select-none">
                      {item.step}
                    </h5>
                    <p className="text-[0.65rem] text-[var(--text-secondary)] leading-relaxed select-none">
                      {item.desc}
                    </p>
                  </div>

                  {/* Flow Arrow */}
                  {!isLast && (
                    <div className="flex items-center justify-center py-2 lg:py-0 text-white/15">
                      <HiArrowLongRight className="hidden lg:block text-lg animate-pulse" />
                      <HiArrowLongDown className="lg:hidden text-lg animate-pulse" />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Technical stack footer */}
        <div className="mt-12 flex flex-wrap items-center gap-2 justify-center pt-6 border-t border-white/[0.04]">
          <span className="text-xs font-mono text-[var(--text-muted)] mr-2">Technologies:</span>
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="text-[0.7rem] font-mono font-semibold px-3.5 py-1.5 rounded-full border border-white/[0.06] bg-white/[0.02] text-[var(--text-secondary)] select-none hover:text-[var(--text-primary)] hover:bg-white/[0.05] transition-all"
            >
              {tech}
            </span>
          ))}
        </div>

      </div>
    </motion.div>
  );
};

// Secondary Projects Card Grid Component
const SecondaryProjectCard = ({ project, index }) => {
  return (
    <motion.div
      className="card group overflow-hidden border border-white/[0.05] bg-white/[0.01] flex flex-col justify-between shadow-[0_16px_36px_rgba(0,0,0,0.2)]"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.08, duration: 0.6 }}
    >
      <div>
        {/* Project Image Header */}
        <div className="relative aspect-[16/9] overflow-hidden border-b border-white/[0.04] bg-black">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-base)]/90 via-transparent to-transparent opacity-60 pointer-events-none" />
        </div>

        {/* Content body */}
        <div className="p-8 md:p-9">
          <div className="flex items-start justify-between mb-5">
            <div>
              <p className="font-mono text-[0.62rem] text-[var(--text-muted)] uppercase tracking-wider mb-1">
                {project.subtitle}
              </p>
              <h4 className="text-xl md:text-2xl font-bold tracking-tight text-[var(--text-primary)]" style={{ fontFamily: 'var(--font-heading)' }}>
                {project.title}
              </h4>
            </div>
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-xl border border-white/[0.06] text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-white/[0.03] transition-all" aria-label={`${project.title} GitHub repository`}>
              <FaGithub size={16} />
            </a>
          </div>

          {/* Overview */}
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-6">
            {project.description}
          </p>

          {/* Key Features (Problem & Solution) */}
          <div className="flex flex-col gap-3.5 mb-6 pt-5 border-t border-white/[0.04]">
            <div className="text-xs leading-relaxed text-[var(--text-secondary)]">
              <strong className="text-[var(--text-primary)] font-semibold font-mono text-[0.65rem] tracking-wider uppercase block mb-1">The Problem:</strong>
              {project.problem}
            </div>
            <div className="text-xs leading-relaxed text-[var(--text-secondary)]">
              <strong className="text-[var(--text-primary)] font-semibold font-mono text-[0.65rem] tracking-wider uppercase block mb-1">Key Approach & Solution:</strong>
              {project.solution || project.approach}
            </div>
          </div>

          {/* Workflow Bar */}
          <div className="p-3.5 rounded-xl bg-white/[0.01] border border-white/[0.03] mb-2">
            <span className="text-[0.62rem] font-mono text-[var(--text-muted)] uppercase tracking-wider block mb-2">Workflow:</span>
            <div className="flex flex-wrap items-center gap-1.5 text-[0.65rem] text-[var(--text-secondary)]">
              {project.workflow.map((w, idx) => (
                <React.Fragment key={idx}>
                  <span className="font-semibold text-white/70 select-none">{w.step}</span>
                  {idx < project.workflow.length - 1 && (
                    <span className="text-white/20 select-none">→</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

        </div>
      </div>

      <div className="p-8 md:p-9 pt-0">
        <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/[0.04] mb-5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="text-[0.62rem] font-mono font-medium bg-white/[0.02] border border-white/[0.05] text-[var(--text-secondary)] px-2.5 py-1 rounded-md"
            >
              {tech}
            </span>
          ))}
        </div>
        <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-ghost border border-white/[0.06] hover:border-white/15 text-xs w-full justify-center flex items-center gap-2" aria-label={`${project.title} GitHub repository`}>
          <FaGithub size={14} /> View on GitHub
        </a>
      </div>
    </motion.div>
  );
};

const FeaturedWork = () => {
  return (
    <section id="work" className="section bg-grid border-b border-white/[0.02]">
      <div className="container">
        
        {/* Section Header */}
        <div className="mb-16 md:mb-20">
          <div>
            <motion.h2
              className="section-title"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 }}
            >
              Things I've built
            </motion.h2>
            <motion.p
              className="section-desc"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              A collection of products that reflect my approach to problem solving, engineering, and thoughtful user experiences.
            </motion.p>
          </div>
        </div>

        {/* Projects Layout */}
        <div className="flex flex-col gap-16 md:gap-24">
          {/* Showcase centerpiece */}
          <FlagshipShowcase project={flagshipProject} />

          {/* Secondary Grid */}
          <div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-9 md:gap-12">
              {secondaryProjects.map((p, idx) => (
                <SecondaryProjectCard key={p.id} project={p} index={idx} />
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default FeaturedWork;
