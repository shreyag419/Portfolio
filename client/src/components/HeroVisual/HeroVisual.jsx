import React, { useRef, useState, useEffect, useCallback } from 'react';
import { motion, useMotionValue, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import { SiReact, SiPython } from 'react-icons/si';
import { HiSparkles } from 'react-icons/hi2';

/* ------------------------------------------------------------------ */
/*  Subtle parallax hook based on mouse position                       */
/* ------------------------------------------------------------------ */
const useParallax = (containerRef, strength = 1) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 80, damping: 30 });
  const springY = useSpring(y, { stiffness: 80, damping: 30 });

  const handleMove = useCallback((e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set(((e.clientX - cx) / rect.width) * strength * 12);
    y.set(((e.clientY - cy) / rect.height) * strength * 12);
  }, [containerRef, strength, x, y]);

  useEffect(() => {
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, [handleMove]);

  return { x: springX, y: springY };
};

/* ------------------------------------------------------------------ */
/*  Floating particles that drift through the composition              */
/* ------------------------------------------------------------------ */
const particles = [
  { x: '6%', y: '14%', size: 3.5, dur: 5.2, delay: 0, color: 'var(--accent-soft)' },
  { x: '78%', y: '8%', size: 2.5, dur: 4.1, delay: 0.6, color: '#67e8f9' },
  { x: '92%', y: '48%', size: 3, dur: 5.8, delay: 1.4, color: 'var(--accent-soft)' },
  { x: '20%', y: '82%', size: 2, dur: 4.4, delay: 0.9, color: '#86efac' },
  { x: '55%', y: '92%', size: 3, dur: 5, delay: 0.2, color: '#fbbf24' },
  { x: '40%', y: '30%', size: 2, dur: 6, delay: 1.7, color: 'var(--accent-soft)' },
  { x: '12%', y: '55%', size: 2.5, dur: 4.3, delay: 0.4, color: '#c4b5fd' },
  { x: '68%', y: '65%', size: 2, dur: 5.5, delay: 1.1, color: '#67e8f9' },
  { x: '85%', y: '22%', size: 1.5, dur: 4.8, delay: 0.7, color: '#f9a8d4' },
  { x: '35%', y: '70%', size: 2, dur: 5.3, delay: 1.3, color: 'var(--accent-soft)' },
];

/* ------------------------------------------------------------------ */
/*  Animated constellation lines connecting the panels                 */
/* ------------------------------------------------------------------ */
const ConstellationLines = () => (
  <svg
    className="absolute inset-0 w-full h-full pointer-events-none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ zIndex: 1 }}
  >
    <defs>
      <linearGradient id="line-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="rgba(167,139,250,0.15)" />
        <stop offset="100%" stopColor="rgba(167,139,250,0)" />
      </linearGradient>
      <linearGradient id="line-grad-2" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="rgba(103,232,249,0.12)" />
        <stop offset="100%" stopColor="rgba(103,232,249,0)" />
      </linearGradient>
      <linearGradient id="line-grad-3" x1="100%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="rgba(134,239,172,0.1)" />
        <stop offset="100%" stopColor="rgba(134,239,172,0)" />
      </linearGradient>
    </defs>
    {/* Focus → Project */}
    <motion.line
      x1="35%" y1="15%" x2="30%" y2="38%"
      stroke="url(#line-grad-1)" strokeWidth="1"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{ duration: 1.8, delay: 1.2, ease: 'easeOut' }}
    />
    {/* Project → Experience */}
    <motion.line
      x1="25%" y1="66%" x2="22%" y2="80%"
      stroke="url(#line-grad-2)" strokeWidth="1"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{ duration: 1.8, delay: 1.6, ease: 'easeOut' }}
    />
    {/* Project → Status */}
    <motion.line
      x1="70%" y1="66%" x2="75%" y2="82%"
      stroke="url(#line-grad-3)" strokeWidth="1"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{ duration: 1.8, delay: 2, ease: 'easeOut' }}
    />
    {/* Subtle diagonal accent */}
    <motion.line
      x1="82%" y1="10%" x2="90%" y2="45%"
      stroke="rgba(167,139,250,0.04)" strokeWidth="1"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 2.2, delay: 2.4 }}
    />
  </svg>
);

