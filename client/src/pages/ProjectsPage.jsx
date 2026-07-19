import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaGithub, FaExternalLinkAlt, FaArrowLeft } from 'react-icons/fa';
import { HiArrowLongRight, HiArrowLongDown } from 'react-icons/hi2';
import { projectsData } from '../data/projects';

const ProjectCaseStudyCard = ({ project, index }) => (
  <motion.article
    className="card overflow-hidden border border-white/[0.05] bg-white/[0.01] shadow-[0_20px_45px_rgba(0,0,0,0.3)] mb-10"
    initial={{ opacity: 0, y: 35 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ delay: index * 0.08, duration: 0.6 }}
  >
    {/* Top accent border line */}
    <div className="h-[3px] w-full" style={{ background: `linear-gradient(90deg, ${project.color}, transparent 60%)` }} />

    <div className="p-8 md:p-10 lg:p-12">
      {/* Header section with image & basic info */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start mb-8 pb-8 border-b border-white/[0.04]">
        
        {/* Left text */}
        <div className="lg:col-span-7 flex flex-col justify-between h-full">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="font-mono text-[0.62rem] uppercase tracking-wider text-[var(--accent-soft)]">
                {project.subtitle}
              </span>
              <span className="text-[0.62rem] text-white/20 select-none">|</span>
              <span className="font-mono text-[0.62rem] text-[var(--text-muted)] uppercase tracking-wider">
                System Showcase
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-[var(--text-primary)] mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
              {project.title}
            </h2>
            <p className="text-sm md:text-base text-[var(--text-secondary)] leading-relaxed mb-6">
              {project.description}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold bg-white/[0.02] border border-white/[0.06] hover:border-white/15 px-4.5 py-2.5 rounded-full hover:bg-white/[0.05] transition-all"
            >
              <FaGithub size={14} /> Repository
            </a>
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold bg-white/[0.02] border border-white/[0.06] hover:border-white/15 px-4.5 py-2.5 rounded-full hover:bg-white/[0.05] transition-all"
            >
              <FaExternalLinkAlt size={11} /> Launch demo
            </a>
          </div>
        </div>

        {/* Right image */}
        <div className="lg:col-span-5 relative rounded-xl overflow-hidden border border-white/[0.06] bg-black">
          <img
            src={project.image}
            alt={project.title}
            className="w-full aspect-[16/10] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-base)]/80 via-transparent to-transparent opacity-40 pointer-events-none" />
        </div>

      </div>

      {/* Grid: Problem/Solution and Technical insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        {/* Left: Problem & Solution */}
        <div className="p-6 rounded-xl bg-white/[0.005] border border-white/[0.03]">
          <h3 className="font-mono text-[0.68rem] text-[var(--text-muted)] uppercase tracking-wider mb-3.5">// Problem & Approach</h3>
          <div className="flex flex-col gap-4">
            <div>
              <span className="text-[0.62rem] font-mono text-[var(--accent-soft)] uppercase tracking-wider block mb-1">Critical Challenge:</span>
              <p className="text-xs md:text-sm text-[var(--text-secondary)] leading-relaxed">
                {project.problem}
              </p>
            </div>
            <div className="border-t border-white/5 pt-3">
              <span className="text-[0.62rem] font-mono text-[var(--accent-soft)] uppercase tracking-wider block mb-1">Our Strategy:</span>
              <p className="text-xs md:text-sm text-[var(--text-secondary)] leading-relaxed">
                {project.solution || project.approach}
              </p>
            </div>
          </div>
        </div>

        {/* Right: Contribution & Technical Depth */}
        <div className="p-6 rounded-xl bg-white/[0.005] border border-white/[0.03]">
          <h3 className="font-mono text-[0.68rem] text-[var(--text-muted)] uppercase tracking-wider mb-3.5">// Engineering Role & Details</h3>
          <div className="flex flex-col gap-4">
            <div>
              <span className="text-[0.62rem] font-mono text-[var(--accent-soft)] uppercase tracking-wider block mb-1">My Direct Contribution:</span>
              <p className="text-xs md:text-sm text-[var(--text-secondary)] leading-relaxed">
                {project.contribution || "Designed and implemented core components, setup frontend routing configurations, and managed mock integrations."}
              </p>
            </div>
            <div className="border-t border-white/5 pt-3">
              <span className="text-[0.62rem] font-mono text-[var(--accent-soft)] uppercase tracking-wider block mb-1">Why it is technically interesting:</span>
              <p className="text-xs md:text-sm text-[var(--text-secondary)] leading-relaxed">
                {project.whyInteresting}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Workflow timeline pipeline */}
      <div className="p-5 rounded-xl bg-white/[0.01] border border-white/[0.03] mb-8">
        <h4 className="text-[0.66rem] font-mono text-[var(--text-muted)] uppercase tracking-wider block mb-4">
          Pipeline Flow Sequence:
        </h4>
        <div className="flex flex-col md:flex-row items-center justify-between gap-2.5">
          {project.workflow.map((item, idx) => {
            const isLast = idx === project.workflow.length - 1;
            return (
              <React.Fragment key={idx}>
                <div className="flex-1 w-full p-3 rounded-lg border border-white/[0.03] bg-white/[0.005] text-center hover:bg-white/[0.02] transition-colors">
                  <h5 className="text-[0.7rem] font-bold text-[var(--text-primary)] mb-0.5">{item.step}</h5>
                  <p className="text-[0.58rem] text-[var(--text-secondary)]">{item.desc}</p>
                </div>
                {!isLast && (
                  <div className="text-white/10 flex-shrink-0">
                    <HiArrowLongRight className="hidden md:block text-sm" />
                    <HiArrowLongDown className="md:hidden text-sm" />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Tech Stack */}
      <div className="flex flex-wrap gap-1.5 pt-6 border-t border-white/[0.04]">
        {project.techStack.map((tech) => (
          <span
            key={tech}
            className="text-[0.62rem] font-mono font-medium bg-white/[0.02] border border-white/[0.04] text-[var(--text-secondary)] px-3 py-1 rounded-full"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  </motion.article>
);

const ProjectsPage = () => {
  return (
    <div className="pt-28 pb-16 bg-lines relative min-h-screen">
      {/* Background glow orbs */}
      <div className="absolute top-[10%] right-[10%] w-[400px] h-[400px] rounded-full bg-[var(--accent)] opacity-[0.02] blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[10%] w-[350px] h-[350px] rounded-full bg-cyan-500 opacity-[0.015] blur-[120px] pointer-events-none" />

      <div className="container relative z-10">
        
        {/* Back Link button */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-12"
        >
          <Link to="/" className="btn-ghost text-xs font-semibold uppercase tracking-wider flex items-center gap-2 hover:translate-x-[-2px] transition-transform w-fit">
            <FaArrowLeft size={11} /> Back to home
          </Link>
        </motion.div>

        {/* Page Header */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05, duration: 0.6 }}
        >
          <p className="section-label">case studies</p>
          <h1 className="text-4xl md:text-5.5xl font-black tracking-tight mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
            Engineering Portfolios
          </h1>
          <p className="text-[var(--text-secondary)] text-base md:text-lg max-w-[620px] leading-relaxed">
            Deep-dives into specific problems, architectures, workflows, and outcomes for the applications I have designed and deployed.
          </p>
        </motion.div>

        {/* Project Case Studies list */}
        <div className="flex flex-col gap-6">
          {projectsData.map((project, i) => (
            <ProjectCaseStudyCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectsPage;
