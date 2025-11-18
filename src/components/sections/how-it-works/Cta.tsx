'use client';

import React, { useState, useEffect } from 'react';
import { ArrowRight, Sparkles, Zap, Globe, Users, Star } from 'lucide-react';

export default function Cta() {
  const [isVisible, setIsVisible] = useState(false);
  const [currentFeature, setCurrentFeature] = useState(0);

  const config = {
    badge: 'Ready to Build?',
    title: 'Your Website is One Prompt Away',
    subtitle:
      "Join thousands of creators who've already built their dream websites with AI. No coding, no complexity - just describe what you need and watch it come to life.",
    primaryCta: 'Start Building Free',
    primaryCtaHref: '/signup',
    secondaryCta: 'Watch Demo',
    secondaryCtaHref: '/demo',
    features: [
      'AI selects perfect templates',
      'Live URL in minutes',
      'Custom domain ready',
      'No coding required',
    ],
    stats: [
      { number: '10,000+', label: 'Websites Created' },
      { number: '4.9/5', label: 'User Rating' },
      { number: '2 min', label: 'Average Build Time' },
    ],
    testimonial: 'WebBuilder AI turned my idea into a live website in under 3 minutes. Incredible!',
    testimonialAuthor: 'Sarah Chen',
    testimonialRole: 'Startup Founder',
  };

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentFeature(prev => (prev + 1) % config.features.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [config.features.length]);

  const handlePrimaryCta = () => {
    window.location.href = config.primaryCtaHref;
  };

  const handleSecondaryCta = () => {
    window.location.href = config.secondaryCtaHref;
  };

  return (
    <section className="relative py-24 px-4 overflow-hidden bg-gradient-to-br from-background via-background to-muted">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000" />

        {/* Floating Particles */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-primary/20 rounded-full animate-bounce"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <div className="relative max-w-6xl mx-auto">
        <div
          className={`text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8 group hover:bg-primary/20 transition-all duration-300">
            <Sparkles className="w-4 h-4 text-primary animate-pulse" />
            <span className="text-sm font-medium text-primary" data-editable="badge">
              {config.badge}
            </span>
            <div className="w-2 h-2 bg-primary rounded-full animate-ping" />
          </div>

          {/* Main Title */}
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent leading-tight">
            <span data-editable="title">{config.title}</span>
          </h2>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>

          {/* Animated Features */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {config.features.map((feature, index) => (
              <div
                key={index}
                className={`px-4 py-2 rounded-full border transition-all duration-500 ${
                  currentFeature === index
                    ? 'bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/25 scale-105'
                    : 'bg-card text-card-foreground border-border hover:border-primary/50'
                }`}
              >
                <span className="text-sm font-medium" data-editable={`feature${index}`}>
                  {feature}
                </span>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <button
              onClick={handlePrimaryCta}
              data-editable-href="primaryCtaHref"
              data-href={config.primaryCtaHref}
              className="group relative px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold text-lg transition-all duration-300 hover:bg-primary/90 hover:scale-105 hover:shadow-xl hover:shadow-primary/25 min-w-[200px]"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary/80 rounded-lg blur opacity-75 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative flex items-center justify-center gap-2">
                <Zap className="w-5 h-5 group-hover:animate-pulse" />
                <span data-editable="primaryCta">{config.primaryCta}</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </div>
            </button>

            <button
              onClick={handleSecondaryCta}
              data-editable-href="secondaryCtaHref"
              data-href={config.secondaryCtaHref}
              className="group px-8 py-4 bg-card text-card-foreground border border-border rounded-lg font-semibold text-lg transition-all duration-300 hover:bg-accent hover:text-accent-foreground hover:border-primary/50 hover:scale-105 min-w-[200px]"
            >
              <div className="flex items-center justify-center gap-2">
                <Globe className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
                <span data-editable="secondaryCta">{config.secondaryCta}</span>
              </div>
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {config.stats.map((stat, index) => (
              <div
                key={index}
                className={`text-center transition-all duration-700 delay-${index * 200} ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
              >
                <div
                  className="text-3xl md:text-4xl font-bold text-primary mb-2"
                  data-editable={`statNumber${index}`}
                >
                  {stat.number}
                </div>
                <div className="text-muted-foreground" data-editable={`statLabel${index}`}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* Testimonial */}
          <div
            className={`max-w-2xl mx-auto transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <div className="bg-card border border-border rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group">
              <div className="flex justify-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>

              <blockquote className="text-lg text-card-foreground mb-6 italic">
                "<span data-editable="testimonial">{config.testimonial}</span>"
              </blockquote>

              <div className="flex items-center justify-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                  <Users className="w-6 h-6 text-primary-foreground" />
                </div>
                <div className="text-left">
                  <div
                    className="font-semibold text-card-foreground"
                    data-editable="testimonialAuthor"
                  >
                    {config.testimonialAuthor}
                  </div>
                  <div className="text-sm text-muted-foreground" data-editable="testimonialRole">
                    {config.testimonialRole}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-1/2 left-8 w-1 h-32 bg-gradient-to-b from-transparent via-primary to-transparent opacity-50" />
      <div className="absolute top-1/2 right-8 w-1 h-32 bg-gradient-to-b from-transparent via-accent to-transparent opacity-50" />
    </section>
  );
}
