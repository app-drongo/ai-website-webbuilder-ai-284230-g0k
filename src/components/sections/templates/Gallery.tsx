'use client';

import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  X,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
} from 'lucide-react';

interface GalleryItem {
  id: string;
  type: 'image' | 'video';
  src: string;
  thumbnail?: string;
  title: string;
  description?: string;
  category: string;
}

interface GalleryConfig {
  title: string;
  subtitle: string;
  categories: string[];
  items: GalleryItem[];
}

const defaultConfig: GalleryConfig = {
  title: 'Website Gallery',
  subtitle: 'Explore our collection of AI-generated websites and templates',
  categories: ['All', 'SaaS', 'E-commerce', 'Portfolio', 'Landing Pages'],
  items: [
    {
      id: '1',
      type: 'image',
      src: '/api/placeholder/800/600',
      title: 'AI SaaS Dashboard',
      description: 'Modern dashboard for AI-powered analytics platform',
      category: 'SaaS',
    },
    {
      id: '2',
      type: 'image',
      src: '/api/placeholder/800/600',
      title: 'E-commerce Store',
      description: 'Clean and modern online store design',
      category: 'E-commerce',
    },
    {
      id: '3',
      type: 'video',
      src: '/api/placeholder/video/800/600',
      thumbnail: '/api/placeholder/800/600',
      title: 'Portfolio Showcase',
      description: 'Creative portfolio with smooth animations',
      category: 'Portfolio',
    },
    {
      id: '4',
      type: 'image',
      src: '/api/placeholder/800/600',
      title: 'Landing Page',
      description: 'High-converting landing page design',
      category: 'Landing Pages',
    },
    {
      id: '5',
      type: 'image',
      src: '/api/placeholder/800/600',
      title: 'SaaS Marketing Site',
      description: 'Complete marketing website for SaaS product',
      category: 'SaaS',
    },
    {
      id: '6',
      type: 'video',
      src: '/api/placeholder/video/800/600',
      thumbnail: '/api/placeholder/800/600',
      title: 'Product Demo',
      description: 'Interactive product demonstration',
      category: 'Landing Pages',
    },
  ],
};

export default function Gallery() {
  const [config] = useState<GalleryConfig>(defaultConfig);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const filteredItems =
    selectedCategory === 'All'
      ? config.items
      : config.items.filter(item => item.category === selectedCategory);

  const openLightbox = (item: GalleryItem) => {
    setLightboxItem(item);
    setCurrentIndex(filteredItems.findIndex(i => i.id === item.id));
  };

  const closeLightbox = () => {
    setLightboxItem(null);
    setIsPlaying(false);
  };

  const navigateLightbox = (direction: 'prev' | 'next') => {
    const newIndex =
      direction === 'prev'
        ? (currentIndex - 1 + filteredItems.length) % filteredItems.length
        : (currentIndex + 1) % filteredItems.length;

    setCurrentIndex(newIndex);
    setLightboxItem(filteredItems[newIndex]);
    setIsPlaying(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navigateLightbox('prev');
    if (e.key === 'ArrowRight') navigateLightbox('next');
  };

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <span data-editable="badge">Gallery</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {config.categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                selectedCategory === category
                  ? 'bg-primary text-primary-foreground shadow-lg'
                  : 'bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              className="group relative bg-card rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
              onClick={() => openLightbox(item)}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="aspect-[4/3] relative overflow-hidden">
                <img
                  src={item.type === 'video' ? item.thumbnail || item.src : item.src}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />

                {/* Video Play Button */}
                {item.type === 'video' && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-colors duration-300">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <Play className="w-6 h-6 text-primary-foreground ml-1" />
                    </div>
                  </div>
                )}

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Category Badge */}
                <div className="absolute top-3 left-3 px-2 py-1 bg-primary/90 text-primary-foreground text-xs font-medium rounded-full">
                  {item.category}
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors duration-200">
                  {item.title}
                </h3>
                {item.description && (
                  <p className="text-sm text-muted-foreground line-clamp-2">{item.description}</p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox */}
        {lightboxItem && (
          <div
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={closeLightbox}
            onKeyDown={handleKeyDown}
            tabIndex={0}
            role="dialog"
            aria-modal="true"
            aria-label="Gallery lightbox"
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-colors duration-200"
              aria-label="Close lightbox"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Navigation Buttons */}
            {filteredItems.length > 1 && (
              <>
                <button
                  onClick={e => {
                    e.stopPropagation();
                    navigateLightbox('prev');
                  }}
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-colors duration-200"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={e => {
                    e.stopPropagation();
                    navigateLightbox('next');
                  }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-colors duration-200"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}

            {/* Media Content */}
            <div className="max-w-5xl max-h-[80vh] relative" onClick={e => e.stopPropagation()}>
              {lightboxItem.type === 'image' ? (
                <img
                  src={lightboxItem.src}
                  alt={lightboxItem.title}
                  className="max-w-full max-h-full object-contain rounded-lg"
                />
              ) : (
                <div className="relative">
                  <video
                    src={lightboxItem.src}
                    className="max-w-full max-h-full object-contain rounded-lg"
                    controls={false}
                    autoPlay={isPlaying}
                    muted={isMuted}
                    loop
                  />

                  {/* Video Controls */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2">
                    <button
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="w-10 h-10 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-colors duration-200"
                    >
                      {isPlaying ? (
                        <Pause className="w-5 h-5" />
                      ) : (
                        <Play className="w-5 h-5 ml-0.5" />
                      )}
                    </button>
                    <button
                      onClick={() => setIsMuted(!isMuted)}
                      className="w-10 h-10 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-colors duration-200"
                    >
                      {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                    </button>
                    <div className="flex-1" />
                    <button
                      onClick={() => {
                        const video = document.querySelector('video');
                        if (video) {
                          if (document.fullscreenElement) {
                            document.exitFullscreen();
                          } else {
                            video.requestFullscreen();
                          }
                        }
                      }}
                      className="w-10 h-10 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-colors duration-200"
                    >
                      <Maximize2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              )}

              {/* Media Info */}
              <div className="absolute bottom-4 left-4 right-4 bg-black/50 rounded-lg p-4 text-white">
                <h3 className="font-semibold text-lg mb-1">{lightboxItem.title}</h3>
                {lightboxItem.description && (
                  <p className="text-sm text-gray-300">{lightboxItem.description}</p>
                )}
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs bg-primary/80 px-2 py-1 rounded-full">
                    {lightboxItem.category}
                  </span>
                  <span className="text-xs text-gray-400">
                    {currentIndex + 1} of {filteredItems.length}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Floating Decorative Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-primary/5 rounded-full blur-xl animate-pulse" />
        <div
          className="absolute bottom-20 right-10 w-32 h-32 bg-accent/5 rounded-full blur-xl animate-pulse"
          style={{ animationDelay: '1s' }}
        />
      </div>
    </section>
  );
}
