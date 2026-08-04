import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { HiOutlineMail } from 'react-icons/hi';
import { profile } from '../../data/profile';
import HeroVisual from '../HeroVisual/HeroVisual';

const Hero = () => {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-[112vh] flex items-center overflow-hidden bg-dots pt-32 pb-28 md:py-0">
      {/* Gradient orbs */}
      <div className="orb orb-violet w-[700px] h-[700px] top-[-10%] right-[-10%] opacity-[0.06] blur-[120px]" />
      <div className="orb orb-purple w-[500px] h-[500px] bottom-[-5%] left-[-5%] opacity-[0.05] blur-[100px]" />

      <div className="container relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-14 items-center min-h-[96vh]">
          {/* Left — Copy */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <motion.div
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-white/[0.08] bg-white/[0.02] backdrop-blur-md mb-6 w-fit"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="w-2 h-2 rounded-full bg-[var(--accent-soft)] animate-pulse" />
              <span className="font-heading text-sm font-bold tracking-tight text-[var(--text-primary)]">
                {profile.name}
              </span>
              <span className="text-xs text-white/20 select-none">|</span>
              <span className="font-mono text-xs text-[var(--text-muted)] font-medium">
                {profile.role}
              </span>
            </motion.div>

            <motion.h1
              className="font-heading text-[clamp(2.5rem,5vw,4.8rem)] font-extrabold leading-[1.06] tracking-[-0.04em] mb-7"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
            >
              Building software
              <br />
              that solves{' '}
              <span className="font-display text-[1.1em] text-[var(--accent-soft)]">real</span>
              <br />
              problems.
            </motion.h1>

            <motion.p
              className="text-[var(--text-secondary)] text-lg md:text-xl max-w-[540px] leading-relaxed mb-12"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
            >
              CS student at {profile.university}. I build full-stack products, explore AI/ML, and care deeply about craft.
            </motion.p>

            <motion.div
              className="flex flex-wrap items-center gap-5 mb-14"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
            >
              <button onClick={() => scrollTo('story')} className="btn-primary">
                Explore About me <span className="text-white/60">↓</span>
              </button>
              <button onClick={() => scrollTo('connect')} className="btn-outline">
                Get in touch
              </button>
            </motion.div>

            <motion.div
              className="flex items-center gap-3.5 mb-20"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.35 }}
            >
              {[
                { icon: FaGithub, href: profile.github, label: 'GitHub' },
                { icon: FaLinkedinIn, href: profile.linkedin, label: 'LinkedIn' },
                { icon: HiOutlineMail, href: `mailto:${profile.email}`, label: 'Email' }
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={label !== 'Email' ? '_blank' : undefined}
                  rel={label !== 'Email' ? 'noopener noreferrer' : undefined}
                  className="p-3 rounded-xl border border-white/[0.06] bg-white/[0.01] text-[var(--text-muted)] hover:text-[var(--accent-soft)] hover:border-[var(--border-accent)] hover:bg-[var(--accent-glow)] transition-all duration-300 hover:scale-105 active:scale-95"
                  aria-label={label}
                >
                  <Icon size={18} />
                </a>
              ))}
            </motion.div>

            {/* Scroll mouse indicator */}
            <motion.div
              className="flex flex-col items-start gap-2.5"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.7 }}
            >
              <span className="text-[0.66rem] font-mono text-[var(--text-muted)] tracking-[0.2em] uppercase select-none">Scroll to explore</span>
              <motion.div
                onClick={() => scrollTo('story')}
                className="w-5.5 h-9 rounded-full border-2 border-white/10 flex justify-center p-1.5 cursor-pointer hover:border-[var(--accent-soft)] transition-colors duration-300"
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="w-1 h-2 rounded-full bg-[var(--accent-soft)]" />
              </motion.div>
            </motion.div>
          </div>

          {/* Right — Interactive Dashboard Visual */}
          <div className="lg:col-span-5 relative mt-12 lg:mt-0">
            <HeroVisual />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
