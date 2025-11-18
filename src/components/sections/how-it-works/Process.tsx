"use client"

import React, { useState, useEffect } from 'react';
import { ChevronRight, Sparkles, Zap, Globe, Palette, Code, Eye, Rocket } from 'lucide-react';

interface ProcessStep {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  details: string[];
  color: string;
}

interface ProcessConfig {
  badge: string;
  title: string;
  subtitle: string;
  steps: ProcessStep[];
  features: {
    title: string;
    description: string;
    icon: React.ReactNode;
  }[];
  ctaTitle: string;
  ctaDescription: string;
  ctaButtonText: string;
  ctaHref: string;
}

const defaultConfig: ProcessConfig = {
  badge: 'How It Works',
  title: 'From Prompt to Live Website in Minutes',
  subtitle:
    'Our AI handles everything - template selection, customization, and deployment. Watch your ideas transform into professional websites instantly.',
  steps: [
    {
      id: 1,
      title: 'Describe Your Website',
      description: 'Enter a simple prompt about what you need',
      icon: <Sparkles className="w-6 h-6" />,
      details: [
        'Be as detailed or brief as you want',
        'AI analyzes your needs: industry, style, target audience',
        'Understands required sections and functionality',
        "Example: 'Create a SaaS landing page for project management software'",
      ],
      color: 'from-purple-500 to-pink-500',
    },
    {
      id: 2,
      title: 'AI Selects Perfect Templates',
      description: 'AI breaks down your website and picks optimal templates',
      icon: <Zap className="w-6 h-6" />,
      details: [
        'AI identifies needed components (hero, features, pricing, etc.)',
        'Selects best-matching template for each section',
        "You see a preview with AI's selections",
        "Don't like a choice? Browse alternatives and swap instantly",
      ],
      color: 'from-blue-500 to-cyan-500',
    },
    {
      id: 3,
      title: 'AI Customizes Everything',
      description: 'Content, colors, and layouts adapted to your vision',
      icon: <Palette className="w-6 h-6" />,
      details: [
        'AI reads your prompt and customizes all content',
        'Updates colors to match your brand',
        'Adjusts layouts for your specific needs',
        "Refine through chat: 'Make it more modern' or 'Use blue as primary color'",
      ],
      color: 'from-green-500 to-emerald-500',
    },
    {
      id: 4,
      title: 'Your Website Goes Live',
      description: 'Get instant live URL and share immediately',
      icon: <Globe className="w-6 h-6" />,
      details: [
        "Click 'Publish' - get instant live URL",
        'Share immediately with clients or customers',
        'Connect your own domain in one click',
        'Keep editing - all changes update live instantly',
      ],
      color: 'from-orange-500 to-red-500',
    },
  ],
  features: [
    {
      title: 'Visual Editor',
      description: 'Click any text or image to edit directly. Drag components to reorder sections.',
      icon: <Eye className="w-5 h-5" />,
    },
    {
      title: 'AI Chat Interface',
      description: "Tell AI what you want: 'Add testimonials' or 'Make it more professional'.",
      icon: <Sparkles className="w-5 h-5" />,
    },
    {
      title: 'Template Swapping',
      description: 'Browse alternatives for any component. Mix and match different styles.',
      icon: <Code className="w-5 h-5" />,
    },
    {
      title: 'Custom Domains',
      description: 'Connect your domain with automatic SSL and DNS configuration help.',
      icon: <Rocket className="w-5 h-5" />,
    },
  ],
  ctaTitle: 'See It in Action',
  ctaDescription: 'Start with a simple prompt and watch AI build your website',
  ctaButtonText: 'Start Building Free',
  ctaHref: '/start',
};

