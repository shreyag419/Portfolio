import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';

const codeLines = [
  { parts: [{ text: 'import ', cls: 'syn-keyword' }, { text: 'React', cls: 'syn-component' }, { text: ' from ', cls: 'syn-keyword' }, { text: "'react'", cls: 'syn-string' }, { text: ';', cls: 'syn-punct' }] },
  { parts: [{ text: 'import ', cls: 'syn-keyword' }, { text: '{ motion }', cls: 'syn-punct' }, { text: ' from ', cls: 'syn-keyword' }, { text: "'framer-motion'", cls: 'syn-string' }, { text: ';', cls: 'syn-punct' }] },
  { parts: [] },
  { parts: [{ text: '// ', cls: 'syn-comment' }, { text: 'Building something meaningful', cls: 'syn-comment' }] },
  { parts: [{ text: 'const ', cls: 'syn-keyword' }, { text: 'Portfolio', cls: 'syn-component' }, { text: ' = () => {', cls: 'syn-punct' }] },
  { parts: [{ text: '  return ', cls: 'syn-keyword' }, { text: '(', cls: 'syn-punct' }] },
  { parts: [{ text: '    <', cls: 'syn-punct' }, { text: 'motion.div', cls: 'syn-component' }] },
  { parts: [{ text: '      ', cls: '' }, { text: 'initial', cls: 'syn-attr' }, { text: '={{ ', cls: 'syn-punct' }, { text: 'opacity: 0 ', cls: '' }, { text: '}}', cls: 'syn-punct' }] },
  { parts: [{ text: '      ', cls: '' }, { text: 'animate', cls: 'syn-attr' }, { text: '={{ ', cls: 'syn-punct' }, { text: 'opacity: 1 ', cls: '' }, { text: '}}', cls: 'syn-punct' }] },
  { parts: [{ text: '    ', cls: '' }, { text: '>', cls: 'syn-punct' }] },
  { parts: [{ text: '      <', cls: 'syn-punct' }, { text: 'h1', cls: 'syn-component' }, { text: '>', cls: 'syn-punct' }, { text: 'Hello, World', cls: '' }, { text: '</', cls: 'syn-punct' }, { text: 'h1', cls: 'syn-component' }, { text: '>', cls: 'syn-punct' }] },
  { parts: [{ text: '    </', cls: 'syn-punct' }, { text: 'motion.div', cls: 'syn-component' }, { text: '>', cls: 'syn-punct' }] },
  { parts: [{ text: '  )', cls: 'syn-punct' }, { text: ';', cls: 'syn-punct' }] },
  { parts: [{ text: '};', cls: 'syn-punct' }] },
];

const CodeWindow = () => {
  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    if (visibleLines < codeLines.length) {
      const timer = setTimeout(() => {
        setVisibleLines((prev) => prev + 1);
      }, 120 + Math.random() * 80);
      return () => clearTimeout(timer);
    }
  }, [visibleLines]);

  const lineNumbers = useMemo(
    () => codeLines.map((_, i) => String(i + 1).padStart(2, ' ')),
    []
  );

  return (
    <motion.div
      className="code-window"
      initial={{ opacity: 0, y: 20, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.4 }}
    >
      <div className="code-window-bar">
        <div className="code-window-dot" />
        <div className="code-window-dot" />
        <div className="code-window-dot" />
        <span className="code-window-title">Portfolio.jsx</span>
      </div>
      <div className="code-window-body">
        {codeLines.map((line, i) => (
          <div
            key={i}
            className="flex transition-opacity duration-300"
            style={{ opacity: i < visibleLines ? 1 : 0 }}
          >
            <span className="select-none text-[var(--text-muted)] mr-4 opacity-40">
              {lineNumbers[i]}
            </span>
            <span>
              {line.parts.map((part, j) => (
                <span key={j} className={part.cls}>{part.text}</span>
              ))}
            </span>
            {i === visibleLines - 1 && visibleLines < codeLines.length && (
              <span className="code-cursor" />
            )}
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default CodeWindow;
