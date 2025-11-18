'use client';

import React, { useState } from 'react';
import { ArrowRight, Sparkles, Zap, Globe, Users } from 'lucide-react';

interface CTAConfig {
  badge: string;
  title: string;
  subtitle: string;
  primaryButtonText: string;
  primaryButtonHref: string;
  secondaryButtonText: string;
  secondaryButtonHref: string;
  features: Array<{
    icon: string;
    text: string;
  }>;
  socialProof: {
    users: string;
    websites: string;
    rating: string;
  };
}

const defaultConfig: CTAConfig = {
  badge: 'Start Building Today',
  title: 'Your Website is One Prompt Away',
  subtitle:
    "Join thousands of creators who've built professional websites in minutes. Describe your vision, let AI select the perfect templates, and get your live URL instantly.",
  primaryButtonText: 'Start Building Free',
  primaryButtonHref: '/signup',
  secondaryButtonText: 'Watch Demo',
  secondaryButtonHref: '/demo',
  features: [
    { icon: 'sparkles', text: 'AI selects perfect templates' },
    { icon: 'zap', text: 'Live in under 5 minutes' },
    { icon: 'globe', text: 'Custom domain ready' },
    { icon: 'users', text: 'No coding required' },
  ],
  socialProof: {
    users: '10,000+',
    websites: '25,000+',
    rating: '4.9/5',
  },
};

const iconMap = {
  sparkles: Sparkles,
  zap: Zap,
  globe: Globe,
  users: Users,
};

export default function Cta() {
  const [config] = useState<CTAConfig>(defaultConfig);
  const [isHovered, setIsHovered] = useState(false);

  const handlePrimaryClick = () => {
    window.location.href = config.primaryButtonHref;
  };

  const handleSecondaryClick = () => {
    window.location.href = config.secondaryButtonHref;
  };

  return (
    <section className="relative py-24 px-4 overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000"></div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-4 h-4 bg-primary/20 rounded-full animate-bounce delay-300"></div>
      <div className="absolute top-32 right-20 w-3 h-3 bg-accent/30 rounded-full animate-bounce delay-700"></div>
      <div className="absolute bottom-40 left-20 w-5 h-5 bg-secondary/20 rounded-full animate-bounce delay-500"></div>

      <div className="relative max-w-4xl mx-auto text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 bg-primary/10 border border-primary/20 rounded-full text-sm font-medium text-primary">
          <Sparkles className="w-4 h-4" />
          <span data-editable="badge">{config.badge}</span>
        </div>

        {/* Main Title */}
        <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent leading-tight">
          <span data-editable="title">{config.title}</span>
        </h2>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
          <span data-editable="subtitle">{config.subtitle}</span>
        </p>

        {/* Feature Pills */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {config.features.map((feature, index) => {
            const IconComponent = iconMap[feature.icon as keyof typeof iconMap];
            return (
              <div
                key={index}
                className="flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-full text-sm font-medium text-foreground shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105"
              >
                <IconComponent className="w-4 h-4 text-primary" />
                <span data-editable={`feature-${index}-text`}>{feature.text}</span>
              </div>
            );
          })}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <button
            onClick={handlePrimaryClick}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="group relative px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 hover:bg-primary/90 min-w-[200px]"
            data-editable-href="primaryButtonHref"
            data-href={config.primaryButtonHref}
          >
            <span className="flex items-center gap-2">
              <span data-editable="primaryButtonText">{config.primaryButtonText}</span>
              <ArrowRight
                className={`w-5 h-5 transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`}
              />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary/80 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
          </button>

          <button
            onClick={handleSecondaryClick}
            className="group px-8 py-4 bg-secondary text-secondary-foreground rounded-lg font-semibold text-lg border border-border hover:bg-accent hover:text-accent-foreground transition-all duration-300 hover:scale-105 min-w-[200px]"
            data-editable-href="secondaryButtonHref"
            data-href={config.secondaryButtonHref}
          >
            <span className="flex items-center gap-2">
              <span data-editable="secondaryButtonText">{config.secondaryButtonText}</span>
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
            </span>
          </button>
        </div>

        {/* Social Proof */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-8 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-full border-2 border-background flex items-center justify-center text-xs font-bold text-primary-foreground"
                >
                  {String.fromCharCode(65 + i)}
                </div>
              ))}
            </div>
            <span>
              <span data-editable="socialProofUsers" className="font-semibold text-foreground">
                {config.socialProof.users}
              </span>{' '}
              users building with AI
            </span>
          </div>

          <div className="hidden sm:block w-px h-6 bg-border"></div>

          <div className="flex items-center gap-4">
            <span>
              <span data-editable="socialProofWebsites" className="font-semibold text-foreground">
                {config.socialProof.websites}
              </span>{' '}
              websites created
            </span>
            <span className="flex items-center gap-1">
              <span className="text-yellow-500">★</span>
              <span data-editable="socialProofRating" className="font-semibold text-foreground">
                {config.socialProof.rating}
              </span>
            </span>
          </div>
        </div>

        {/* Bottom Accent */}
        <div className="mt-16 flex justify-center">
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-primary to-transparent rounded-full"></div>
        </div>
      </div>

      {/* CSS for grid pattern */}
      <style jsx>{`
        .bg-grid-pattern {
          background-image: radial-gradient(
            circle at 1px 1px,
            rgba(255, 255, 255, 0.15) 1px,
            transparent 0
          );
          background-size: 20px 20px;
        }
      `}</style>
    </section>
  );
}
