"use client"

import React from 'react';
import { ChevronRight, Home } from 'lucide-react';

interface PageHeaderProps {
  title: string;
  description?: string;
  breadcrumbs?: Array<{
    label: string;
    href?: string;
  }>;
  showBreadcrumbs?: boolean;
  className?: string;
}

export default function Pageheader({
  title = 'Templates',
  description = 'AI Picks the Best Templates for You',
  breadcrumbs = [{ label: 'Home', href: '/' }, { label: 'Templates' }],
  showBreadcrumbs = true,
  className = '',
}: PageHeaderProps) {
  return (
    <section
      className={`relative py-16 lg:py-20 bg-background border-b border-border ${className}`}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.1),transparent_50%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        {showBreadcrumbs && breadcrumbs && breadcrumbs.length > 0 && (
          <nav
            className="flex items-center space-x-2 text-sm text-muted-foreground mb-6"
            aria-label="Breadcrumb"
          >
            <ol className="flex items-center space-x-2">
              {breadcrumbs.map((crumb, index) => (
                <li key={index} className="flex items-center">
                  {index === 0 && <Home className="w-4 h-4 mr-2" aria-hidden="true" />}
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
                  {index < breadcrumbs.length - 1 && (
                    <ChevronRight
                      className="w-4 h-4 mx-2 text-muted-foreground"
                      aria-hidden="true"
                    />
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        {/* Header Content */}
        <div className="max-w-4xl">
          {/* Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
            <span data-editable="title">{title}</span>
          </h1>

          {/* Description */}
          {description && (
            <p className="text-xl sm:text-2xl text-muted-foreground leading-relaxed max-w-3xl">
              <span data-editable="description">{description}</span>
            </p>
          )}
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-8 right-8 w-32 h-32 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-3xl opacity-60" />
        <div className="absolute bottom-8 left-8 w-24 h-24 bg-gradient-to-tr from-secondary/20 to-primary/20 rounded-full blur-2xl opacity-40" />
      </div>

      {/* Bottom Gradient Line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
    </section>
  );
}
