'use client';

import React, { useState } from 'react';
import { ChevronRight, Play, Sparkles, Zap, Globe, Palette } from 'lucide-react';

export default function Hero() {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  const config = {
    headline: 'Describe Your Website, AI Builds It Instantly',
    subheadline:
      'Just tell us what you need. Our AI selects the best templates for each section, customizes everything to your vision, and gives you a live URL in minutes. No coding, no setup.',
    primaryCta: 'Start Building Free',
    secondaryCta: 'Watch Demo',
    primaryCtaHref: '/signup',
    demoVideoHref: '#demo',
    socialProof: 'Join 10,000+ users building websites with AI',
    examplePrompt:
      'Create a landing page for my AI coding assistant tool with pricing and testimonials',
    features: [
      {
        icon: Sparkles,
        title: 'AI Template Selection',
        description: 'Describe your needs, AI picks the perfect templates for each section',
      },
      {
        icon: Palette,
        title: '100+ Component Templates',
        description: 'Swap any component with alternatives if you prefer',
      },
      {
        icon: Zap,
        title: 'Instant Customization',
        description: 'AI adapts everything - content, colors, layout - to your brand',
      },
      {
        icon: Globe,
        title: 'Live Instantly',
        description: 'Get a shareable URL immediately, add custom domain anytime',
      },
    ],
  };

  const handleVideoPlay = () => {
    setIsVideoPlaying(true);
  };

  return (
    <section className="relative min-h-screen bg-background overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />

      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="relative container mx-auto px-4 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Column - Content */}
          <div className="space-y-8">
            {/* Social Proof Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-muted rounded-full text-sm text-muted-foreground border border-border">
              <div className="flex -space-x-1">
                <div className="w-5 h-5 bg-primary rounded-full border-2 border-background" />
                <div className="w-5 h-5 bg-accent rounded-full border-2 border-background" />
                <div className="w-5 h-5 bg-secondary rounded-full border-2 border-background" />
              </div>
              <span data-editable="socialProof">{config.socialProof}</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                <span data-editable="headline">{config.headline}</span>
              </h1>

              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl">
                <span data-editable="subheadline">{config.subheadline}</span>
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold text-lg hover:bg-primary/90 transition-all duration-200 hover:scale-105 hover:shadow-lg group"
                data-editable-href="primaryCtaHref"
                data-href={config.primaryCtaHref}
              >
                <span data-editable="primaryCta">{config.primaryCta}</span>
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={handleVideoPlay}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-background text-foreground border border-border rounded-lg font-semibold text-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200 hover:scale-105 group"
                data-editable-href="demoVideoHref"
                data-href={config.demoVideoHref}
              >
                <Play className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span data-editable="secondaryCta">{config.secondaryCta}</span>
              </button>
            </div>

            {/* Example Prompt */}
            <div className="bg-card border border-border rounded-xl p-6 space-y-4">
              <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                <Sparkles className="w-4 h-4" />
                Example Prompt
              </div>
              <div className="bg-muted rounded-lg p-4 font-mono text-sm text-foreground">
                "<span data-editable="examplePrompt">{config.examplePrompt}</span>"
              </div>
              <div className="text-xs text-muted-foreground">
                AI analyzes this and selects the perfect templates for each section
              </div>
            </div>
          </div>

          {/* Right Column - Visual Demo */}
          <div className="relative">
            {/* Demo Visual Container */}
            <div className="relative bg-card border border-border rounded-2xl p-8 shadow-2xl">
              {/* Mock Browser Window */}
              <div className="bg-muted rounded-lg p-4 mb-6">
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex gap-1">
                    <div className="w-3 h-3 bg-destructive rounded-full" />
                    <div className="w-3 h-3 bg-accent rounded-full" />
                    <div className="w-3 h-3 bg-primary rounded-full" />
                  </div>
                  <div className="flex-1 bg-background rounded px-3 py-1 text-xs text-muted-foreground">
                    yoursite.webbuilder.ai
                  </div>
                </div>

                {/* Animated Flow Steps */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-3 bg-background rounded-lg animate-pulse">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                      <span className="text-primary-foreground text-sm font-bold">1</span>
                    </div>
                    <div className="text-sm text-foreground">User describes website...</div>
                  </div>

                  <div className="flex items-center gap-3 p-3 bg-background rounded-lg animate-pulse delay-500">
                    <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                      <span className="text-accent-foreground text-sm font-bold">2</span>
                    </div>
                    <div className="text-sm text-foreground">AI selects templates...</div>
                  </div>

                  <div className="flex items-center gap-3 p-3 bg-background rounded-lg animate-pulse delay-1000">
                    <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
                      <span className="text-secondary-foreground text-sm font-bold">3</span>
                    </div>
                    <div className="text-sm text-foreground">Website goes live!</div>
                  </div>
                </div>
              </div>

              {/* Video Placeholder */}
              {!isVideoPlaying ? (
                <div
                  className="relative bg-muted rounded-lg aspect-video flex items-center justify-center cursor-pointer group hover:bg-muted/80 transition-colors"
                  onClick={handleVideoPlay}
                >
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Play className="w-8 h-8 text-primary-foreground ml-1" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent rounded-lg" />
                </div>
              ) : (
                <div className="bg-muted rounded-lg aspect-video flex items-center justify-center">
                  <div className="text-muted-foreground">Demo video would play here</div>
                </div>
              )}
            </div>

            {/* Floating Feature Cards */}
            <div className="absolute -right-4 top-1/4 hidden lg:block">
              <div className="bg-card border border-border rounded-lg p-4 shadow-lg animate-bounce delay-300">
                <Zap className="w-6 h-6 text-primary mb-2" />
                <div className="text-sm font-medium text-foreground">Instant Deploy</div>
              </div>
            </div>

            <div className="absolute -left-4 bottom-1/4 hidden lg:block">
              <div className="bg-card border border-border rounded-lg p-4 shadow-lg animate-bounce delay-700">
                <Globe className="w-6 h-6 text-accent mb-2" />
                <div className="text-sm font-medium text-foreground">Live URL</div>
              </div>
            </div>
          </div>
        </div>

        {/* Key Features Grid */}
        <div className="mt-20 lg:mt-32">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              How AI Builds Your Website
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our intelligent system handles everything from template selection to customization
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {config.features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <IconComponent className="w-6 h-6 text-primary" />
                  </div>
                  <h3
                    className="text-lg font-semibold text-foreground mb-2"
                    data-editable={`feature${index}Title`}
                  >
                    {feature.title}
                  </h3>
                  <p
                    className="text-muted-foreground text-sm leading-relaxed"
                    data-editable={`feature${index}Description`}
                  >
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Final CTA Section */}
        <div className="mt-20 lg:mt-32 text-center">
          <div className="bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-2xl p-12 border border-border">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Your Website is One Prompt Away
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands of users who've built professional websites in minutes, not days
            </p>
            <button
              className="inline-flex items-center justify-center gap-2 px-10 py-5 bg-primary text-primary-foreground rounded-xl font-semibold text-xl hover:bg-primary/90 transition-all duration-200 hover:scale-105 hover:shadow-xl group"
              data-editable-href="primaryCtaHref"
              data-href={config.primaryCtaHref}
            >
              Start Building - Get Live URL in Minutes
              <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
