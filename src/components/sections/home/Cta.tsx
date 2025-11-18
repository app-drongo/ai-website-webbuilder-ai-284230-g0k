'use client';

import React, { useState } from 'react';
import { ArrowRight, Sparkles, Zap, Globe } from 'lucide-react';

export default function Cta() {
  const [isHovered, setIsHovered] = useState(false);

  const config = {
    badge: 'Ready to Build?',
    title: 'Your Website is One Prompt Away',
    subtitle:
      "Join 10,000+ users who've built professional websites in minutes. No coding, no setup, no complexity.",
    primaryCta: 'Start Building Free',
    secondaryCta: 'Watch Demo',
    primaryHref: '/signup',
    secondaryHref: '/demo',
    features: ['Live URL in minutes', 'AI template selection', 'Custom domain ready'],
  };

  return (
    <section className="relative py-24 px-4 overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000"></div>

      {/* Floating Elements */}
      <div className="absolute top-32 left-1/4 animate-bounce delay-300">
        <div className="w-8 h-8 bg-primary/20 rounded-lg rotate-12 flex items-center justify-center">
          <Sparkles className="w-4 h-4 text-primary" />
        </div>
      </div>
      <div className="absolute top-40 right-1/3 animate-bounce delay-700">
        <div className="w-6 h-6 bg-accent/20 rounded-full flex items-center justify-center">
          <Zap className="w-3 h-3 text-accent-foreground" />
        </div>
      </div>
      <div className="absolute bottom-32 left-1/3 animate-bounce delay-500">
        <div className="w-10 h-10 bg-secondary/20 rounded-xl -rotate-12 flex items-center justify-center">
          <Globe className="w-5 h-5 text-secondary-foreground" />
        </div>
      </div>

      <div className="relative max-w-4xl mx-auto text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8 animate-fade-in">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-primary" data-editable="badge">
            {config.badge}
          </span>
        </div>

        {/* Main Title */}
        <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent leading-tight animate-fade-in-up delay-200">
          <span data-editable="title">{config.title}</span>
        </h2>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed animate-fade-in-up delay-400">
          <span data-editable="subtitle">{config.subtitle}</span>
        </p>

        {/* Features List */}
        <div className="flex flex-wrap justify-center gap-6 mb-12 animate-fade-in-up delay-600">
          {config.features.map((feature, index) => (
            <div key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              <span data-editable={`feature${index + 1}`}>{feature}</span>
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 animate-fade-in-up delay-800">
          <button
            onClick={() => (window.location.href = config.primaryHref)}
            data-editable-href="primaryHref"
            data-href={config.primaryHref}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="group relative px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold text-lg transition-all duration-300 hover:bg-primary/90 hover:scale-105 hover:shadow-xl hover:shadow-primary/25 min-w-[200px]"
          >
            <span className="relative z-10 flex items-center gap-2">
              <span data-editable="primaryCta">{config.primaryCta}</span>
              <ArrowRight
                className={`w-5 h-5 transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`}
              />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary/80 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>

          <button
            onClick={() => (window.location.href = config.secondaryHref)}
            data-editable-href="secondaryHref"
            data-href={config.secondaryHref}
            className="group px-8 py-4 border border-border text-foreground rounded-lg font-semibold text-lg transition-all duration-300 hover:bg-accent hover:border-accent-foreground/20 hover:scale-105 min-w-[200px]"
          >
            <span className="flex items-center gap-2">
              <span data-editable="secondaryCta">{config.secondaryCta}</span>
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
            </span>
          </button>
        </div>

        {/* Bottom Visual Element */}
        <div className="relative">
          <div className="flex justify-center items-center gap-4 text-sm text-muted-foreground animate-fade-in-up delay-1000">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map(i => (
                <div
                  key={i}
                  className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-full border-2 border-background flex items-center justify-center text-xs font-bold text-primary-foreground"
                >
                  {String.fromCharCode(64 + i)}
                </div>
              ))}
            </div>
            <span>Join thousands building with AI</span>
          </div>
        </div>
      </div>

      {/* Animated Border */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent"></div>
    </section>
  );
}
