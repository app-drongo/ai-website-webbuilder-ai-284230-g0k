"use client"

import React from 'react';
import {
  ArrowRight,
  MessageSquare,
  Palette,
  Zap,
  Globe,
  CheckCircle,
  Sparkles,
} from 'lucide-react';

interface ProcessStep {
  number: string;
  title: string;
  description: string;
  details: string[];
  icon: React.ReactNode;
  color: string;
}

export default function Process() {
  const processSteps: ProcessStep[] = [
    {
      number: '01',
      title: 'Describe Your Website',
      description: 'Enter a simple prompt describing what you need',
      details: [
        'Be as detailed or brief as you want',
        'AI analyzes your needs: industry, style, target audience',
        'Example: "Create a SaaS landing page for project management software"',
        'AI understands context and requirements automatically',
      ],
      icon: <MessageSquare className="w-8 h-8" />,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      number: '02',
      title: 'AI Selects Perfect Templates',
      description: 'AI breaks down your website and picks the best templates for each component',
      details: [
        'AI selects templates for hero, features, pricing, testimonials',
        'Each component gets the best-matching template from our library',
        "Preview your website with AI's intelligent selections",
        "Don't like a choice? Browse alternatives and swap instantly",
      ],
      icon: <Palette className="w-8 h-8" />,
      color: 'from-purple-500 to-pink-500',
    },
    {
      number: '03',
      title: 'AI Customizes Everything',
      description: 'AI reads your prompt and customizes all content, colors, and layouts',
      details: [
        'Content automatically generated and customized',
        'Colors adjusted to match your brand identity',
        'Layouts optimized for your specific needs',
        'Refine through chat: "Make it more modern" or "Use blue as primary"',
      ],
      icon: <Zap className="w-8 h-8" />,
      color: 'from-orange-500 to-red-500',
    },
    {
      number: '04',
      title: 'Your Website Goes Live',
      description: 'Get instant live URL and connect your custom domain anytime',
      details: [
        'Click "Publish" - get instant live URL (yourname.webbuilder.ai)',
        'Share immediately with clients or customers',
        'Connect your own domain in one click',
        'Keep editing - all changes update live instantly',
      ],
      icon: <Globe className="w-8 h-8" />,
      color: 'from-green-500 to-emerald-500',
    },
  ];

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="container mx-auto px-4 relative">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            <span data-editable="badge">How It Works</span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span
              data-editable="title"
              className="bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent"
            >
              From Prompt to Live Website
            </span>
            <br />
            <span data-editable="titleSecond" className="text-muted-foreground">
              in Minutes
            </span>
          </h2>

          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            <span data-editable="description">
              Our AI handles everything - template selection, customization, and deployment. Just
              describe what you need and watch your website come to life.
            </span>
          </p>
        </div>

        {/* Process Steps */}
        <div className="space-y-24">
          {processSteps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connection Line */}
              {index < processSteps.length - 1 && (
                <div className="absolute left-1/2 top-full transform -translate-x-1/2 w-px h-24 bg-gradient-to-b from-border to-transparent hidden lg:block" />
              )}

              <div
                className={`flex flex-col lg:flex-row items-center gap-12 ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Content */}
                <div className="flex-1 space-y-6">
                  <div className="flex items-center gap-4">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${step.color} p-0.5`}>
                      <div className="w-full h-full bg-background rounded-2xl flex items-center justify-center text-white">
                        <div
                          className={`w-full h-full bg-gradient-to-r ${step.color} rounded-2xl flex items-center justify-center`}
                        >
                          {step.icon}
                        </div>
                      </div>
                    </div>
                    <div className="text-6xl font-bold text-muted-foreground/20">{step.number}</div>
                  </div>

                  <div>
                    <h3 className="text-3xl font-bold mb-4">
                      <span data-editable={`step${index + 1}Title`}>{step.title}</span>
                    </h3>
                    <p className="text-xl text-muted-foreground mb-6">
                      <span data-editable={`step${index + 1}Description`}>{step.description}</span>
                    </p>
                  </div>

                  <ul className="space-y-3">
                    {step.details.map((detail, detailIndex) => (
                      <li key={detailIndex} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground">
                          <span data-editable={`step${index + 1}Detail${detailIndex + 1}`}>
                            {detail}
                          </span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Visual */}
                <div className="flex-1">
                  <div className="relative">
                    <div
                      className={`w-full h-80 rounded-3xl bg-gradient-to-br ${step.color} p-0.5`}
                    >
                      <div className="w-full h-full bg-card rounded-3xl p-8 flex items-center justify-center">
                        <div className="text-center space-y-4">
                          <div
                            className={`w-20 h-20 mx-auto rounded-2xl bg-gradient-to-r ${step.color} flex items-center justify-center text-white`}
                          >
                            {step.icon}
                          </div>
                          <div className="space-y-2">
                            <div className="h-4 bg-muted rounded w-3/4 mx-auto" />
                            <div className="h-3 bg-muted/60 rounded w-1/2 mx-auto" />
                            <div className="h-3 bg-muted/40 rounded w-2/3 mx-auto" />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Floating Elements */}
                    <div
                      className={`absolute -top-4 -right-4 w-8 h-8 rounded-full bg-gradient-to-r ${step.color} animate-bounce delay-300`}
                    />
                    <div
                      className={`absolute -bottom-4 -left-4 w-6 h-6 rounded-full bg-gradient-to-r ${step.color} animate-bounce delay-700`}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-24">
          <div className="bg-card border rounded-3xl p-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5" />

            <div className="relative space-y-6">
              <h3 className="text-3xl font-bold">
                <span data-editable="ctaTitle">Ready to See It in Action?</span>
              </h3>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                <span data-editable="ctaDescription">
                  Start with a simple prompt and watch AI build your professional website in
                  minutes.
                </span>
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
                <button className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-xl font-semibold hover:bg-primary/90 transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-primary/25">
                  <span data-editable="primaryCta">Start Building Free</span>
                  <ArrowRight className="w-5 h-5" />
                </button>

                <button className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground px-8 py-4 rounded-xl font-semibold hover:bg-secondary/80 transition-all duration-200">
                  <span data-editable="secondaryCta">Watch Demo</span>
                </button>
              </div>

              <p className="text-sm text-muted-foreground">
                <span data-editable="ctaNote">
                  No credit card required • Get live URL instantly
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
