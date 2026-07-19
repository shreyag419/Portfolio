import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { achievementsData } from '../../data/achievements';

const Recognition = () => {
  const [selectedImg, setSelectedImg] = useState(null);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') setSelectedImg(null);
    };
    if (selectedImg) {
      window.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [selectedImg]);

  return (
    <section id="recognition" className="section border-b border-white/[0.02]" style={{ background: 'var(--bg-raised)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div className="mb-16 md:mb-20">
          <motion.p
            className="section-label"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            recognition
          </motion.p>
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
          >
            Milestones
          </motion.h2>
          <motion.p
            className="section-desc"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Hackathons, internships, certifications, and accomplishments that mark my continuous learning journey.
          </motion.p>
        </div>

        {/* Spacious Grid layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {achievementsData.map((cert, i) => {
            const isLarge = i < 2;
            return (
              <motion.div
                key={cert.id}
                className="card group overflow-hidden cursor-pointer bg-white/[0.01] hover:border-white/10 transition-all duration-300 relative flex flex-col justify-between"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.5 }}
                onClick={() => setSelectedImg(cert.img)}
                onKeyDown={(e) => { if (e.key === 'Enter') setSelectedImg(cert.img); }}
                tabIndex={0}
                role="button"
                aria-label={`View ${cert.title}`}
              >
                <div>
                  <div className="relative overflow-hidden border-b border-white/[0.03]">
                    <img
                      src={cert.img}
                      alt={cert.title}
                      loading="lazy"
                      className={`w-full object-cover transition-transform duration-700 group-hover:scale-103 ${isLarge ? 'h-56 md:h-64' : 'h-48 md:h-52'}`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-raised)]/90 via-transparent to-transparent opacity-60 pointer-events-none" />
                  </div>
                  
                  <div className="p-6 md:p-7 pb-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-base md:text-lg font-bold text-[var(--text-primary)]" style={{ fontFamily: 'var(--font-heading)' }}>
                        {cert.title}
                      </h3>
                      <span className="font-mono text-[0.62rem] font-bold text-[var(--accent-soft)] uppercase tracking-wider bg-[var(--accent-glow)] px-2 py-0.5 rounded border border-[var(--border-accent)]">
                        {cert.category}
                      </span>
                    </div>
                    <p className="text-xs md:text-sm text-[var(--text-secondary)] leading-relaxed">
                      {cert.description}
                    </p>
                  </div>
                </div>

                <div className="p-6 md:p-7 pt-0 flex justify-end">
                  <span className="text-[0.68rem] font-mono text-[var(--text-muted)] group-hover:text-[var(--accent-soft)] transition-colors duration-250">
                    Click to view credential →
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div
            className="fixed inset-0 z-[1001] flex items-center justify-center bg-[rgba(0,0,0,0.92)] backdrop-blur-sm p-6 cursor-pointer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImg(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Certificate preview"
          >
            <motion.img
              src={selectedImg}
              alt="Certificate"
              className="max-w-[90vw] max-h-[85vh] object-contain rounded-xl shadow-2xl cursor-default border border-white/5"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              onClick={(e) => e.stopPropagation()}
            />
            <button
              onClick={() => setSelectedImg(null)}
              className="absolute top-6 right-6 w-11 h-11 flex items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/60 hover:text-white text-lg transition-colors cursor-pointer"
              aria-label="Close"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Recognition;