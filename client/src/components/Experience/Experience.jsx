import React from 'react';
import { motion } from 'framer-motion';
import { experienceData } from '../../data/experience';

const ExperienceContent = ({ item, isEven }) => {
  return (
    <motion.div
      className={`flex flex-col ${isEven ? 'md:items-end md:text-right' : 'md:items-start md:text-left'} items-start text-left`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5 }}
    >
      {/* Date shown on mobile only */}
      <span className="md:hidden font-mono text-xs text-[var(--accent-soft)] mb-2 font-semibold tracking-wider">
        {item.period}
      </span>
      
      {/* Type badge */}
      <span className="text-[0.62rem] font-mono font-bold uppercase tracking-widest px-2.5 py-1 rounded bg-white/[0.03] text-[var(--text-muted)] border border-white/[0.04] mb-3 select-none">
        {item.type}
      </span>

      {/* Role */}
      <h3 className="text-xl md:text-2xl font-extrabold text-[var(--text-primary)] mb-1 leading-tight" style={{ fontFamily: 'var(--font-heading)' }}>
        {item.role}
      </h3>

      {/* Organization */}
      <p className="text-[var(--accent-soft)] font-medium text-sm mb-4">
        {item.organization}
      </p>

      {/* Description */}
      <p className={`text-sm text-[var(--text-secondary)] leading-relaxed mb-5 max-w-[520px]`}>
        {item.description}
      </p>

      {/* Highlights */}
      <ul className={`flex flex-col gap-2.5 ${isEven ? 'md:items-end' : 'md:items-start'} items-start`}>
        {item.achievements.map((ach) => (
          <li key={ach} className={`flex items-center gap-2.5 text-xs text-[var(--text-secondary)] ${isEven ? 'md:flex-row-reverse' : ''}`}>
            <span className="w-1.5 h-1.5 rounded-full flex-shrink-0 bg-[var(--accent-soft)] group-hover:scale-110 transition-transform" />
            <span className="leading-normal">{ach}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
};

const ExperienceDate = ({ date, isEven }) => {
  return (
    <motion.div
      className={`hidden md:block font-mono text-sm font-semibold tracking-wider text-[var(--accent-soft)] ${isEven ? 'text-left' : 'text-right'} select-none py-1`}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      {date}
    </motion.div>
  );
};

const Experience = () => {
  return (
    <section id="experience" className="section bg-lines relative overflow-hidden">
      {/* Background soft glow orbs */}
      <div className="absolute top-[20%] left-[10%] w-[350px] h-[350px] rounded-full bg-[var(--accent)] opacity-[0.03] blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[300px] h-[300px] rounded-full bg-emerald-500 opacity-[0.02] blur-[100px] pointer-events-none" />

      <div className="container">
        
        {/* Section Header */}
        <div className="mb-24 md:mb-32">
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

        {/* Clean Alternating Vertical Timeline */}
        <div className="relative max-w-[960px] mx-auto mt-8 px-4 md:px-0">
          
          {/* Main vertical timeline line */}
          <div className="absolute left-[16px] md:left-1/2 top-4 bottom-4 w-[2px] bg-gradient-to-b from-white/20 via-white/10 to-transparent -translate-x-1/2 pointer-events-none" />

          {/* Timeline Items */}
          <div className="flex flex-col gap-24 md:gap-32">
            {experienceData.map((item, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={item.id}
                  className="relative flex flex-col md:flex-row items-start md:justify-between group"
                >
                  
                  {/* Timeline Milestone Node Circle */}
                  <div className="absolute left-[16px] md:left-1/2 top-1.5 md:top-2.5 -translate-x-1/2 z-10 flex flex-col items-center">
                    <motion.div
                      className="w-5.5 h-5.5 rounded-full border-2 border-[var(--accent-soft)] bg-[var(--bg-base)] flex items-center justify-center shadow-lg relative cursor-default"
                      whileInView={{ scale: [0.8, 1] }}
                      whileHover={{ scale: 1.25 }}
                      viewport={{ once: true }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                      style={{
                        boxShadow: '0 0 12px rgba(167, 139, 250, 0.3)'
                      }}
                    >
                      <div className="w-2.5 h-2.5 rounded-full bg-[var(--accent-soft)]" />
                    </motion.div>
                  </div>

                  {/* Left Column Content (or Date) */}
                  <div className={`w-full md:w-[calc(50%-3rem)] pl-12 md:pl-0 ${isEven ? '' : 'md:hidden'}`}>
                    {isEven ? (
                      <ExperienceContent item={item} isEven={isEven} />
                    ) : (
                      <ExperienceDate date={item.period} isEven={isEven} />
                    )}
                  </div>

                  {/* Right Column Content (or Date) */}
                  <div className={`w-full md:w-[calc(50%-3rem)] pl-12 md:pl-0 ${!isEven ? '' : 'hidden md:block'}`}>
                    {!isEven ? (
                      <ExperienceContent item={item} isEven={isEven} />
                    ) : (
                      <ExperienceDate date={item.period} isEven={isEven} />
                    )}
                  </div>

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
