'use client';

import { useState } from 'react';
import GenerateButton from './GenerateButton';
import Accordion from './Accordion';

export default function Sidebar({
  selectedMode,
  setSelectedMode,
  prompt,
  setPrompt,
  selectedModel,
  setSelectedModel,
  selectedImageCount,
  setSelectedImageCount,
  onGenerate,
  loading,
}) {
  const models = [
    { value: 'flux-pro', label: 'FLUX Pro' },
    { value: 'flux-ultra', label: 'FLUX Ultra' },
    { value: 'stable-diffusion', label: 'Stable Diffusion' },
    { value: 'midjourney', label: 'Midjourney' },
  ];

  const imageCountOptions = [1, 2, 4, 6, 8];

  const styles = [
    { id: 'realistic', label: 'Realistic', icon: '📷' },
    { id: 'anime', label: 'Anime', icon: '🎨' },
    { id: 'cinematic', label: 'Cinematic', icon: '🎬' },
    { id: 'portrait', label: 'Portrait', icon: '👤' },
    { id: 'fantasy', label: 'Fantasy', icon: '✨' },
    { id: 'digital', label: 'Digital Art', icon: '💻' },
  ];

  const [selectedStyle, setSelectedStyle] = useState(null);
  const [aspectRatio, setAspectRatio] = useState('16:9');
  const [quality, setQuality] = useState('high');
  const [seed, setSeed] = useState('');

  return (
    <aside className="w-full lg:w-280 bg-sidebar rounded-xl lg:rounded-2xl p-4 sm:p-5 lg:p-6 lg:sticky lg:top-32 lg:h-fit lg:max-h-[calc(100vh-150px)] overflow-y-auto lg:shadow-sm dark:border dark:border-slate-800 dark:bg-slate-900">
      {/* Mode Switch */}
      <div className="mb-6">
        <div className="flex gap-2 bg-bg p-1 rounded-lg dark:bg-slate-950">
          {['image', 'video'].map((mode) => (
            <button
              key={mode}
              onClick={() => setSelectedMode(mode)}
              className={`flex-1 py-2 px-3 rounded-md font-medium text-sm transition-smooth ${
                selectedMode === mode
                    ? 'bg-white text-primary shadow-sm dark:bg-slate-800 dark:text-orange-300'
                    : 'text-text hover:text-primary dark:text-slate-300 dark:hover:text-orange-300'
              }`}
              aria-pressed={selectedMode === mode}
            >
              {mode === 'image' ? '🖼️ Image' : '🎬 Video'}
            </button>
          ))}
        </div>
      </div>

      {/* Prompt Section */}
      <div className="mb-6">
        <label htmlFor="prompt" className="block text-sm font-semibold text-text mb-3">
          Prompt
        </label>
        <textarea
          id="prompt"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Describe your imagination to be converted into a piece of art..."
          className="w-full h-28 sm:h-32 p-4 bg-white border border-border rounded-xl text-text placeholder-gray-400 resize-none focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100 dark:placeholder-slate-500"
          aria-label="Image generation prompt"
        />
      </div>

      {/* Generate Button */}
      <GenerateButton
        onClick={onGenerate}
        loading={loading}
        disabled={!prompt.trim()}
      />

      {/* Controls Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        {/* Image Count Dropdown */}
        <div>
          <label htmlFor="imageCount" className="block text-xs font-semibold text-text mb-2">
            Images
          </label>
          <select
            id="imageCount"
            value={selectedImageCount}
            onChange={(e) => setSelectedImageCount(parseInt(e.target.value))}
            className="w-full px-3 py-2 bg-white border border-border rounded-lg text-sm text-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
            aria-label="Number of images to generate"
          >
            {imageCountOptions.map((count) => (
              <option key={count} value={count}>
                {count} {count === 1 ? 'Image' : 'Images'}
              </option>
            ))}
          </select>
        </div>

        {/* Model Selection Dropdown */}
        <div>
          <label htmlFor="model" className="block text-xs font-semibold text-text mb-2">
            Model
          </label>
          <select
            id="model"
            value={selectedModel}
            onChange={(e) => setSelectedModel(e.target.value)}
            className="w-full px-3 py-2 bg-white border border-border rounded-lg text-sm text-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
            aria-label="AI model selection"
          >
            {models.map((model) => (
              <option key={model.value} value={model.value}>
                {model.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Advanced Accordion */}
      <Accordion title="Advanced" defaultOpen={false}>
        <div className="space-y-4">
          {/* Aspect Ratio */}
          <div>
            <label htmlFor="aspectRatio" className="block text-xs font-semibold text-text mb-2">
              Aspect Ratio
            </label>
            <select
              id="aspectRatio"
              value={aspectRatio}
              onChange={(e) => setAspectRatio(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-border rounded-lg text-sm text-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
              aria-label="Image aspect ratio"
            >
              <option value="1:1">Square (1:1)</option>
              <option value="16:9">Landscape (16:9)</option>
              <option value="9:16">Portrait (9:16)</option>
              <option value="4:3">Standard (4:3)</option>
            </select>
          </div>

          {/* Quality */}
          <div>
            <label htmlFor="quality" className="block text-xs font-semibold text-text mb-2">
              Quality
            </label>
            <select
              id="quality"
              value={quality}
              onChange={(e) => setQuality(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-border rounded-lg text-sm text-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth"
              aria-label="Image quality"
            >
              <option value="standard">Standard</option>
              <option value="high">High</option>
              <option value="premium">Premium</option>
            </select>
          </div>

          {/* Seed */}
          <div>
            <label htmlFor="seed" className="block text-xs font-semibold text-text mb-2">
              Seed (optional)
            </label>
            <input
              id="seed"
              type="text"
              value={seed}
              onChange={(e) => setSeed(e.target.value)}
              placeholder="Leave empty for random"
              className="w-full px-3 py-2 bg-white border border-border rounded-lg text-sm text-text placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100 dark:placeholder-slate-500"
              aria-label="Image seed for reproducibility"
            />
          </div>
        </div>
      </Accordion>

      {/* Styles Accordion */}
      <Accordion title="Styles" defaultOpen={true}>
        <div className="grid grid-cols-2 gap-3">
          {styles.map((style) => (
            <button
              key={style.id}
              onClick={() => setSelectedStyle(selectedStyle === style.id ? null : style.id)}
              className={`p-3 rounded-lg border-2 transition-smooth text-center ${
                selectedStyle === style.id
                  ? 'border-primary bg-white dark:bg-slate-800'
                  : 'border-border hover:border-primary dark:border-slate-800 dark:hover:border-orange-300'
              }`}
              aria-pressed={selectedStyle === style.id}
              aria-label={`Select ${style.label} style`}
            >
              <div className="text-xl mb-1">{style.icon}</div>
              <div className="text-xs font-semibold text-text dark:text-slate-200">{style.label}</div>
            </button>
          ))}
        </div>
      </Accordion>
    </aside>
  );
}
