"use client"
import React from 'react';
import { ChevronRight, Sparkles, Users, Zap, Globe } from 'lucide-react';

interface PageHeaderProps {
  title?: string;
  subtitle?: string;
  badge?: string;
  breadcrumbs?: Array<{ label: string; href?: string }>;
  showStats?: boolean;
  className?: string;
}

export default function Pageheader({
  title = 'AI-Powered Website Creation for Everyone',
  subtitle = 'We combine beautiful design templates with intelligent AI to make professional website creation instant and accessible',
  badge = 'Our Story',
  breadcrumbs = [{ label: 'Home', href: '/' }, { label: 'About' }],
  showStats = true,
  className = '',
}: PageHeaderProps) {
  return (
    <section
      className={`relative overflow-hidden bg-gradient-to-br from-background via-background to-muted/20 ${className}`}
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/5 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-primary/3 to-accent/3 rounded-full blur-3xl animate-spin-slow" />
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-primary/20 rounded-full animate-float"
            style={{
              left: `${20 + i * 15}%`,
              top: `${30 + (i % 2) * 40}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${3 + i * 0.5}s`,
            }}
          />
        ))}
      </div>

      <div className="relative container mx-auto px-4 py-16 sm:py-20 lg:py-24">
        {/* Breadcrumbs */}
        <nav className="flex items-center space-x-2 text-sm text-muted-foreground mb-8 animate-fade-in">
          {breadcrumbs.map((crumb, index) => (
            <React.Fragment key={index}>
              {crumb.href ? (
                <a
                  href={crumb.href}
                  className="hover:text-foreground transition-colors duration-200"
                  data-editable-href={`breadcrumb${index}Href`}
                  data-href={crumb.href}
                >
                  <span data-editable={`breadcrumb${index}Label`}>{crumb.label}</span>
                </a>
              ) : (
                <span
                  className="text-foreground font-medium"
                  data-editable={`breadcrumb${index}Label`}
                >
                  {crumb.label}
                </span>
              )}
              {index < breadcrumbs.length - 1 && <ChevronRight className="w-4 h-4" />}
            </React.Fragment>
          ))}
        </nav>

        <div className="max-w-4xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6 animate-fade-in-up delay-100">
            <Sparkles className="w-4 h-4" />
            <span data-editable="badge">{badge}</span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6 animate-fade-in-up delay-200">
            <span
              className="bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent"
              data-editable="title"
            >
              {title}
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed mb-8 max-w-3xl animate-fade-in-up delay-300">
            <span data-editable="subtitle">{subtitle}</span>
          </p>

          {/* Feature Pills */}
          <div className="flex flex-wrap gap-3 mb-8 animate-fade-in-up delay-400">
            {[
              { icon: Zap, text: 'AI-Powered' },
              { icon: Users, text: '10,000+ Users' },
              { icon: Globe, text: 'Global CDN' },
            ].map((feature, index) => (
              <div
                key={index}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border text-sm font-medium hover:bg-accent/50 transition-all duration-200 hover:scale-105"
              >
                <feature.icon className="w-4 h-4 text-primary" />
                <span data-editable={`feature${index}Text`}>{feature.text}</span>
              </div>
            ))}
          </div>

          {/* Stats Section */}
          {showStats && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-border animate-fade-in-up delay-500">
              {[
                { value: '10,000+', label: 'Websites Created' },
                { value: '100+', label: 'Templates' },
                { value: '99.9%', label: 'Uptime' },
                { value: '24/7', label: 'Support' },
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-primary mb-1">
                    <span data-editable={`stat${index}Value`}>{stat.value}</span>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    <span data-editable={`stat${index}Label`}>{stat.label}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
    </section>
  );
}
