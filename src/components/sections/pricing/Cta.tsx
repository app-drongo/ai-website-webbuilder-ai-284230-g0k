'use client';

import React, { useState } from 'react';
import { ArrowRight, Sparkles, Zap, Globe, CheckCircle } from 'lucide-react';

export default function Cta() {
  const [isHovered, setIsHovered] = useState(false);

  const config = {
    badge: 'Ready to Build?',
    title: 'Your Website is One Prompt Away',
    subtitle:
      "Join 10,000+ users who've built professional websites in minutes. Describe your vision, let AI select the perfect templates, and get your live URL instantly.",
    primaryCta: 'Start Building Free',
    primaryCtaHref: '/signup',
    secondaryCta: 'Watch Demo',
    secondaryCtaHref: '/demo',
    features: [
      'AI selects perfect templates',
      'Live URL in minutes',
      'No coding required',
      'Custom domain ready',
    ],
    socialProof: '10,000+',
    socialProofLabel: 'websites built',
    guarantee: 'Free forever • No credit card required',
  };

  return (
    <section className="relative py-24 px-4 overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-secondary/5 rounded-full blur-3xl animate-pulse delay-500" />
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-primary/20 rounded-full animate-bounce"
            style={{
              left: `${20 + i * 15}%`,
              top: `${30 + (i % 2) * 40}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${3 + i * 0.5}s`,
            }}
          />
        ))}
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
        <h2 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in delay-200">
          <span
            className="bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent"
            data-editable="title"
          >
            {config.title}
          </span>
        </h2>

        {/* Subtitle */}
        <p
          className="text-lg md:text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed animate-fade-in delay-300"
          data-editable="subtitle"
        >
          {config.subtitle}
        </p>

        {/* Feature Pills */}
        <div className="flex flex-wrap justify-center gap-3 mb-10 animate-fade-in delay-400">
          {config.features.map((feature, index) => (
            <div
              key={index}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border hover:border-primary/30 transition-all duration-300 hover:scale-105"
            >
              <CheckCircle className="w-4 h-4 text-primary" />
              <span
                className="text-sm font-medium text-foreground"
                data-editable={`feature${index + 1}`}
              >
                {feature}
              </span>
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8 animate-fade-in delay-500">
          <button
            className="group relative px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold text-lg hover:bg-primary/90 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/25 flex items-center justify-center gap-2"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            data-editable-href="primaryCtaHref"
            data-href={config.primaryCtaHref}
          >
            <Zap className="w-5 h-5" />
            <span data-editable="primaryCta">{config.primaryCta}</span>
            <ArrowRight
              className={`w-5 h-5 transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`}
            />

            {/* Button Glow Effect */}
            <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-primary/50 to-primary/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl -z-10" />
          </button>

          <button
            className="px-8 py-4 bg-card text-foreground border border-border rounded-lg font-semibold text-lg hover:bg-accent hover:border-primary/30 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
            data-editable-href="secondaryCtaHref"
            data-href={config.secondaryCtaHref}
          >
            <Globe className="w-5 h-5" />
            <span data-editable="secondaryCta">{config.secondaryCta}</span>
          </button>
        </div>

        {/* Social Proof */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 animate-fade-in delay-600">
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent border-2 border-background flex items-center justify-center text-xs font-bold text-primary-foreground"
                >
                  {String.fromCharCode(65 + i)}
                </div>
              ))}
            </div>
            <div className="text-left">
              <div className="text-2xl font-bold text-foreground">
                <span data-editable="socialProof">{config.socialProof}</span>
              </div>
              <div className="text-sm text-muted-foreground" data-editable="socialProofLabel">
                {config.socialProofLabel}
              </div>
            </div>
          </div>

          <div className="hidden sm:block w-px h-8 bg-border" />

          <div className="text-sm text-muted-foreground" data-editable="guarantee">
            {config.guarantee}
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-10 left-10 w-20 h-20 border border-primary/20 rounded-full animate-spin-slow" />
        <div className="absolute bottom-10 right-10 w-16 h-16 border border-accent/20 rounded-full animate-spin-slow delay-1000" />
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }

        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }

        .delay-200 {
          animation-delay: 0.2s;
        }

        .delay-300 {
          animation-delay: 0.3s;
        }

        .delay-400 {
          animation-delay: 0.4s;
        }

        .delay-500 {
          animation-delay: 0.5s;
        }

        .delay-600 {
          animation-delay: 0.6s;
        }

        .delay-1000 {
          animation-delay: 1s;
        }
      `}</style>
    </section>
  );
}
