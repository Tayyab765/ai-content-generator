'use client';

import { useRef } from 'react';
import HistoryCard from './HistoryCard';

export default function GalleryStrip() {
  const scrollContainerRef = useRef(null);

  const mockHistory = [
    {
      id: 1,
      title: 'Recent Generation',
      timestamp: '2 hours ago',
      image: '/gallery/1.jpg',
    },
    {
      id: 2,
      title: 'Abstract Art',
      timestamp: '4 hours ago',
      image: '/gallery/2.jpg',
    },
    {
      id: 3,
      title: 'Portrait',
      timestamp: '6 hours ago',
      image: '/gallery/3.jpg',
    },
    {
      id: 4,
      title: 'Landscape',
      timestamp: '1 day ago',
      image: '/gallery/4.jpg',
    },
    {
      id: 5,
      title: 'Digital Art',
      timestamp: '2 days ago',
      image: '/gallery/5.jpg',
    },
    {
      id: 6,
      title: 'Fantasy',
      timestamp: '3 days ago',
      image: '/gallery/6.jpg',
    },
    {
      id: 7,
      title: 'Cinematic',
      timestamp: '4 days ago',
      image: '/gallery/7.jpg',
    },
    {
      id: 8,
      title: 'Realistic',
      timestamp: '5 days ago',
      image: '/gallery/8.jpg',
    },
  ];

  return (
    <div className="bg-white/90 backdrop-blur-sm border border-[#e9d7cf] shadow-[0_10px_30px_rgba(196,133,103,0.12)] rounded-2xl sticky top-20 z-40 mx-3 sm:mx-4 lg:mx-6 dark:border-slate-800 dark:bg-slate-900/95 dark:shadow-[0_10px_30px_rgba(0,0,0,0.25)]">
      <div className="relative px-2 sm:px-3 md:px-4 py-2 sm:py-3 md:py-4">
        <div
          ref={scrollContainerRef}
          className="flex items-stretch gap-2 sm:gap-3 md:gap-4 overflow-x-auto scroll-smooth scrollbar-hide pr-1"
          style={{ scrollBehavior: 'smooth', scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          <button
            className="flex-shrink-0 w-24 sm:w-28 md:w-32 lg:w-36 aspect-square rounded-2xl bg-white border border-[#f0e3dc] shadow-[0_8px_18px_rgba(0,0,0,0.04)] px-2 sm:px-3 flex flex-col justify-center items-center text-center cursor-pointer transition-smooth hover:shadow-[0_12px_24px_rgba(0,0,0,0.06)] dark:border-slate-800 dark:bg-slate-950 dark:shadow-none"
            aria-label="Open history"
          >
            <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-extrabold text-text leading-none dark:text-slate-100">History</div>
            <div className="mt-2 text-[10px] sm:text-xs md:text-sm text-text/55 leading-none dark:text-slate-400">View All</div>
          </button>

          {mockHistory.map((item, index) => (
            <HistoryCard
              key={item.id}
              item={item}
              isFirst={index === 0}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
