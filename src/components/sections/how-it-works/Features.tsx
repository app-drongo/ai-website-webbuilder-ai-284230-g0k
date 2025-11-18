"use client"

import React from 'react';
import { CheckCircle, Zap, Palette, Globe, Code, Sparkles, ArrowRight, Star } from 'lucide-react';

interface FeatureItem {
  icon: React.ReactNode;
  title: string;
  description: string;
  benefits: string[];
  badge?: string;
}

interface FeaturesConfig {
  badge: string;
  title: string;
  subtitle: string;
  features: FeatureItem[];
  ctaTitle: string;
  ctaDescription: string;
  ctaButtonText: string;
  ctaHref: string;
}

const defaultConfig: FeaturesConfig = {
  badge: 'Powerful Features',
  title: 'Everything You Need to Build Professional Websites',
  subtitle:
    'Our AI-powered platform combines intelligent template selection with advanced customization tools to deliver exceptional results every time.',
  features: [
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: 'AI Template Selection',
      description:
        'Describe your website and watch our AI intelligently select the perfect templates for each component based on your industry, style, and requirements.',
      benefits: [
        'Analyzes 100+ professional templates',
        'Matches your brand and industry',
        'Learns from successful websites',
        'Instant template recommendations',
      ],
      badge: 'AI Powered',
    },
    {
      icon: <Palette className="w-6 h-6" />,
      title: 'Smart Customization',
      description:
        'AI automatically customizes colors, fonts, layouts, and content to match your brand. Fine-tune everything through simple conversation.',
      benefits: [
        'Brand-aware color schemes',
        'Content generation & optimization',
        'Layout adaptation',
        'Real-time preview updates',
      ],
    },
    {
      icon: <Code className="w-6 h-6" />,
      title: 'Modern Tech Stack',
      description:
        'Built with Next.js 15, React 19, and Tailwind CSS 4. Your websites are fast, secure, and optimized for performance and SEO.',
      benefits: [
        'Lightning-fast loading times',
        'SEO optimized out of the box',
        'Mobile-first responsive design',
        'Enterprise-grade security',
      ],
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: 'Instant Deployment',
      description:
        'Get a live URL immediately with global CDN. Connect your custom domain with one click and automatic SSL certificate setup.',
      benefits: [
        'Instant live URLs',
        'Global CDN distribution',
        'Custom domain support',
        'Automatic SSL certificates',
      ],
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Template Flexibility',
      description:
        "Don't like AI's choice? Browse and swap any component with alternatives. Mix and match different styles to create your perfect design.",
      benefits: [
        '100+ component variations',
        'One-click template swapping',
        'Mix different design styles',
        'Content preservation',
      ],
    },
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: 'Conversational Editing',
      description:
        "Make changes through natural conversation. 'Make it more modern', 'Add testimonials', 'Change to blue theme' - AI understands and implements instantly.",
      benefits: [
        'Natural language commands',
        'Instant implementation',
        'Context-aware changes',
        'Unlimited revisions',
      ],
    },
  ],
  ctaTitle: 'Ready to Experience AI-Powered Website Building?',
  ctaDescription:
    "Join thousands of users who've discovered the fastest way to create professional websites.",
  ctaButtonText: 'Start Building Free',
  ctaHref: '/signup',
};

export default function Features({ config = defaultConfig }: { config?: FeaturesConfig }) {
  return (
    <section className="relative py-24 bg-background overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <Star className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary" data-editable="badge">
              {config.badge}
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
            <span data-editable="title">{config.title}</span>
          </h2>

          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {config.features.map((feature, index) => (
            <div
              key={index}
              className="group relative p-8 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-1"
            >
              {/* Feature Badge */}
              {feature.badge && (
                <div className="absolute top-4 right-4">
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                    {feature.badge}
                  </span>
                </div>
              )}

              {/* Icon */}
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 text-primary mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                {feature.icon}
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-foreground mb-4 group-hover:text-primary transition-colors duration-300">
                <span data-editable={`feature${index}Title`}>{feature.title}</span>
              </h3>

              <p className="text-muted-foreground mb-6 leading-relaxed">
                <span data-editable={`feature${index}Description`}>{feature.description}</span>
              </p>

              {/* Benefits List */}
              <ul className="space-y-3">
                {feature.benefits.map((benefit, benefitIndex) => (
                  <li key={benefitIndex} className="flex items-start gap-3">
                    <CheckCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">
                      <span data-editable={`feature${index}Benefit${benefitIndex}`}>{benefit}</span>
                    </span>
                  </li>
                ))}
              </ul>

              {/* Hover Effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="relative">
          <div className="text-center p-12 rounded-3xl bg-gradient-to-br from-primary/10 via-primary/5 to-accent/10 border border-primary/20">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/20 via-transparent to-accent/20 opacity-50" />
            <div className="relative">
              <h3 className="text-3xl font-bold text-foreground mb-4">
                <span data-editable="ctaTitle">{config.ctaTitle}</span>
              </h3>

              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                <span data-editable="ctaDescription">{config.ctaDescription}</span>
              </p>

              <button
                onClick={() => (window.location.href = config.ctaHref)}
                data-editable-href="ctaHref"
                data-href={config.ctaHref}
                className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all duration-300 hover:shadow-lg hover:shadow-primary/25 hover:scale-105 group"
              >
                <span data-editable="ctaButtonText">{config.ctaButtonText}</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