/* ------------------------------------------------------------------ */
/*  Floating panel wrapper with entrance + continuous float + parallax */
/* ------------------------------------------------------------------ */
const FloatingPanel = ({
  children,
  delay = 0,
  floatY = 8,
  floatDur = 4,
  parallaxX,
  parallaxY,
  parallaxFactor = 1,
  className = '',
}) => {
  const px = useTransform(parallaxX, (v) => v * parallaxFactor);
  const py = useTransform(parallaxY, (v) => v * parallaxFactor);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.7, delay: 0.5 + delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ x: px, y: py }}
      className={className}
    >
      <motion.div
        animate={{ y: [0, -floatY, 0] }}
        transition={{ duration: floatDur, repeat: Infinity, ease: 'easeInOut' }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
};

/* ------------------------------------------------------------------ */
/*  Animated tech badge with staggered entrance                        */
/* ------------------------------------------------------------------ */
const TechBadge = ({ name, icon: Icon, color, index }) => (
  <motion.span
    initial={{ opacity: 0, scale: 0.8, y: 6 }}
    animate={{ opacity: 1, scale: 1, y: 0 }}
    transition={{ duration: 0.4, delay: 1.2 + index * 0.08, ease: 'easeOut' }}
    whileHover={{
      scale: 1.08,
      boxShadow: `0 0 16px ${color}30`,
      borderColor: `${color}50`,
    }}
    className="inline-flex items-center gap-1.5 text-[0.65rem] font-medium px-2.5 py-1 rounded-full border cursor-default select-none"
    style={{
      color: color,
      borderColor: `${color}20`,
      background: `${color}08`,
      transition: 'all 0.25s ease',
    }}
  >
    {Icon && <Icon size={10} />}
    {name}
  </motion.span>
);

/* ------------------------------------------------------------------ */
/*  Animated ring progress (decorative)                                */
/* ------------------------------------------------------------------ */
const ActivityRing = () => (
  <div className="relative w-10 h-10 flex-shrink-0">
    <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
      <circle
        cx="18" cy="18" r="15.5"
        fill="none"
        stroke="rgba(255,255,255,0.04)"
        strokeWidth="2.5"
      />
      <motion.circle
        cx="18" cy="18" r="15.5"
        fill="none"
        stroke="url(#ring-gradient)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="97.4"
        initial={{ strokeDashoffset: 97.4 }}
        animate={{ strokeDashoffset: 22 }}
        transition={{ duration: 1.8, delay: 1.6, ease: 'easeOut' }}
      />
      <defs>
        <linearGradient id="ring-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--accent-soft)" />
          <stop offset="100%" stopColor="#67e8f9" />
        </linearGradient>
      </defs>
    </svg>
    <div className="absolute inset-0 flex items-center justify-center">
      <HiSparkles className="text-[var(--accent-soft)] text-[10px]" />
    </div>
  </div>
);

/* ------------------------------------------------------------------ */
/*  Mini metric widget (decorative)                                    */
/* ------------------------------------------------------------------ */
const MetricDots = () => {
  const dots = [0.3, 0.5, 0.7, 0.9, 1, 0.85, 0.65, 0.4];
  return (
    <div className="flex items-end gap-[3px] h-5">
      {dots.map((h, i) => (
        <motion.div
          key={i}
          className="w-[3px] rounded-full bg-gradient-to-t from-[var(--accent)] to-[var(--accent-soft)]"
          initial={{ height: 0 }}
          animate={{ height: `${h * 100}%` }}
          transition={{ duration: 0.5, delay: 1.8 + i * 0.06, ease: 'easeOut' }}
          style={{ opacity: 0.5 + h * 0.5 }}
        />
      ))}
    </div>
  );
};

