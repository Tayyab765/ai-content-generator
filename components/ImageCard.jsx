'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function ImageCard({ image, index }) {
  const [active, setActive] = useState(false);

  const on = () => setActive(true);
  const off = () => setActive(false);
  const toggle = (e) => {
    e.preventDefault();
    setActive((v) => !v);
  };

  const show = active ? 'opacity-100' : 'opacity-0';
  const lift = active ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0';
  const badge = active ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0';
  const scale = active ? 'scale-110' : 'scale-100';

  return (
    <div
      className="group relative overflow-hidden rounded-2xl shadow-sm dark:shadow-none cursor-pointer"
      onMouseEnter={on}
      onMouseLeave={off}
      onTouchStart={toggle}
    >
      {/* Image */}
      <div className="relative aspect-square bg-sidebar overflow-hidden">
        <Image
          src={image}
          alt={`Generated image ${index + 1}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className={`object-cover transition-transform duration-500 ease-out ${scale}`}
          loading={index < 2 ? 'eager' : 'lazy'}
        />

        {/* Gradient overlay */}
        <div className={`absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent transition-opacity duration-300 ${show}`} />

        {/* Action buttons */}
        <div className={`absolute bottom-4 inset-x-0 flex items-center justify-center gap-3 transition-all duration-300 ease-out ${lift}`}>
          <button
            className="flex items-center justify-center w-11 h-11 rounded-full bg-white/90 text-slate-900 hover:bg-white hover:scale-110 active:scale-95 transition-transform duration-200 shadow-lg"
            aria-label="Download image"
            onClick={() => console.log('Download:', image)}
          >
            ⬇️
          </button>
          <button
            className="flex items-center justify-center w-11 h-11 rounded-full bg-white/90 text-slate-900 hover:bg-white hover:scale-110 active:scale-95 transition-transform duration-200 shadow-lg"
            aria-label="Share image"
            onClick={() => console.log('Share:', image)}
          >
            📤
          </button>
        </div>
      </div>

      {/* Badge */}
      <div className={`absolute top-3 left-3 px-3 py-1 bg-black/60 text-white text-xs font-semibold rounded-lg transition-all duration-300 dark:bg-slate-100/90 dark:text-slate-950 ${badge}`}>
        #{index + 1}
      </div>
    </div>
  );
}

