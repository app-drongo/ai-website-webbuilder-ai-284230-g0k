"use client"

import React from 'react';
import { ChevronRight, Sparkles, Zap, Layers, Globe } from 'lucide-react';

interface PageHeaderProps {
  title?: string;
  subtitle?: string;
  breadcrumbs?: Array<{ label: string; href?: string }>;
  showBadge?: boolean;
  badgeText?: string;
}

export default function Pageheader({
  title = 'From Prompt to Live Website in Minutes',
  subtitle = 'Our AI handles everything - template selection, customization, and deployment. See exactly how your idea becomes a professional website.',
  breadcrumbs = [{ label: 'Home', href: '/' }, { label: 'How It Works' }],
  showBadge = true,
  badgeText = 'Step-by-Step Process',
}: PageHeaderProps) {
  return (
    <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-muted/30">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-primary/5 to-accent/5 rounded-full blur-3xl animate-spin-slow" />
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 animate-float">
          <div className="w-8 h-8 bg-primary/20 rounded-lg rotate-45 animate-pulse" />
        </div>
        <div className="absolute top-1/3 right-1/4 animate-float delay-500">
          <Sparkles className="w-6 h-6 text-primary/40 animate-pulse" />
        </div>
        <div className="absolute bottom-1/3 left-1/3 animate-float delay-1000">
          <Zap className="w-5 h-5 text-accent/40 animate-pulse" />
        </div>
        <div className="absolute bottom-1/4 right-1/3 animate-float delay-700">
          <div className="w-6 h-6 bg-accent/20 rounded-full animate-pulse" />
        </div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Breadcrumbs */}
          <nav className="flex items-center justify-center space-x-2 text-sm text-muted-foreground animate-fade-in">
            {breadcrumbs.map((crumb, index) => (
              <React.Fragment key={index}>
                {crumb.href ? (
                  <a
                    href={crumb.href}
                    className="hover:text-foreground transition-colors duration-200"
                    data-editable-href={`breadcrumb-${index}-href`}
                    data-href={crumb.href}
                  >
                    <span data-editable={`breadcrumb-${index}-label`}>{crumb.label}</span>
                  </a>
                ) : (
                  <span
                    className="text-foreground font-medium"
                    data-editable={`breadcrumb-${index}-label`}
                  >
                    {crumb.label}
                  </span>
                )}
                {index < breadcrumbs.length - 1 && <ChevronRight className="w-4 h-4" />}
              </React.Fragment>
            ))}
          </nav>

          {/* Badge */}
          {showBadge && (
            <div className="flex justify-center animate-fade-in delay-200">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium backdrop-blur-sm">
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                <span data-editable="badgeText">{badgeText}</span>
              </div>
            </div>
          )}

          {/* Main Title */}
          <div className="space-y-4 animate-fade-in delay-300">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              <span
                className="bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent animate-gradient-x"
                data-editable="title"
              >
                {title}
              </span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              <span data-editable="subtitle">{subtitle}</span>
            </p>
          </div>

          {/* Feature Highlights */}
          <div className="flex flex-wrap justify-center gap-4 animate-fade-in delay-500">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-card/50 border border-border/50 backdrop-blur-sm hover:bg-card/80 transition-all duration-300">
              <Layers className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-foreground">AI Template Selection</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-card/50 border border-border/50 backdrop-blur-sm hover:bg-card/80 transition-all duration-300">
              <Zap className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-foreground">Instant Customization</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-card/50 border border-border/50 backdrop-blur-sm hover:bg-card/80 transition-all duration-300">
              <Globe className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-foreground">Live in Minutes</span>
            </div>
          </div>

          {/* Process Steps Indicator */}
          <div className="flex justify-center items-center gap-4 pt-8 animate-fade-in delay-700">
            <div className="flex items-center gap-3">
              {[1, 2, 3, 4].map((step, index) => (
                <React.Fragment key={step}>
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/20 border-2 border-primary/40 text-primary text-sm font-bold animate-pulse">
                    {step}
                  </div>
                  {index < 3 && (
                    <div className="w-8 h-0.5 bg-gradient-to-r from-primary/40 to-primary/20 animate-pulse" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
