'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Play, Sparkles, Zap, Globe, Palette } from 'lucide-react';

interface HeroConfig {
  badge: string;
  title: string;
  subtitle: string;
  primaryCta: string;
  secondaryCta: string;
  examplePrompt: string;
  features: Array<{
    icon: string;
    title: string;
    description: string;
  }>;
  socialProof: string;
}

const defaultConfig: HeroConfig = {
  badge: 'AI-Powered Website Builder',
  title: 'Describe Your Website, AI Builds It Instantly',
  subtitle:
    'Just tell us what you need. Our AI selects the best templates for each section, customizes everything to your vision, and gives you a live URL in minutes. No coding, no setup.',
  primaryCta: 'Start Building Free',
  secondaryCta: 'Watch Demo',
  examplePrompt:
    'Create a landing page for my AI coding assistant tool with pricing and testimonials',
  features: [
    {
      icon: 'sparkles',
      title: 'AI Template Selection',
      description: 'Describe your needs, AI picks the perfect templates for each section',
    },
    {
      icon: 'palette',
      title: '100+ Component Templates',
      description: 'Swap any component with alternatives if you prefer',
    },
    {
      icon: 'zap',
      title: 'Instant Customization',
      description: 'AI adapts everything - content, colors, layout - to your brand',
    },
    {
      icon: 'globe',
      title: 'Live Instantly',
      description: 'Get a shareable URL immediately, add custom domain anytime',
    },
  ],
  socialProof: 'Join 10,000+ users building websites with AI',
};

const iconMap = {
  sparkles: Sparkles,
  palette: Palette,
  zap: Zap,
  globe: Globe,
};

export default function Hero() {
  const [config] = useState<HeroConfig>(defaultConfig);
  const [isVisible, setIsVisible] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentStep(prev => (prev + 1) % 4);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const steps = [
    { label: 'User Prompt', color: 'from-primary to-accent' },
    { label: 'AI Selecting Templates', color: 'from-accent to-secondary' },
    { label: 'Customized Website', color: 'from-secondary to-primary' },
    { label: 'Live URL', color: 'from-primary to-accent' },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-muted">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000" />

      {/* Floating Elements */}
      <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-primary rounded-full animate-bounce delay-300" />
      <div className="absolute top-1/3 right-1/3 w-3 h-3 bg-accent rounded-full animate-bounce delay-700" />
      <div className="absolute bottom-1/4 left-1/3 w-5 h-5 bg-secondary rounded-full animate-bounce delay-500" />

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Badge */}
          <div
            className={`text-center mb-8 transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
              <Sparkles className="w-4 h-4" />
              <span data-editable="badge">{config.badge}</span>
            </div>
          </div>

          {/* Main Content */}
          <div className="text-center mb-16">
            <h1
              className={`text-4xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent leading-tight transform transition-all duration-1000 delay-200 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
            >
              <span data-editable="title">{config.title}</span>
            </h1>

            <p
              className={`text-lg md:text-xl text-muted-foreground max-w-4xl mx-auto mb-12 leading-relaxed transform transition-all duration-1000 delay-400 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
            >
              <span data-editable="subtitle">{config.subtitle}</span>
            </p>

            {/* CTA Buttons */}
            <div
              className={`flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 transform transition-all duration-1000 delay-600 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
            >
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group"
              >
                <span data-editable="primaryCta">{config.primaryCta}</span>
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="border-2 border-primary/20 hover:border-primary/40 px-8 py-4 text-lg font-semibold rounded-xl transition-all duration-300 group"
              >
                <Play className="mr-2 w-5 h-5 group-hover:scale-110 transition-transform" />
                <span data-editable="secondaryCta">{config.secondaryCta}</span>
              </Button>
            </div>
          </div>

          {/* Visual Flow Animation */}
          <div
            className={`mb-16 transform transition-all duration-1000 delay-800 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
          >
            <div className="bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-8 shadow-xl">
              <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                {steps.map((step, index) => (
                  <div key={index} className="flex flex-col items-center text-center flex-1">
                    <div
                      className={`w-16 h-16 rounded-full bg-gradient-to-r ${step.color} flex items-center justify-center mb-4 transition-all duration-500 ${currentStep === index ? 'scale-110 shadow-lg' : 'scale-100'}`}
                    >
                      <div className="w-8 h-8 bg-background rounded-full flex items-center justify-center">
                        <span className="text-sm font-bold text-foreground">{index + 1}</span>
                      </div>
                    </div>
                    <p
                      className={`text-sm font-medium transition-all duration-500 ${currentStep === index ? 'text-primary' : 'text-muted-foreground'}`}
                    >
                      {step.label}
                    </p>
                    {index < steps.length - 1 && (
                      <ArrowRight className="hidden md:block w-6 h-6 text-muted-foreground mt-4 absolute translate-x-20" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Example Prompt */}
          <div
            className={`mb-16 transform transition-all duration-1000 delay-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
          >
            <div className="max-w-4xl mx-auto">
              <h3 className="text-xl font-semibold text-center mb-6">
                <span data-editable="exampleTitle">Try an example prompt:</span>
              </h3>
              <div className="bg-muted/50 border border-border rounded-xl p-6 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent to-primary animate-pulse" />
                <p className="text-foreground font-mono text-sm md:text-base leading-relaxed">
                  "<span data-editable="examplePrompt">{config.examplePrompt}</span>"
                </p>
                <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                  <span>AI is analyzing your prompt...</span>
                </div>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div
            className={`mb-16 transform transition-all duration-1000 delay-1200 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {config.features.map((feature, index) => {
                const IconComponent = iconMap[feature.icon as keyof typeof iconMap];
                return (
                  <div
                    key={index}
                    className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
                  >
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                      <IconComponent className="w-6 h-6 text-primary" />
                    </div>
                    <h4 className="font-semibold mb-2">
                      <span data-editable={`feature${index}Title`}>{feature.title}</span>
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      <span data-editable={`feature${index}Description`}>
                        {feature.description}
                      </span>
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Social Proof */}
          <div
            className={`text-center transform transition-all duration-1000 delay-1400 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
          >
            <p className="text-muted-foreground mb-8">
              <span data-editable="socialProof">{config.socialProof}</span>
            </p>

            {/* Final CTA */}
            <div className="bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-2xl p-8 border border-primary/20">
              <h2 className="text-2xl md:text-3xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                <span data-editable="finalCtaTitle">Your Website is One Prompt Away</span>
              </h2>
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-12 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group"
              >
                <span data-editable="finalCtaText">Start Building - Get Live URL in Minutes</span>
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Background Grid Pattern */}
      <style jsx>{`
        .bg-grid-pattern {
          background-image: radial-gradient(
            circle at 1px 1px,
            rgba(255, 255, 255, 0.15) 1px,
            transparent 0
          );
          background-size: 20px 20px;
        }
      `}</style>
    </section>
  );
}
