"use client"

import React from 'react';

interface PageHeaderProps {
  title?: string;
  description?: string;
  showBreadcrumbs?: boolean;
  breadcrumbs?: Array<{
    label: string;
    href?: string;
  }>;
  className?: string;
}

export default function Pageheader({
  title = 'Simple, Transparent Pricing',
  description = 'Start free with instant live URLs. All plans include AI template selection and customization.',
  showBreadcrumbs = true,
  breadcrumbs = [{ label: 'Home', href: '/' }, { label: 'Pricing' }],
  className = '',
}: PageHeaderProps) {
  return (
    <section
      className={`relative py-16 lg:py-24 bg-background border-b border-border overflow-hidden ${className}`}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl"></div>
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgb(var(--foreground)) 1px, transparent 0)`,
            backgroundSize: '24px 24px',
          }}
        ></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Breadcrumbs */}
        {showBreadcrumbs && breadcrumbs && breadcrumbs.length > 0 && (
          <nav className="mb-8" aria-label="Breadcrumb">
            <ol className="flex items-center space-x-2 text-sm text-muted-foreground">
              {breadcrumbs.map((crumb, index) => (
                <li key={index} className="flex items-center">
                  {index > 0 && (
                    <svg
                      className="w-4 h-4 mx-2 text-muted-foreground/60"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  )}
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
                </li>
              ))}
            </ol>
          </nav>
        )}

        {/* Header Content */}
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <div className="w-2 h-2 bg-primary rounded-full mr-2 animate-pulse"></div>
            <span className="text-sm font-medium text-primary" data-editable="badge">
              Pricing Plans
            </span>
          </div>

          {/* Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            <span
              className="bg-gradient-to-r from-foreground via-foreground to-muted-foreground bg-clip-text text-transparent"
              data-editable="title"
            >
              {title}
            </span>
          </h1>

          {/* Description */}
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            <span data-editable="description">{description}</span>
          </p>

          {/* Decorative Elements */}
          <div className="flex justify-center items-center mt-8 space-x-8 opacity-60">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              <span className="text-sm text-muted-foreground" data-editable="feature1">
                No Setup Required
              </span>
            </div>
            <div className="hidden sm:flex items-center space-x-2">
              <div className="w-2 h-2 bg-accent rounded-full"></div>
              <span className="text-sm text-muted-foreground" data-editable="feature2">
                Cancel Anytime
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-secondary rounded-full"></div>
              <span className="text-sm text-muted-foreground" data-editable="feature3">
                14-Day Free Trial
              </span>
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <div
          className="absolute top-1/4 left-8 w-4 h-4 bg-primary/20 rounded-full animate-bounce"
          style={{ animationDelay: '0s' }}
        ></div>
        <div
          className="absolute top-1/3 right-12 w-3 h-3 bg-accent/30 rounded-full animate-bounce"
          style={{ animationDelay: '1s' }}
        ></div>
        <div
          className="absolute bottom-1/4 left-16 w-2 h-2 bg-secondary/40 rounded-full animate-bounce"
          style={{ animationDelay: '2s' }}
        ></div>
        <div
          className="absolute bottom-1/3 right-8 w-5 h-5 bg-muted/20 rounded-full animate-bounce"
          style={{ animationDelay: '0.5s' }}
        ></div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>
    </section>
  );
}
