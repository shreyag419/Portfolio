import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineMenuAlt3, HiOutlineX } from 'react-icons/hi';
import { useScrollSpy } from '../../hooks/useScrollSpy';

const sections = [
  { id: 'hero', label: 'Home' },
  { id: 'story', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'tech', label: 'Tech Stack' },
  { id: 'recognition', label: 'Achievements' },
  { id: 'connect', label: 'Contact' }
];

const sectionIds = sections.map((s) => s.id);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';
  const activeId = useScrollSpy(isHome ? sectionIds : [], 200);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setIsOpen(false), [location]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const handleNav = (id) => {
    if (isHome) {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/', { state: { scrollTo: id } });
    }
    setIsOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-350 ${
        scrolled
          ? 'bg-[rgba(9,9,11,0.7)] backdrop-blur-xl border-b border-white/[0.04] shadow-[0_8px_32px_rgba(0,0,0,0.3)] py-1.5'
          : 'bg-transparent py-4'
      }`}
    >
      <nav className="container flex items-center justify-between h-14 md:h-16 px-6 md:px-10">
        {/* Logo */}
        <Link
          to="/"
          className="text-xl font-bold tracking-tight select-none"
          style={{ fontFamily: 'var(--font-heading)' }}
          aria-label="Home"
        >
          <span className="text-[var(--text-primary)] transition-colors duration-300 hover:text-[var(--accent-soft)]">SG</span>
          <span className="text-[var(--accent-soft)] font-black">.</span>
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-1.5 bg-white/[0.02] border border-white/[0.04] px-2 py-1.5 rounded-full backdrop-blur-md">
          {sections.map((s) => (
            <li key={s.id}>
              <button
                onClick={() => handleNav(s.id)}
                className={`relative px-4 py-2 text-[0.8rem] font-medium rounded-full transition-all duration-300 cursor-pointer select-none ${
                  isHome && activeId === s.id
                    ? 'text-[var(--text-primary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {s.label}
                {isHome && activeId === s.id && (
                  <motion.div
                    layoutId="active-pill"
                    className="absolute inset-0 bg-white/[0.06] rounded-full -z-10"
                    transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                  />
                )}
              </button>
            </li>
          ))}
          <li className="h-4 w-[1px] bg-white/10 mx-1" />
          <li>
            <Link to="/projects" className={`px-4 py-2 text-[0.8rem] font-medium rounded-full transition-all duration-350 select-none ${
              !isHome
                ? 'text-[var(--text-primary)] bg-white/[0.06]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}>
              Projects
            </Link>
          </li>
        </ul>

        {/* Resume + Mobile toggle */}
        <div className="flex items-center gap-4">
          <a
            href="/src/assets/Shreya Goel Resume (1).pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex btn-outline text-[0.78rem] py-2 px-5 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
          >
            Resume
          </a>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2.5 rounded-full border border-white/[0.04] bg-white/[0.02] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-all active:scale-95"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
          >
            {isOpen ? <HiOutlineX size={20} /> : <HiOutlineMenuAlt3 size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden bg-[rgba(9,9,11,0.96)] backdrop-blur-2xl border-b border-white/[0.04]"
          >
            <div className="container py-6 flex flex-col gap-1.5 px-6">
              {sections.map((s, i) => (
                <motion.button
                  key={s.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  onClick={() => handleNav(s.id)}
                  className={`text-left px-4 py-3 rounded-xl text-[0.92rem] font-medium transition-all duration-200 cursor-pointer ${
                    isHome && activeId === s.id
                      ? 'text-[var(--accent-soft)] bg-[var(--accent-glow)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {s.label}
                </motion.button>
              ))}
              <Link to="/projects" className="px-4 py-3 rounded-xl text-[0.92rem] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-all">
                All Projects
              </Link>
              <div className="mt-4 pt-4 border-t border-white/5">
                <a href="/src/assets/Shreya Goel Resume (1).pdf" target="_blank" rel="noopener noreferrer" className="btn-primary w-full text-center text-sm py-3 flex items-center justify-center">
                  Resume
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
