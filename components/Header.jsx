'use client';

import { useState, useEffect } from 'react';

export default function Header() {
  const [activeTab, setActiveTab] = useState('home');
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('theme');
      if (saved === 'dark') {
        document.documentElement.classList.add('dark');
        setIsDark(true);
      } else if (saved === 'light') {
        document.documentElement.classList.remove('dark');
        setIsDark(false);
      } else {
        // default: respect current document class or system preference
        const hasDark = document.documentElement.classList.contains('dark');
        setIsDark(hasDark);
      }
    } catch (e) {}
  }, []);

  const navItems = [
    { id: 'home', label: 'Home', icon: HomeIcon },
    { id: 'gallery', label: 'Gallery', icon: ImageIcon },
    { id: 'video', label: 'Video', icon: VideoIcon },
    { id: 'tools', label: 'Tools', icon: WandIcon },
    { id: 'projects', label: 'Projects', icon: FolderIcon },
  ];

  const activeIndex = Math.max(0, navItems.findIndex((item) => item.id === activeTab));
  const progressWidth = `${Math.min(100, 12 + activeIndex * 22)}%`;

  return (
    <header className="sticky top-0 z-50 border-b border-[#eadfd6] bg-[#fbf8f4]/95 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/95">
      <div className="mx-auto max-w-[1280px] px-4 py-4 md:px-6">
        <div className="flex items-start justify-between gap-4">
          <button
            className="mt-1 flex h-11 w-11 items-center justify-center rounded-xl text-[2rem] font-black leading-none text-black transition-transform hover:scale-[1.03] dark:text-white"
            aria-label="Go to home"
            onClick={() => setActiveTab('home')}
          >
            F
          </button>

          <div className="hidden flex-1 flex-col items-center gap-3 lg:flex">
            <div className="relative h-2 w-full max-w-[360px] rounded-full border border-[#e6d7cb] bg-[#f3ebe5] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] dark:border-slate-800 dark:bg-slate-900 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
              <div
                className="absolute left-0 top-0 h-full rounded-full bg-[#de8f72] transition-all duration-300"
                style={{ width: progressWidth }}
              />
            </div>

            <nav aria-label="Primary" className="flex items-center gap-5 rounded-full bg-[#f7f1eb] px-5 py-2 shadow-[0_1px_0_rgba(255,255,255,0.9)] ring-1 ring-[#eadfd6] dark:bg-slate-900 dark:ring-slate-800 dark:shadow-none">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;

                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`group flex h-10 w-10 items-center justify-center rounded-full transition-all duration-200 ${
                      isActive
                        ? 'bg-[#2c241f] text-white shadow-sm dark:bg-[#de8f72] dark:text-slate-950'
                        : 'text-[#1e1b18] hover:bg-white hover:shadow-sm dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:shadow-none'
                    }`}
                    aria-label={item.label}
                    aria-current={isActive ? 'page' : undefined}
                    title={item.label}
                  >
                    <Icon className="h-5 w-5" />
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button className="hidden items-center gap-2 rounded-lg border border-[#efe3d8] bg-white/70 px-3 py-2 text-sm font-medium text-[#53463d] shadow-sm transition-colors hover:bg-white sm:inline-flex dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:bg-slate-800">
              <GalleryMiniIcon className="h-4 w-4" />
              <span>Gallery</span>
            </button>

            <button className="hidden items-center gap-2 rounded-lg border border-[#efe3d8] bg-white/70 px-3 py-2 text-sm font-medium text-[#53463d] shadow-sm transition-colors hover:bg-white sm:inline-flex dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:bg-slate-800" aria-label="Get support">
              <SupportIcon className="h-4 w-4" />
              <span>Support</span>
            </button>

            <button
              onClick={() => {
                const next = !isDark;
                setIsDark(next);
                try {
                  if (next) {
                    document.documentElement.classList.add('dark');
                    localStorage.setItem('theme', 'dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                    localStorage.setItem('theme', 'light');
                  }
                } catch (e) {}
              }}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#efe3d8] bg-white/70 text-[#53463d] shadow-sm transition-colors hover:bg-white sm:ml-1 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:bg-slate-800"
              aria-label="Toggle theme"
              title="Toggle light / dark"
            >
              {isDark ? '🌙' : '☼'}
            </button>

            <button className="h-10 w-10 overflow-hidden rounded-full ring-1 ring-[#eadfd6] dark:ring-slate-800" aria-label="User profile">
              <div className="h-full w-full bg-[radial-gradient(circle_at_30%_30%,#d8a07f_0%,#b97a5b_35%,#8b5f4e_100%)]" />
            </button>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-center gap-4 overflow-x-auto pb-1 lg:hidden">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex h-10 w-10 items-center justify-center rounded-full transition-all ${
                  isActive ? 'bg-[#2c241f] text-white dark:bg-[#de8f72] dark:text-slate-950' : 'bg-[#f7f1eb] text-[#1e1b18] dark:bg-slate-900 dark:text-slate-200'
                }`}
                aria-label={item.label}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon className="h-5 w-5" />
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}

function HomeIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 10.5 12 4l8 6.5" />
      <path d="M6.5 9.5V20h11V9.5" />
    </svg>
  );
}

function ImageIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4" y="5" width="16" height="14" rx="2" />
      <path d="m8 14 2.5-2.5a1.2 1.2 0 0 1 1.7 0L16 15" />
      <path d="M14.5 10.5h.01" />
    </svg>
  );
}

function VideoIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4" y="6" width="11" height="12" rx="2" />
      <path d="M15 10l5-3v10l-5-3z" />
    </svg>
  );
}

function WandIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m4 20 12-12" />
      <path d="m14 4 6 6" />
      <path d="M15 5l4-1-1 4" />
      <path d="M5 15l4-1-1 4" />
    </svg>
  );
}

function FolderIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3.5 7.5A2.5 2.5 0 0 1 6 5h4l2 2h6a2.5 2.5 0 0 1 2.5 2.5v7A2.5 2.5 0 0 1 18 19H6a2.5 2.5 0 0 1-2.5-2.5z" />
    </svg>
  );
}

function GalleryMiniIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 7h16v10H4z" />
      <path d="m7 14 2.5-2.5a1 1 0 0 1 1.4 0L13 16" />
      <path d="M14.5 10.5h.01" />
    </svg>
  );
}

function SupportIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 12a8 8 0 1 1 16 0" />
      <path d="M6 12v4a2 2 0 0 0 2 2h1" />
      <path d="M18 12v4a2 2 0 0 1-2 2h-1" />
      <path d="M10 18h4" />
    </svg>
  );
}