/* ================================================================== */
/*  HeroVisual — Premium Interactive Dashboard Visual                  */
/* ================================================================== */
const HeroVisual = () => {
  const containerRef = useRef(null);
  const { x: parallaxX, y: parallaxY } = useParallax(containerRef, 1);
  const [hoveredPanel, setHoveredPanel] = useState(null);

  const techBadges = [
    { name: 'React', icon: SiReact, color: '#67e8f9' },
    { name: 'Python', icon: SiPython, color: '#86efac' },
    { name: 'CLIP', icon: null, color: '#c4b5fd' },
    { name: 'FAISS', icon: null, color: '#fbbf24' },
    { name: 'BM25', icon: null, color: '#f9a8d4' },
  ];

  return (
    <div ref={containerRef} className="relative w-full min-h-[520px] md:min-h-[560px]">

      {/* ---- Deep ambient glow layers ---- */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[var(--accent)] opacity-[0.06] blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-5%] w-[350px] h-[350px] rounded-full bg-purple-600 opacity-[0.04] blur-[100px] pointer-events-none" />
      <div className="absolute top-[10%] left-[-10%] w-[200px] h-[200px] rounded-full bg-cyan-500 opacity-[0.03] blur-[80px] pointer-events-none" />

      {/* ---- Floating particles ---- */}
      {particles.map((p, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            background: p.color,
          }}
          initial={{ opacity: 0 }}
          animate={{
            opacity: [0.1, 0.5, 0.1],
            y: [0, -18, 0],
            x: [0, Math.sin(i) * 6, 0],
          }}
          transition={{
            duration: p.dur,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: p.delay,
          }}
        />
      ))}

      {/* ---- Constellation lines ---- */}
      <ConstellationLines />

      {/* ============================================================ */}
      {/*  PANEL 1 — Current Focus (top-left)                          */}
      {/* ============================================================ */}
      <FloatingPanel
        delay={0}
        floatY={6}
        floatDur={4.2}
        parallaxX={parallaxX}
        parallaxY={parallaxY}
        parallaxFactor={0.6}
        className="absolute top-0 left-0 right-[32%] z-10"
      >
        <motion.div
          className="hero-glass-panel cursor-default group"
          onMouseEnter={() => setHoveredPanel('focus')}
          onMouseLeave={() => setHoveredPanel(null)}
          whileHover={{ scale: 1.015, transition: { duration: 0.3 } }}
        >
          {/* Top gradient edge */}
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[var(--accent-soft)] to-transparent opacity-40 group-hover:opacity-70 transition-opacity duration-500" />

          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-soft)] shadow-[0_0_6px_var(--accent-soft)]" />
              <span className="font-mono text-[0.6rem] text-[var(--text-muted)] uppercase tracking-[0.12em]">
                Current Focus
              </span>
            </div>
            <MetricDots />
          </div>

          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            Building{' '}
            <span className="text-[var(--text-primary)] font-medium">
              AI-powered
            </span>{' '}
            full-stack applications
          </p>

          {/* Hover glow */}
          <div className="absolute -bottom-8 -right-8 w-24 h-24 rounded-full bg-[var(--accent)] opacity-0 group-hover:opacity-[0.06] blur-3xl transition-opacity duration-500" />
        </motion.div>
      </FloatingPanel>

      {/* ============================================================ */}
      {/*  PANEL 2 — Featured Project: VisualFind (center, hero card)  */}
      {/* ============================================================ */}
      <FloatingPanel
        delay={0.14}
        floatY={10}
        floatDur={5}
        parallaxX={parallaxX}
        parallaxY={parallaxY}
        parallaxFactor={1}
        className="absolute top-[24%] left-[3%] right-0 z-20"
      >
        <motion.div
          className="hero-glass-panel hero-glass-panel--featured cursor-default group relative overflow-hidden"
          onMouseEnter={() => setHoveredPanel('project')}
          onMouseLeave={() => setHoveredPanel(null)}
          whileHover={{ scale: 1.012, transition: { duration: 0.35 } }}
        >
          {/* Animated gradient accent edge */}
          <div className="absolute top-0 left-0 right-0 h-[2px] overflow-hidden">
            <motion.div
              className="h-full w-[200%] bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent"
              animate={{ x: ['-50%', '0%'] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
              style={{ opacity: 0.7 }}
            />
          </div>

          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <HiSparkles className="text-[var(--accent-soft)] text-xs" />
              <span className="font-mono text-[0.6rem] text-[var(--text-muted)] uppercase tracking-[0.12em]">
                Featured Project
              </span>
            </div>
            <ActivityRing />
          </div>

          <h3
            className="text-xl font-bold text-[var(--text-primary)] mb-1.5"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            VisualFind
          </h3>

          <p className="text-[0.8rem] text-[var(--text-secondary)] leading-relaxed mb-4 max-w-[380px]">
            Multimodal fashion search — find items using text, image, or both,
            powered by fine-tuned CLIP embeddings and hybrid retrieval.
          </p>

          {/* Tech badges with staggered entrance */}
          <div className="flex flex-wrap gap-1.5">
            {techBadges.map((t, i) => (
              <TechBadge key={t.name} {...t} index={i} />
            ))}
          </div>

          {/* Multiple hover glow layers */}
          <div className="absolute -bottom-16 -right-16 w-40 h-40 rounded-full bg-[var(--accent)] opacity-0 group-hover:opacity-[0.06] blur-[50px] transition-opacity duration-700" />
          <div className="absolute -top-12 -left-12 w-32 h-32 rounded-full bg-cyan-500 opacity-0 group-hover:opacity-[0.03] blur-[40px] transition-opacity duration-700" />
        </motion.div>
      </FloatingPanel>

      {/* ============================================================ */}
      {/*  PANEL 3 — Latest Experience (bottom-left)                   */}
      {/* ============================================================ */}
      <FloatingPanel
        delay={0.28}
        floatY={7}
        floatDur={4.5}
        parallaxX={parallaxX}
        parallaxY={parallaxY}
        parallaxFactor={0.8}
        className="absolute bottom-[4%] left-0 z-10 w-[54%] sm:w-[50%]"
      >
        <motion.div
          className="hero-glass-panel cursor-default group"
          onMouseEnter={() => setHoveredPanel('experience')}
          onMouseLeave={() => setHoveredPanel(null)}
          whileHover={{ scale: 1.018, transition: { duration: 0.3 } }}
        >
          {/* Left gradient edge */}
          <div className="absolute top-0 left-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-emerald-400 to-transparent opacity-30 group-hover:opacity-60 transition-opacity duration-500" />

          <div className="flex items-center gap-2 mb-2.5 pl-0.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.6)]" />
            <span className="font-mono text-[0.6rem] text-[var(--text-muted)] uppercase tracking-[0.12em]">
              Latest Experience
            </span>
          </div>

          <p
            className="text-sm font-semibold text-[var(--text-primary)] mb-0.5"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            HCL Technologies
          </p>
          <p className="text-[0.78rem] text-[var(--text-secondary)]">
            Software Engineering Intern
          </p>
          <p className="text-[0.66rem] text-[var(--text-muted)] mt-1.5 font-mono tracking-wide">
            Summer 2025
          </p>

          <div className="absolute -bottom-6 -left-6 w-20 h-20 rounded-full bg-emerald-400 opacity-0 group-hover:opacity-[0.05] blur-3xl transition-opacity duration-500" />
        </motion.div>
      </FloatingPanel>

      {/* ============================================================ */}
      {/*  PANEL 4 — Status badge (bottom-right)                       */}
      {/* ============================================================ */}
      <FloatingPanel
        delay={0.4}
        floatY={5}
        floatDur={3.8}
        parallaxX={parallaxX}
        parallaxY={parallaxY}
        parallaxFactor={1.2}
        className="absolute bottom-[0%] right-0 z-10 w-[44%] sm:w-[42%]"
      >
        <motion.div
          className="hero-glass-panel cursor-default group"
          onMouseEnter={() => setHoveredPanel('status')}
          onMouseLeave={() => setHoveredPanel(null)}
          whileHover={{ scale: 1.02, transition: { duration: 0.3 } }}
        >
          <div className="flex items-center gap-3">
            {/* Animated pulse indicator */}
            <span className="relative flex h-2.5 w-2.5 flex-shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.5)]" />
            </span>
            <div>
              <p className="text-[0.78rem] font-medium text-[var(--text-primary)]">
                Open to Opportunities
              </p>
              <p className="text-[0.66rem] text-[var(--text-muted)] font-mono tracking-wide">
                SWE Internships · 2025
              </p>
            </div>
          </div>

          {/* Subtle bottom glow */}
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-16 h-8 rounded-full bg-emerald-400 opacity-0 group-hover:opacity-[0.06] blur-2xl transition-opacity duration-500" />
        </motion.div>
      </FloatingPanel>

      {/* ---- Decorative corner nodes ---- */}
      <motion.div
        className="absolute top-[6%] right-[8%] w-2 h-2 rounded-full bg-[var(--accent-soft)] pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0.2, 0.6, 0.2], scale: [1, 1.3, 1] }}
        transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
      />
      <motion.div
        className="absolute bottom-[18%] right-[4%] w-1.5 h-1.5 rounded-full bg-cyan-400 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0.15, 0.5, 0.15], scale: [1, 1.4, 1] }}
        transition={{ duration: 3.5, repeat: Infinity, delay: 1 }}
      />
      <motion.div
        className="absolute top-[45%] left-[2%] w-1.5 h-1.5 rounded-full bg-emerald-400 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0.1, 0.4, 0.1], scale: [1, 1.2, 1] }}
        transition={{ duration: 4, repeat: Infinity, delay: 1.5 }}
      />
    </div>
  );
};

export default HeroVisual;
