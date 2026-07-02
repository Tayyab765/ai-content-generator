'use client';

import { useState } from 'react';
import ImageCard from './ImageCard';

export default function ImageGrid({ images, loading }) {
  const [twoCol, setTwoCol] = useState(false);

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="aspect-square bg-sidebar rounded-2xl animate-pulse"
          ></div>
        ))}
      </div>
    );
  }

  if (images.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-10 sm:py-12 md:py-20 text-center">
        <div className="text-4xl sm:text-5xl md:text-6xl mb-4">🎨</div>
        <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-text mb-2">
          No images yet
        </h3>
        <p className="text-sm sm:text-base text-text opacity-75 max-w-md px-2 sm:px-0">
          Enter a prompt in the sidebar and click generate to create stunning AI-powered images.
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Column toggle — mobile only */}
      <div className="flex justify-end mb-3 sm:hidden">
        <button
          onClick={() => setTwoCol(!twoCol)}
          aria-label={twoCol ? 'Switch to single column' : 'Switch to two columns'}
          className="flex items-center p-2 rounded-lg bg-sidebar text-text border border-text border-opacity-10 hover:bg-opacity-80 transition-smooth"
        >
          {twoCol ? (
            <svg width="16" height="16" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
              <rect x="1" y="1" width="12" height="3" rx="1"/>
              <rect x="1" y="5.5" width="12" height="3" rx="1"/>
              <rect x="1" y="10" width="12" height="3" rx="1"/>
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
              <rect x="1" y="1" width="5.5" height="5.5" rx="1"/>
              <rect x="7.5" y="1" width="5.5" height="5.5" rx="1"/>
              <rect x="1" y="7.5" width="5.5" height="5.5" rx="1"/>
              <rect x="7.5" y="7.5" width="5.5" height="5.5" rx="1"/>
            </svg>
          )}
        </button>
      </div>

      <div className={`grid gap-3 sm:gap-4 md:gap-6 ${twoCol ? 'grid-cols-2' : 'grid-cols-1'} sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4`}>
        {images.map((image, index) => (
          <ImageCard
            key={`${image}-${index}`}
            image={image}
            index={index}
          />
        ))}
      </div>
    </div>
  );
}
