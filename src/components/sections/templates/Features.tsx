"use client"

import React from 'react';
import { CheckCircle, Zap, Palette, Globe, Code, Smartphone, Shield, Rocket } from 'lucide-react';

interface FeatureItem {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  badge?: string;
}

const features: FeatureItem[] = [
  {
    icon: Zap,
    title: 'AI Template Selection',
    description:
      'Describe your needs, AI picks the perfect templates for each section. Smart matching based on industry, style, and functionality requirements.',
    badge: 'AI Powered',
  },
  {
    icon: Palette,
    title: '100+ Component Templates',
    description:
      'Swap any component with alternatives if you prefer. Hero sections, features, pricing tables, testimonials, and more professional designs.',
    badge: 'Premium',
  },
  {
    icon: Code,
    title: 'Instant Customization',
    description:
      'AI adapts everything - content, colors, layout - to your brand. Real-time preview with conversational editing through our AI chat interface.',
    badge: 'Smart',
  },
  {
    icon: Globe,
    title: 'Live Instantly',
    description:
      'Get a shareable URL immediately, add custom domain anytime. Global CDN deployment with automatic SSL certificates and enterprise security.',
    badge: 'Fast',
  },
  {
    icon: Smartphone,
    title: 'Fully Responsive',
    description:
      'Every template is mobile-first and responsive. Your website looks perfect on desktop, tablet, and mobile devices automatically.',
    badge: 'Mobile Ready',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description:
      'Built with security best practices. Automatic SSL, secure hosting, GDPR compliance, and enterprise-grade infrastructure protection.',
    badge: 'Secure',
  },
  {
    icon: Rocket,
    title: 'Modern Tech Stack',
    description:
      'Built with Next.js 15, React 19, TypeScript, and Tailwind CSS 4. Fast loading, SEO optimized, and future-proof technology.',
    badge: 'Latest',
  },
  {
    icon: CheckCircle,
    title: 'No Coding Required',
    description:
      'Visual editor with drag-and-drop functionality. Edit text inline, swap components, and customize everything without touching code.',
    badge: 'Easy',
  },
];

export default function Features() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-20 animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl opacity-20 animate-pulse delay-1000" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6 border border-primary/20">
            <Zap className="w-4 h-4" />
            <span data-editable="badge">Key Features</span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            <span data-editable="title">Everything You Need to Build</span>
            <br />
            <span className="bg-gradient-to-r from-primary via-primary to-accent bg-clip-text text-transparent">
              <span data-editable="titleHighlight">Professional Websites</span>
            </span>
          </h2>

          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            <span data-editable="description">
              From AI-powered template selection to instant deployment, WebBuilder AI provides all
              the tools and features you need to create stunning websites without any technical
              expertise.
            </span>
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={index}
                className="group relative bg-card border border-border rounded-2xl p-6 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1"
              >
                {/* Badge */}
                {feature.badge && (
                  <div className="absolute -top-3 left-6">
                    <span className="bg-gradient-to-r from-primary to-accent text-primary-foreground px-3 py-1 rounded-full text-xs font-semibold shadow-lg">
                      {feature.badge}
                    </span>
                  </div>
                )}

                {/* Icon */}
                <div className="mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-6 h-6 text-primary" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                  {feature.title}
                </h3>

                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>

                {/* Hover effect overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </div>
            );
          })}
        </div>

        {/* Stats Section */}
        <div className="bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-3xl p-8 md:p-12 border border-primary/20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="group">
              <div className="text-3xl md:text-4xl font-bold text-foreground mb-2 group-hover:scale-110 transition-transform duration-300">
                <span data-editable="stat1Number">100+</span>
              </div>
              <div className="text-muted-foreground font-medium">
                <span data-editable="stat1Label">Component Templates</span>
              </div>
            </div>

            <div className="group">
              <div className="text-3xl md:text-4xl font-bold text-foreground mb-2 group-hover:scale-110 transition-transform duration-300">
                <span data-editable="stat2Number">10K+</span>
              </div>
              <div className="text-muted-foreground font-medium">
                <span data-editable="stat2Label">Websites Created</span>
              </div>
            </div>

            <div className="group">
              <div className="text-3xl md:text-4xl font-bold text-foreground mb-2 group-hover:scale-110 transition-transform duration-300">
                <span data-editable="stat3Number">99.9%</span>
              </div>
              <div className="text-muted-foreground font-medium">
                <span data-editable="stat3Label">Uptime Guarantee</span>
              </div>
            </div>

            <div className="group">
              <div className="text-3xl md:text-4xl font-bold text-foreground mb-2 group-hover:scale-110 transition-transform duration-300">
                <span data-editable="stat4Number">&lt;2s</span>
              </div>
              <div className="text-muted-foreground font-medium">
                <span data-editable="stat4Label">Average Load Time</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-lg text-muted-foreground mb-6">
            <span data-editable="ctaText">Ready to experience the future of website building?</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-gradient-to-r from-primary to-accent text-primary-foreground px-8 py-4 rounded-xl font-semibold hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 hover:scale-105 flex items-center gap-2">
              <Rocket className="w-5 h-5" />
              <span data-editable="primaryCta">Start Building Free</span>
            </button>

            <button className="border border-border text-foreground px-8 py-4 rounded-xl font-semibold hover:bg-accent hover:text-accent-foreground transition-all duration-300 hover:scale-105">
              <span data-editable="secondaryCta">View Templates</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
