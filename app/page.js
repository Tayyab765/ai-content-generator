'use client';

import { useState } from 'react';
import Header from '../components/Header';
import GalleryStrip from '../components/GalleryStrip';
import Sidebar from '../components/Sidebar';
import PromptCard from '../components/PromptCard';
import ImageGrid from '../components/ImageGrid';

export default function Home() {
  const [selectedMode, setSelectedMode] = useState('image');
  const [prompt, setPrompt] = useState('');
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedModel, setSelectedModel] = useState('flux-pro');
  const [selectedImageCount, setSelectedImageCount] = useState(4);
  const [generatedPrompt, setGeneratedPrompt] = useState('');

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      alert('Please enter a prompt');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt,
          model: selectedModel,
          imageCount: selectedImageCount,
          mode: selectedMode,
        }),
      });

      if (!response.ok) throw new Error('Failed to generate');

      const data = await response.json();
      setImages(data.images);
      setGeneratedPrompt(data.prompt);
      setPrompt('');
    } catch (error) {
      console.error('Generation error:', error);
      alert('Failed to generate images. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <Header />

      {/* History Gallery */}
      <GalleryStrip />

      {/* Main Layout */}
      <div className="flex flex-col lg:flex-row gap-4 md:gap-5 lg:gap-6 px-3 sm:px-4 md:px-6 lg:px-6 py-3 sm:py-4 md:py-6 lg:py-8">
        {/* Sidebar */}
        <Sidebar
          selectedMode={selectedMode}
          setSelectedMode={setSelectedMode}
          prompt={prompt}
          setPrompt={setPrompt}
          selectedModel={selectedModel}
          setSelectedModel={setSelectedModel}
          selectedImageCount={selectedImageCount}
          setSelectedImageCount={setSelectedImageCount}
          onGenerate={handleGenerate}
          loading={loading}
        />

        {/* Main Content Area */}
        <div className="flex-1 space-y-6 min-w-0">
          {/* Prompt Card */}
          {generatedPrompt && (
            <PromptCard
              prompt={generatedPrompt}
              model={selectedModel}
            />
          )}

          {/* Image Grid */}
          <ImageGrid
            images={images}
            loading={loading}
          />
        </div>
      </div>
    </div>
  );
}
