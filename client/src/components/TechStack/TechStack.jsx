import React from 'react';
import { motion } from 'framer-motion';
import { SiCplusplus, SiPython, SiJavascript, SiHtml5, SiCss, SiReact, SiVite, SiTailwindcss, SiFigma, SiNodedotjs, SiExpress, SiMysql, SiMongodb, SiFirebase, SiGithub, SiGit } from 'react-icons/si';
import { HiSparkles, HiChartBar } from 'react-icons/hi2';

const categories = [
  {
    name: 'Languages',
    items: [
      { name: 'C++', icon: SiCplusplus },
      { name: 'Python', icon: SiPython },
      { name: 'JavaScript', icon: SiJavascript },
      { name: 'HTML', icon: SiHtml5 },
      { name: 'CSS', icon: SiCss }
    ]
  },
  {
    name: 'Frontend',
    items: [
      { name: 'React', icon: SiReact },
      { name: 'Vite', icon: SiVite },
      { name: 'Tailwind CSS', icon: SiTailwindcss },
      { name: 'Figma', icon: SiFigma }
    ]
  },
  {
    name: 'Backend',
    items: [
      { name: 'Node.js', icon: SiNodedotjs },
      { name: 'Express', icon: SiExpress }
    ]
  },
  {
    name: 'AI / ML',
    items: [
      { name: 'Machine Learning', icon: HiSparkles },
      { name: 'Data Analysis', icon: HiChartBar }
    ]
  },
  {
    name: 'Data',
    items: [
      { name: 'MySQL', icon: SiMysql },
      { name: 'MongoDB', icon: SiMongodb },
      { name: 'Firebase', icon: SiFirebase }
    ]
  },
  {
    name: 'Tools',
    items: [
      { name: 'Git', icon: SiGit },
      { name: 'GitHub', icon: SiGithub }
    ]
  }
];

const TechStack = () => {
  return (
    <section id="tech" className="section border-b border-white/[0.02]" style={{ background: 'var(--bg-raised)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div className="mb-16 md:mb-20">
          <motion.p
            className="section-label"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            tech stack
          </motion.p>
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
          >
            Tools of the trade
          </motion.h2>
          <motion.p
            className="section-desc"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            The technologies I rely on to transform ideas into scalable, intuitive, and impactful products.
          </motion.p>
        </div>

        {/* Tech Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {categories.map((cat, catIdx) => (
            <motion.div
              key={cat.name}
              className="card p-6 md:p-8 hover:border-white/10 transition-all duration-300 relative overflow-hidden bg-white/[0.01]"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIdx * 0.05, duration: 0.5 }}
            >
              <div className="absolute top-0 left-0 w-16 h-16 bg-gradient-to-br from-white/[0.01] to-transparent pointer-events-none" />
              
              <p className="font-mono text-[0.68rem] text-[var(--text-muted)] uppercase tracking-[0.15em] mb-6 border-b border-white/5 pb-2.5">
                {cat.name}
              </p>
              
              <div className="flex flex-col gap-3.5">
                {cat.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.name}
                      className="flex items-center gap-3 text-[var(--text-secondary)] hover:text-[var(--accent-soft)] transition-colors duration-250 cursor-default group"
                      whileHover={{ x: 4 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Icon className="text-base opacity-50 group-hover:opacity-100 group-hover:scale-110 transition-all duration-200 flex-shrink-0" />
                      <span className="text-sm font-medium tracking-wide">{item.name}</span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default TechStack;
