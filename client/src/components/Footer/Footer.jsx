import React from 'react';
import { Link } from 'react-router-dom';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { HiOutlineMail } from 'react-icons/hi';
import { profile } from '../../data/profile';

const Footer = () => (
  <footer className="border-t border-[var(--border)]">
    <div className="container py-8">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-[var(--text-muted)]">
        <span>© {new Date().getFullYear()} Shreya Goel</span>
        <span className="hidden md:inline">Built with React, Tailwind & Framer Motion</span>
        <div className="flex items-center gap-3">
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
              className="p-2 rounded-md text-[var(--text-muted)] hover:text-[var(--accent-soft)] transition-colors"
              aria-label={label}
            >
              <Icon size={15} />
            </a>
          ))}
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
