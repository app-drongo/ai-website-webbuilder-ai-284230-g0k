"use client"

import React from 'react';
import { ArrowRight, MessageSquare, Palette, Zap, Globe } from 'lucide-react';

export default function Process() {
  const steps = [
    {
      number: '01',
      title: 'Describe Your Website',
      description:
        'Enter a simple prompt describing what you need. Be as detailed or brief as you want - our AI understands both.',
      icon: MessageSquare,
      example:
        '"Create a SaaS landing page for project management software with pricing and testimonials"',
      features: [
        'Natural language processing',
        'Industry and style detection',
        'Automatic section planning',
      ],
    },
    {
      number: '02',
      title: 'AI Selects Perfect Templates',
      description:
        'AI breaks your website into components and selects the best-matching template for each section from our library.',
      icon: Palette,
      example: 'Hero → Modern SaaS template, Features → Grid layout, Pricing → 3-tier table',
      features: [
        'Smart template matching',
        'Component-level selection',
        'One-click template swapping',
      ],
    },
    {
      number: '03',
      title: 'AI Customizes Everything',
      description:
        'AI reads your prompt and customizes all content, colors, and layouts. Refine through chat for perfect results.',
      icon: Zap,
      example: '"Make it more modern" or "Use blue as primary color" - AI implements instantly',
      features: ['Content generation', 'Brand color adaptation', 'Real-time preview'],
    },
    {
      number: '04',
      title: 'Your Website Goes Live',
      description:
        'Click publish to get an instant live URL. Share immediately or connect your custom domain with one click.',
      icon: Globe,
      example: 'yourname.webbuilder.ai → your-domain.com',
      features: ['Instant deployment', 'Global CDN', 'Custom domain support'],
    },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            <span data-editable="title">From Prompt to Live Website</span>
            <br />
            <span className="text-primary" data-editable="titleAccent">
              in Minutes
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-editable="subtitle">
            Our AI handles everything - template selection, customization, and deployment. No
            technical skills required, just describe what you need.
          </p>
        </div>

        {/* Process Steps */}
        <div className="max-w-6xl mx-auto">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isEven = index % 2 === 1;

            return (
              <div key={step.number} className="relative mb-24 last:mb-0">
                {/* Connection Line */}
                {index < steps.length - 1 && (
                  <div className="absolute left-1/2 top-full w-px h-24 bg-border transform -translate-x-1/2 hidden lg:block" />
                )}

                <div
                  className={`flex flex-col lg:flex-row items-center gap-12 ${isEven ? 'lg:flex-row-reverse' : ''}`}
                >
                  {/* Content Side */}
                  <div className="flex-1 text-center lg:text-left">
                    <div className="inline-flex items-center gap-3 mb-4">
                      <span className="text-sm font-mono text-primary bg-primary/10 px-3 py-1 rounded-full">
                        STEP {step.number}
                      </span>
                    </div>

                    <h3
                      className="text-3xl font-bold text-foreground mb-4"
                      data-editable={`step${index + 1}Title`}
                    >
                      {step.title}
                    </h3>

                    <p
                      className="text-lg text-muted-foreground mb-6"
                      data-editable={`step${index + 1}Description`}
                    >
                      {step.description}
                    </p>

                    {/* Example */}
                    <div className="bg-muted/50 rounded-lg p-4 mb-6 border border-border">
                      <p className="text-sm font-medium text-foreground mb-2">Example:</p>
                      <p
                        className="text-sm text-muted-foreground font-mono"
                        data-editable={`step${index + 1}Example`}
                      >
                        {step.example}
                      </p>
                    </div>

                    {/* Features */}
                    <ul className="space-y-2">
                      {step.features.map((feature, featureIndex) => (
                        <li
                          key={featureIndex}
                          className="flex items-center gap-2 text-sm text-muted-foreground"
                        >
                          <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                          <span data-editable={`step${index + 1}Feature${featureIndex + 1}`}>
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Visual Side */}
                  <div className="flex-1 flex justify-center">
                    <div className="relative">
                      {/* Main Icon Circle */}
                      <div className="w-32 h-32 bg-primary/10 rounded-full flex items-center justify-center border-2 border-primary/20">
                        <Icon className="w-12 h-12 text-primary" />
                      </div>

                      {/* Floating Elements */}
                      <div className="absolute -top-4 -right-4 w-8 h-8 bg-primary rounded-full animate-pulse" />
                      <div className="absolute -bottom-2 -left-2 w-6 h-6 bg-accent rounded-full animate-pulse delay-300" />

                      {/* Step Number */}
                      <div className="absolute -top-6 -left-6 w-12 h-12 bg-foreground text-background rounded-full flex items-center justify-center font-bold text-lg">
                        {step.number}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Process Flow Visualization */}
        <div className="mt-24 bg-card rounded-2xl p-8 border border-border">
          <h3
            className="text-2xl font-bold text-center text-foreground mb-8"
            data-editable="flowTitle"
          >
            Complete Process Flow
          </h3>

          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {[
              { label: 'Your Prompt', icon: '💭' },
              { label: 'AI Analysis', icon: '🧠' },
              { label: 'Template Selection', icon: '🎨' },
              { label: 'Customization', icon: '⚡' },
              { label: 'Live Website', icon: '🌐' },
            ].map((item, index) => (
              <React.Fragment key={item.label}>
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-2xl mb-3 border-2 border-primary/20">
                    {item.icon}
                  </div>
                  <span
                    className="text-sm font-medium text-foreground"
                    data-editable={`flowStep${index + 1}`}
                  >
                    {item.label}
                  </span>
                </div>

                {index < 4 && (
                  <ArrowRight className="w-6 h-6 text-muted-foreground hidden md:block" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-8 border border-border">
            <h3 className="text-2xl font-bold text-foreground mb-4" data-editable="ctaTitle">
              Ready to See It in Action?
            </h3>
            <p className="text-muted-foreground mb-6" data-editable="ctaDescription">
              Start with a simple prompt and watch AI build your website in real-time
            </p>
            <button className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors inline-flex items-center gap-2">
              <span data-editable="ctaButton">Start Building Free</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
