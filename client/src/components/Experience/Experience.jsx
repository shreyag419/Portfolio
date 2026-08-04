import React from 'react';
import { motion } from 'framer-motion';
import { HiBriefcase, HiAcademicCap, HiUserGroup } from 'react-icons/hi2';
import { experienceData } from '../../data/experience';

const typeConfig = {
  internship: { icon: HiBriefcase, color: 'var(--accent-soft)', label: 'Internship' },
  volunteer: { icon: HiUserGroup, color: '#34d399', label: 'Volunteer' },
  education: { icon: HiAcademicCap, color: '#fbbf24', label: 'Education' }
};

const Experience = () => {
  return (
    <section id="experience" className="section bg-lines relative">
      <div className="container">
        
        {/* Section Header */}
        <div className="mb-16 md:mb-20">
          <motion.p
            className="section-label"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            experience
          </motion.p>
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
          >
            My journey
          </motion.h2>
          <motion.p
            className="section-desc"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            The experiences that have shaped my growth as a developer—from learning fundamentals to building real-world software.
          </motion.p>
        </div>

        {/* Clean Single-Column Vertical Timeline */}
        <div className="relative max-w-[760px] pl-6 md:pl-10">
          
          {/* Continuous vertical timeline line */}
          <div className="absolute left-[15px] md:left-[23px] top-3 bottom-3 w-[2px] bg-gradient-to-b from-white/20 via-white/10 to-transparent pointer-events-none" />

          {/* Timeline Items List */}
          <div className="flex flex-col gap-10 md:gap-14">
            {experienceData.map((item, idx) => {
              const config = typeConfig[item.type] || typeConfig.internship;
              const Icon = config.icon;

              return (
                <motion.div
                  key={item.id}
                  className="relative pl-10 md:pl-14 group"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                >
                  {/* Timeline Node Circle */}
                  <div
                    className="absolute left-0 top-1 w-8 h-8 md:w-10 md:h-10 rounded-full border-2 bg-[var(--bg-base)] flex items-center justify-center -translate-x-1/2 z-10 transition-transform duration-300 group-hover:scale-110"
                    style={{ borderColor: config.color }}
                  >
                    <Icon className="text-xs md:text-sm" style={{ color: config.color }} />
                  </div>

                  {/* Single-Column Card */}
                  <div className="card p-6 md:p-8 bg-white/[0.01] border border-white/[0.05] hover:border-white/10 transition-all duration-300">
                    
                    {/* Period & Type metadata row */}
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <span className="font-mono text-xs font-semibold text-[var(--accent-soft)] bg-[var(--accent-glow)] px-3 py-1 rounded-full border border-[var(--border-accent)]">
                        {item.period}
                      </span>
                      <span className="text-[0.65rem] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-white/[0.03] text-[var(--text-muted)] border border-white/[0.04]">
                        {config.label}
                      </span>
                    </div>

                    {/* Role & Organization */}
                    <h3 className="text-xl md:text-2xl font-bold text-[var(--text-primary)] mb-1" style={{ fontFamily: 'var(--font-heading)' }}>
                      {item.role}
                    </h3>
                    <p className="text-[var(--accent-soft)] font-medium text-sm mb-4">
                      {item.organization}
                    </p>

                    {/* Impact / Description */}
                    <p className="text-sm md:text-[0.95rem] text-[var(--text-secondary)] leading-relaxed mb-6">
                      {item.impact || item.description}
                    </p>

                    {/* Achievements */}
                    {item.achievements && item.achievements.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-4 border-t border-white/[0.04]">
                        {item.achievements.map((ach) => (
                          <span
                            key={ach}
                            className="text-[0.7rem] font-medium text-[var(--text-muted)] bg-white/[0.015] px-3 py-1 rounded-md border border-white/[0.04]"
                          >
                            {ach}
                          </span>
                        ))}
                      </div>
                    )}

                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};

export default Experience;