export default function Process() {
  const [config] = useState<ProcessConfig>(defaultConfig);
  const [activeStep, setActiveStep] = useState<number>(1);
  const [isVisible, setIsVisible] = useState<boolean>(false);

  useEffect(() => {
    setIsVisible(true);

    // Auto-cycle through steps
    const interval = setInterval(() => {
      setActiveStep(prev => (prev === 4 ? 1 : prev + 1));
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const handleStepClick = (stepId: number) => {
    setActiveStep(stepId);
  };

  return (
    <section className="relative py-24 bg-background overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary" data-editable="badge">
              {config.badge}
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span
              className="bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent"
              data-editable="title"
            >
              {config.title}
            </span>
          </h2>

          <p
            className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
            data-editable="subtitle"
          >
            {config.subtitle}
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid lg:grid-cols-2 gap-12 items-start mb-20">
          {/* Steps Navigation */}
          <div className="space-y-4">
            {config.steps.map((step, index) => (
              <div
                key={step.id}
                className={`group cursor-pointer transition-all duration-500 ${
                  isVisible
                    ? `opacity-100 translate-x-0 delay-${index * 200}`
                    : 'opacity-0 -translate-x-8'
                }`}
                onClick={() => handleStepClick(step.id)}
              >
                <div
                  className={`relative p-6 rounded-2xl border transition-all duration-300 ${
                    activeStep === step.id
                      ? 'bg-card border-primary/30 shadow-lg shadow-primary/10'
                      : 'bg-card/50 border-border hover:border-primary/20 hover:bg-card'
                  }`}
                >
                  {/* Step Number */}
                  <div
                    className={`absolute -left-3 top-6 w-8 h-8 rounded-full border-2 flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                      activeStep === step.id
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'bg-background text-muted-foreground border-border'
                    }`}
                  >
                    {step.id}
                  </div>

                  {/* Content */}
                  <div className="ml-6">
                    <div className="flex items-center gap-3 mb-2">
                      <div
                        className={`p-2 rounded-lg transition-all duration-300 ${
                          activeStep === step.id
                            ? 'bg-primary/10 text-primary'
                            : 'bg-muted text-muted-foreground'
                        }`}
                      >
                        {step.icon}
                      </div>
                      <h3
                        className="text-xl font-semibold text-foreground"
                        data-editable={`step${step.id}Title`}
                      >
                        {step.title}
                      </h3>
                    </div>

                    <p
                      className="text-muted-foreground mb-4"
                      data-editable={`step${step.id}Description`}
                    >
                      {step.description}
                    </p>

                    {/* Step Details */}
                    <div
                      className={`space-y-2 transition-all duration-300 ${
                        activeStep === step.id
                          ? 'opacity-100 max-h-96'
                          : 'opacity-0 max-h-0 overflow-hidden'
                      }`}
                    >
                      {step.details.map((detail, detailIndex) => (
                        <div key={detailIndex} className="flex items-start gap-2">
                          <ChevronRight className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-muted-foreground">{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Active Indicator */}
                  {activeStep === step.id && (
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/5 to-transparent opacity-50" />
                  )}
                </div>

                {/* Connector Line */}
                {index < config.steps.length - 1 && <div className="ml-4 h-8 w-0.5 bg-border" />}
              </div>
            ))}
          </div>

          {/* Visual Preview */}
          <div
            className={`sticky top-8 transition-all duration-1000 delay-500 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="relative p-8 rounded-3xl bg-gradient-to-br from-card to-card/50 border border-border/50 backdrop-blur-sm">
              {/* Active Step Visualization */}
              <div className="text-center">
                <div
                  className={`inline-flex p-6 rounded-2xl bg-gradient-to-r ${config.steps[activeStep - 1]?.color} mb-6`}
                >
                  <div className="text-white">{config.steps[activeStep - 1]?.icon}</div>
                </div>

                <h4 className="text-2xl font-bold mb-4 text-foreground">
                  Step {activeStep}: {config.steps[activeStep - 1]?.title}
                </h4>

                <p className="text-muted-foreground mb-6">
                  {config.steps[activeStep - 1]?.description}
                </p>

                {/* Progress Indicators */}
                <div className="flex justify-center gap-2">
                  {config.steps.map(step => (
                    <button
                      key={step.id}
                      onClick={() => handleStepClick(step.id)}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        activeStep === step.id
                          ? 'bg-primary scale-125'
                          : 'bg-border hover:bg-primary/50'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute top-4 right-4 w-20 h-20 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-xl" />
              <div className="absolute bottom-4 left-4 w-16 h-16 bg-gradient-to-br from-accent/20 to-primary/20 rounded-full blur-xl" />
            </div>
          </div>
        </div>

        {/* Additional Features */}
        <div
          className={`mb-16 transition-all duration-1000 delay-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h3 className="text-3xl font-bold text-center mb-12">
            <span className="bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
              Powerful Features Built In
            </span>
          </h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {config.features.map((feature, index) => (
              <div
                key={index}
                className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
              >
                <div className="p-3 rounded-xl bg-primary/10 text-primary w-fit mb-4 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h4
                  className="text-lg font-semibold mb-2 text-foreground"
                  data-editable={`feature${index}Title`}
                >
                  {feature.title}
                </h4>
                <p
                  className="text-muted-foreground text-sm"
                  data-editable={`feature${index}Description`}
                >
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div
          className={`text-center transition-all duration-1000 delay-900 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="relative p-8 rounded-3xl bg-gradient-to-r from-primary/10 via-accent/5 to-primary/10 border border-primary/20">
            <h3 className="text-3xl font-bold mb-4">
              <span
                className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"
                data-editable="ctaTitle"
              >
                {config.ctaTitle}
              </span>
            </h3>

            <p
              className="text-muted-foreground mb-8 max-w-2xl mx-auto"
              data-editable="ctaDescription"
            >
              {config.ctaDescription}
            </p>

            <button
              onClick={() => (window.location.href = config.ctaHref)}
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/25"
            >
              <span data-editable="ctaButtonText">{config.ctaButtonText}</span>
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Decorative Elements */}
            <div className="absolute top-0 left-1/4 w-32 h-32 bg-primary/10 rounded-full blur-2xl animate-pulse" />
            <div className="absolute bottom-0 right-1/4 w-24 h-24 bg-accent/10 rounded-full blur-2xl animate-pulse delay-1000" />
          </div>
        </div>
      </div>
    </section>
  );
}
