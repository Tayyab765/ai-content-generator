'use client';

import { useState } from 'react';

export default function Accordion({ title, children, defaultOpen = false }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="mb-4 border-b border-border last:border-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-4 px-0 flex items-center justify-between hover:text-primary transition-smooth"
        aria-expanded={isOpen}
        aria-label={`Toggle ${title} section`}
      >
        <span className="font-semibold text-text">{title}</span>
        <span className={`text-lg transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
          ▼
        </span>
      </button>

      {isOpen && (
        <div className="pb-4 space-y-3 animate-in fade-in-50 slide-in-from-top-2">
          {children}
        </div>
      )}
    </div>
  );
}
