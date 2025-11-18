'use client';

import React, { useState, useEffect } from 'react';
import { ArrowRight, Play, Sparkles, Zap, Globe, Palette, Users, Star } from 'lucide-react';

interface HeroConfig {
  badge: string;
  title: string;
  subtitle: string;
  primaryCta: string;
  secondaryCta: string;
  primaryCtaHref: string;
  secondaryCtaHref: string;
  videoThumbnail: string;
  videoUrl: string;
  userCount: string;
  rating: string;
  features: Array<{
    icon: string;
    text: string;
  }>;
  steps: Array<{
    number: string;
    title: string;
    description: string;
  }>;
}

const defaultConfig: HeroConfig = {
  badge: '✨ From Prompt to Live Website in Minutes',
  title: 'From Prompt to Live Website in Minutes',
  subtitle:
    'Our AI handles everything - template selection, customization, and deployment. Just describe what you need and watch your website come to life.',
  primaryCta: 'Start Building Free',
  secondaryCta: 'Watch Demo',
  primaryCtaHref: '/signup',
  secondaryCtaHref: '#demo',
  videoThumbnail: '/api/placeholder/600/400',
  videoUrl: 'https://www.youtube.com/watch?v=demo',
  userCount: '10,000+',
  rating: '4.9',
  features: [
    { icon: 'sparkles', text: 'AI Template Selection' },
    { icon: 'zap', text: 'Instant Customization' },
    { icon: 'globe', text: 'Live URL in Minutes' },
    { icon: 'palette', text: '100+ Templates' },
  ],
  steps: [
    {
      number: '01',
      title: 'Describe Your Website',
      description: 'Enter a simple prompt about what you need',
    },
    {
      number: '02',
      title: 'AI Selects Templates',
      description: 'AI picks perfect templates for each section',
    },
    {
      number: '03',
      title: 'AI Customizes Everything',
      description: 'Content, colors, and layout adapted to your vision',
    },
    {
      number: '04',
      title: 'Get Live URL',
      description: 'Your website goes live instantly with shareable URL',
    },
  ],
};

export default function Hero({ config = defaultConfig }: { config?: HeroConfig }) {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep(prev => (prev + 1) % config.steps.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [config.steps.length]);

  const getIcon = (iconName: string) => {
    const icons = {
      sparkles: Sparkles,
      zap: Zap,
      globe: Globe,
      palette: Palette,
    };
    const IconComponent = icons[iconName as keyof typeof icons] || Sparkles;
    return <IconComponent className="w-4 h-4" />;
  };

  const handleVideoPlay = () => {
    setIsVideoPlaying(true);
  };

  return (
    <section className="relative min-h-screen bg-background overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-float opacity-20"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${3 + Math.random() * 4}s`,
              }}
            >
              <div className="w-2 h-2 bg-primary rounded-full blur-sm" />
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm font-medium text-primary">
              <Sparkles className="w-4 h-4" />
              <span data-editable="badge">{config.badge}</span>
            </div>

            {/* Title */}
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                <span
                  data-editable="title"
                  className="bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent"
                >
                  {config.title}
                </span>
              </h1>

              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl">
                <span data-editable="subtitle">{config.subtitle}</span>
              </p>
            </div>

            {/* Feature Pills */}
            <div className="flex flex-wrap gap-3">
              {config.features.map((feature, index) => (
                <div
                  key={index}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/50 text-sm font-medium text-accent-foreground animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {getIcon(feature.icon)}
                  <span data-editable={`feature-${index}`}>{feature.text}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => (window.location.href = config.primaryCtaHref)}
                data-editable-href="primaryCtaHref"
                data-href={config.primaryCtaHref}
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold text-lg hover:bg-primary/90 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/25"
              >
                <span data-editable="primaryCta">{config.primaryCta}</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => (window.location.href = config.secondaryCtaHref)}
                data-editable-href="secondaryCtaHref"
                data-href={config.secondaryCtaHref}
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-secondary text-secondary-foreground rounded-lg font-semibold text-lg hover:bg-secondary/80 transition-all duration-300 border border-border"
              >
                <Play className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span data-editable="secondaryCta">{config.secondaryCta}</span>
              </button>
            </div>

            {/* Social Proof */}
            <div className="flex items-center gap-6 pt-4">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {[...Array(4)].map((_, i) => (
                    <div
                      key={i}
                      className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary border-2 border-background"
                    />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  <span data-editable="userCount">{config.userCount}</span> users building with AI
                </span>
              </div>

              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
                <span className="text-sm text-muted-foreground ml-1">
                  <span data-editable="rating">{config.rating}</span> rating
                </span>
              </div>
            </div>
          </div>

          {/* Right Content - Process Visualization */}
          <div className="relative animate-fade-in" style={{ animationDelay: '0.3s' }}>
            {/* Video/Demo Section */}
            <div className="relative mb-8">
              <div className="relative rounded-2xl overflow-hidden bg-card border border-border shadow-2xl">
                {!isVideoPlaying ? (
                  <div className="relative group cursor-pointer" onClick={handleVideoPlay}>
                    <img
                      src={config.videoThumbnail}
                      alt="Demo video thumbnail"
                      className="w-full h-64 md:h-80 object-cover"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                      <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Play className="w-8 h-8 text-primary-foreground ml-1" />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="w-full h-64 md:h-80 bg-muted flex items-center justify-center">
                    <div className="text-center">
                      <Play className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                      <p className="text-muted-foreground">Video would play here</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Process Steps */}
            <div className="space-y-4">
              {config.steps.map((step, index) => (
                <div
                  key={index}
                  className={`flex items-start gap-4 p-4 rounded-xl transition-all duration-500 ${
                    currentStep === index
                      ? 'bg-primary/10 border border-primary/20 scale-105'
                      : 'bg-card/50 border border-border hover:bg-card/80'
                  }`}
                >
                  <div
                    className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                      currentStep === index
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    <span data-editable={`step-number-${index}`}>{step.number}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3
                      className={`font-semibold transition-colors ${
                        currentStep === index ? 'text-primary' : 'text-foreground'
                      }`}
                    >
                      <span data-editable={`step-title-${index}`}>{step.title}</span>
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      <span data-editable={`step-description-${index}`}>{step.description}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
