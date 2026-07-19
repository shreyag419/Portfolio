import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { HiArrowRight } from 'react-icons/hi';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { HiOutlineMail } from 'react-icons/hi';
import { profile } from '../../data/profile';

const Connect = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Required';
    if (!form.email.trim()) errs.email = 'Required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Invalid email';
    if (!form.subject.trim()) errs.subject = 'Required';
    if (!form.message.trim()) errs.message = 'Required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus('loading');
    setErrorMsg('');
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    try {
      const res = await fetch(`${apiUrl}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (res.ok) {
        setStatus('success');
        setForm({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
        setErrorMsg(data.message || 'Something went wrong.');
      }
    } catch {
      setStatus('error');
      setErrorMsg('Unable to connect. Please try again later.');
    }
  };

  return (
    <section id="connect" className="section relative overflow-hidden">
      {/* Ambient center glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[var(--accent)] opacity-[0.025] blur-[150px] pointer-events-none" />

      <div className="container-narrow relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <motion.p
            className="section-label justify-center"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            contact
          </motion.p>
          <motion.h2
            className="section-title text-center"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
          >
            Let's build something together
          </motion.h2>
          <motion.p
            className="section-desc text-center mx-auto"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Whether it's an internship, collaboration, or simply a conversation about technology, I'd love to connect.
          </motion.p>
        </div>

        {/* Spacious card and fields */}
        <motion.form
          onSubmit={handleSubmit}
          className="card p-8 md:p-12 lg:p-14 bg-white/[0.01] hover:border-white/10 transition-all duration-300 relative shadow-[0_20px_50px_rgba(0,0,0,0.35)]"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15, duration: 0.6 }}
        >
          <div className="absolute top-0 left-0 w-24 h-24 bg-gradient-to-br from-white/[0.01] to-transparent pointer-events-none" />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
            <div>
              <input type="text" name="name" placeholder="Your name" value={form.name} onChange={handleChange} disabled={status === 'loading'} className={`input ${errors.name ? 'input-error' : ''}`} aria-label="Name" />
              {errors.name && <p className="text-xs text-[var(--error)] mt-1 ml-1">{errors.name}</p>}
            </div>
            <div>
              <input type="email" name="email" placeholder="Your email" value={form.email} onChange={handleChange} disabled={status === 'loading'} className={`input ${errors.email ? 'input-error' : ''}`} aria-label="Email" />
              {errors.email && <p className="text-xs text-[var(--error)] mt-1 ml-1">{errors.email}</p>}
            </div>
          </div>
          <div className="mb-6">
            <input type="text" name="subject" placeholder="Subject" value={form.subject} onChange={handleChange} disabled={status === 'loading'} className={`input ${errors.subject ? 'input-error' : ''}`} aria-label="Subject" />
            {errors.subject && <p className="text-xs text-[var(--error)] mt-1 ml-1">{errors.subject}</p>}
          </div>
          <div className="mb-8">
            <textarea name="message" placeholder="Your message" value={form.message} onChange={handleChange} disabled={status === 'loading'} className={`input ${errors.message ? 'input-error' : ''}`} rows={6} aria-label="Message" />
            {errors.message && <p className="text-xs text-[var(--error)] mt-1 ml-1">{errors.message}</p>}
          </div>

          {status === 'success' && (
            <div className="mb-6 p-4 rounded-xl bg-[rgba(52,211,153,0.06)] border border-[rgba(52,211,153,0.15)] text-[var(--success)] text-sm text-center">
              ✓ Message sent! I'll get back to you soon.
            </div>
          )}
          {status === 'error' && (
            <div className="mb-6 p-4 rounded-xl bg-[rgba(248,113,113,0.06)] border border-[rgba(248,113,113,0.15)] text-[var(--error)] text-sm text-center">
              {errorMsg}
            </div>
          )}

          <button type="submit" disabled={status === 'loading'} className="btn-primary w-full py-4 text-xs font-semibold uppercase tracking-wider hover:scale-[1.01] active:scale-[0.99] transition-all">
            {status === 'loading' ? (
              <span className="flex items-center justify-center gap-2">
                <span className="animate-spin rounded-full h-4 w-4 border-t-2 border-white" />
                Sending…
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                Send Message <HiArrowRight size={13} />
              </span>
            )}
          </button>
        </motion.form>

        {/* Social links block */}
        <motion.div
          className="mt-14 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.25 }}
        >
          <p className="text-xs font-mono text-[var(--text-muted)] tracking-widest uppercase mb-6">Or reach out directly</p>
          <div className="flex items-center justify-center gap-6 flex-wrap">
            {[
              { icon: FaGithub, href: profile.github, label: 'GitHub' },
              { icon: FaLinkedinIn, href: profile.linkedin, label: 'LinkedIn' },
              { icon: HiOutlineMail, href: `mailto:${profile.email}`, label: profile.email }
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={label !== profile.email ? '_blank' : undefined}
                rel={label !== profile.email ? 'noopener noreferrer' : undefined}
                className="inline-flex items-center gap-2.5 text-sm text-[var(--text-secondary)] hover:text-[var(--accent-soft)] transition-colors py-1 px-3 border border-white/[0.03] hover:border-white/10 bg-white/[0.01] rounded-full transition-all"
              >
                <Icon size={14} className="opacity-60" />
                <span>{label}</span>
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Connect;
