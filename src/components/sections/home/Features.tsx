"use client"
import React from 'react';
import { Sparkles, Zap, Palette, Globe } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: Sparkles,
      title: 'AI Template Selection',
      description: 'Describe your needs, AI picks the perfect templates for each section',
      details:
        'Our intelligent AI analyzes your prompt to understand your industry, style preferences, and functional requirements, then selects the optimal template for every component of your website.',
    },
    {
      icon: Zap,
      title: '100+ Component Templates',
      description: 'Swap any component with alternatives if you prefer',
      details:
        'Choose from our extensive library of professionally designed templates for heroes, features, pricing tables, testimonials, and more. Mix and match to create your perfect design.',
    },
    {
      icon: Palette,
      title: 'Instant Customization',
      description: 'AI adapts everything - content, colors, layout - to your brand',
      details:
        'Watch as AI automatically customizes colors, typography, spacing, and content to match your brand identity and vision, creating a cohesive and professional appearance.',
    },
    {
      icon: Globe,
      title: 'Live Instantly',
      description: 'Get a shareable URL immediately, add custom domain anytime',
      details:
        "Your website goes live the moment you hit publish. Share your professional URL instantly, then connect your custom domain whenever you're ready - no technical setup required.",
    },
  ];

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            <span data-editable="badgeText">Key Features</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            <span data-editable="title">Everything You Need to Build</span>
            <br />
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              <span data-editable="titleHighlight">Professional Websites</span>
            </span>
          </h2>

          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            <span data-editable="subtitle">
              Our AI-powered platform combines intelligent template selection with instant
              customization to deliver professional websites in minutes, not days.
            </span>
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group relative bg-card border border-border rounded-2xl p-8 hover:shadow-xl hover:shadow-primary/10 transition-all duration-500 hover:-translate-y-1"
              >
                {/* Card Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Icon */}
                <div className="relative mb-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>

                  {/* Floating decoration */}
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-accent/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse" />
                </div>

                {/* Content */}
                <div className="relative">
                  <h3 className="text-2xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors duration-300">
                    <span data-editable={`feature${index + 1}Title`}>{feature.title}</span>
                  </h3>

                  <p className="text-lg text-muted-foreground mb-4 font-medium">
                    <span data-editable={`feature${index + 1}Description`}>
                      {feature.description}
                    </span>
                  </p>

                  <p className="text-muted-foreground leading-relaxed">
                    <span data-editable={`feature${index + 1}Details`}>{feature.details}</span>
                  </p>
                </div>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-2xl border-2 border-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Section */}
        <div className="mt-20 text-center">
          <div className="bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-3xl p-12 border border-border">
            <div className="max-w-3xl mx-auto">
              <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                <span data-editable="ctaTitle">
                  Ready to Experience AI-Powered Website Building?
                </span>
              </h3>

              <p className="text-xl text-muted-foreground mb-8">
                <span data-editable="ctaSubtitle">
                  Join thousands of users who've discovered the fastest way to create professional
                  websites. Start with a simple prompt and watch AI bring your vision to life.
                </span>
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5">
                  <span data-editable="primaryCtaText">Start Building Free</span>
                </button>

                <button className="bg-card hover:bg-accent text-foreground border border-border px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5">
                  <span data-editable="secondaryCtaText">View Templates</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 right-10 w-4 h-4 bg-primary/30 rounded-full animate-bounce delay-300" />
        <div className="absolute bottom-32 left-10 w-3 h-3 bg-accent/40 rounded-full animate-bounce delay-700" />
        <div className="absolute top-1/2 right-20 w-2 h-2 bg-primary/50 rounded-full animate-pulse" />
      </div>
    </section>
  );
}
