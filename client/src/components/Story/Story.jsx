import React from 'react';
import { motion } from 'framer-motion';
import { HiAcademicCap, HiMapPin } from 'react-icons/hi2';
import { profile } from '../../data/profile';
import pic from '../../assets/pic.jpg';

const Story = () => {
  return (
    <section id="story" className="section border-b border-white/[0.02]">
      <div className="container">

        {/* Heading Section */}
        <div className="mb-16 md:mb-20">
          <motion.p
            className="section-label"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            about
          </motion.p>
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
          >
            The person behind the code
          </motion.h2>
          <motion.p
            className="section-desc"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            A little about who I am, what drives me, and the mindset I bring to every project.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-start">
          {/* Text content */}
          <motion.div
            className="lg:col-span-7 order-2 lg:order-1"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05, duration: 0.6 }}
          >
            {/* Positioning quote */}
            <blockquote className="font-display text-[clamp(1.8rem,3.8vw,2.5rem)] leading-[1.3] text-[var(--accent-soft)] italic mb-10 border-l-2 border-[var(--accent)] pl-6">
              "{profile.positioning}"
            </blockquote>

            {/* Bio */}
            <div className="flex flex-col gap-6 mb-10 text-[var(--text-secondary)] text-base md:text-[1.05rem] leading-[1.8] max-w-[660px]">
              {profile.bio.map((p, i) => (
                <p key={i}>
                  {p}
                </p>
              ))}
            </div>

            {/* Interests / Chips */}
            <div className="flex flex-wrap gap-2.5">
              {profile.interests.map((interest) => (
                <span key={interest} className="chip px-4 py-2 text-xs font-semibold bg-white/[0.02] hover:bg-white/[0.05] transition-all">
                  {interest}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Photo */}
          <motion.div
            className="lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.6 }}
          >
            <div className="relative w-full max-w-[420px] group">
              {/* Outer decorative borders */}
              <div className="absolute -inset-4 rounded-3xl border border-white/[0.04] opacity-50 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              
              <div className="relative rounded-2xl overflow-hidden border border-white/[0.08] shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                <img
                  src={pic}
                  alt="Shreya Goel"
                  className="w-full aspect-[4/5] object-cover transition-transform duration-700 group-hover:scale-103"
                  loading="lazy"
                />
                {/* Dark gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-base)]/80 via-transparent to-transparent opacity-60" />
              </div>
              
              {/* Info pills */}
              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap gap-2.5">
                <span className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold bg-[rgba(9,9,11,0.8)] backdrop-blur-md rounded-full border border-white/10 text-[var(--text-secondary)] shadow-lg select-none">
                  <HiMapPin className="text-[var(--accent-soft)]" size={14} /> {profile.location}
                </span>
                <span className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold bg-[rgba(9,9,11,0.8)] backdrop-blur-md rounded-full border border-white/10 text-[var(--text-secondary)] shadow-lg select-none">
                  <HiAcademicCap className="text-[var(--accent-soft)]" size={14} /> {profile.university}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Story;
