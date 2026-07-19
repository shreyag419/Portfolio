import React from 'react';
import { motion } from 'framer-motion';
import { HiBriefcase, HiAcademicCap, HiUserGroup } from 'react-icons/hi2';
import { experienceData } from '../../data/experience';

const typeConfig = {
  internship: { icon: HiBriefcase, color: 'var(--accent-soft)', label: 'Internship', glow: 'rgba(167, 139, 250, 0.15)' },
  volunteer: { icon: HiUserGroup, color: '#34d399', label: 'Volunteer', glow: 'rgba(52, 211, 153, 0.15)' },
  education: { icon: HiAcademicCap, color: '#fbbf24', label: 'Education', glow: 'rgba(251, 191, 36, 0.15)' }
};

const Experience = () => {
  return (
    <section id="experience" className="section bg-lines relative">
      {/* Background soft glow orbs */}
      <div className="absolute top-[20%] left-[10%] w-[350px] h-[350px] rounded-full bg-[var(--accent)] opacity-[0.03] blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[300px] h-[300px] rounded-full bg-emerald-500 opacity-[0.02] blur-[100px] pointer-events-none" />

      <div className="container">
        {/* Section Header */}
        <div className="mb-20 md:mb-28 text-center flex flex-col items-center">
          <motion.p
            className="section-label justify-center"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            journey
          </motion.p>
          <motion.h2
            className="section-title text-center"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
          >
            My journey
          </motion.h2>
          <motion.p
            className="section-desc text-center"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            The experiences that have shaped my growth as a developer—from learning fundamentals to building real-world software.
          </motion.p>
        </div>

        {/* Vertical Timeline container */}
        <div className="relative max-w-[1000px] mx-auto mt-16 px-4 md:px-0">
          
          {/* Main timeline center line */}
          <div className="absolute left-[24px] md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[var(--border)] via-white/10 to-[var(--border)] -translate-x-1/2 pointer-events-none" />

          {/* Timeline Items */}
          <div className="flex flex-col gap-16 md:gap-24">
            {experienceData.map((item, idx) => {
              const config = typeConfig[item.type] || typeConfig.internship;
              const Icon = config.icon;
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={item.id}
                  className={`relative flex flex-col md:flex-row items-stretch ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  
                  {/* Left or Right spacing column for Desktop */}
                  <div className="hidden md:block w-1/2" />

                  {/* Node Circle sitting on central timeline */}
                  <div className="absolute left-[24px] md:left-1/2 top-0 md:top-6 -translate-x-1/2 z-10 flex flex-col items-center">
                    <motion.div
                      className="w-11 h-11 rounded-full border border-white/10 bg-[var(--bg-raised)] flex items-center justify-center shadow-lg relative group-hover:scale-110 transition-transform duration-300"
                      initial={{ scale: 0.8, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, margin: "-100px" }}
                      style={{
                        boxShadow: `0 0 15px ${config.glow}, inset 0 1px 0 rgba(255,255,255,0.05)`
                      }}
                    >
                      <Icon className="text-base" style={{ color: config.color }} />
                    </motion.div>
                  </div>

                  {/* Content Card container */}
                  <motion.div
                    className={`w-full md:w-1/2 pl-12 md:pl-0 ${
                      isEven ? 'md:pr-16 text-left md:text-right' : 'md:pl-16 text-left'
                    }`}
                    initial={{ opacity: 0, x: isEven ? 30 : -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.6, type: 'spring', stiffness: 100 }}
                  >
                    
                    {/* Period text */}
                    <div className={`mb-3 flex items-center gap-3 ${
                      isEven ? 'md:justify-end' : 'justify-start'
                    }`}>
                      <span className="font-mono text-xs font-semibold tracking-wider text-[var(--accent-soft)] bg-[var(--accent-glow)] px-3 py-1 rounded-full border border-[var(--border-accent)]">
                        {item.period}
                      </span>
                      <span
                        className="text-[0.62rem] font-bold uppercase tracking-widest px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/[0.05] text-[var(--text-secondary)]"
                      >
                        {config.label}
                      </span>
                    </div>

                    {/* Card structure */}
                    <motion.div
                      whileHover={{ y: -4, scale: 1.01 }}
                      className="card p-6 md:p-8 hover:border-white/10 transition-all duration-300 shadow-[0_15px_35px_rgba(0,0,0,0.25)] relative overflow-hidden"
                    >
                      {/* Accent corner line */}
                      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-white/[0.02] to-transparent pointer-events-none" />

                      <h3 className="text-xl font-bold text-[var(--text-primary)] mb-1" style={{ fontFamily: 'var(--font-heading)' }}>
                        {item.role}
                      </h3>
                      <p className="text-[var(--accent-soft)] font-medium text-sm mb-4">
                        {item.organization}
                      </p>

                      <p className={`text-sm text-[var(--text-secondary)] leading-relaxed mb-6 ${
                        isEven ? 'md:ml-auto' : ''
                      }`} style={{ maxWidth: '480px' }}>
                        {item.impact}
                      </p>

                      {/* Achievements tags */}
                      <div className={`flex flex-wrap gap-2 ${
                        isEven ? 'md:justify-end' : 'justify-start'
                      }`}>
                        {item.achievements.map((ach) => (
                          <span
                            key={ach}
                            className="text-[0.68rem] font-medium text-[var(--text-muted)] bg-white/[0.01] hover:bg-white/[0.03] hover:text-[var(--text-secondary)] px-3 py-1 rounded-full border border-white/[0.04] transition-all select-none"
                          >
                            {ach}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </motion.div>

                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Experience;
