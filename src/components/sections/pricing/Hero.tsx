'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Play, Check, Star, Sparkles, Zap, Globe, Rocket } from 'lucide-react';

interface HeroConfig {
  badge: string;
  title: string;
  subtitle: string;
  primaryCta: string;
  secondaryCta: string;
  features: string[];
  socialProof: string;
  userCount: string;
}

const defaultConfig: HeroConfig = {
  badge: 'Simple, Transparent Pricing',
  title: 'Choose the Perfect Plan for Your Needs',
  subtitle:
    'Start free with instant live URLs. All plans include AI template selection and customization. Scale as you grow with advanced features and custom domains.',
  primaryCta: 'Start Free Trial',
  secondaryCta: 'View All Features',
  features: ['AI Template Selection', 'Instant Live URLs', 'Custom Domains', '24/7 Support'],
  socialProof: 'Trusted by 10,000+ creators worldwide',
  userCount: '10,000+',
};

export default function Hero() {
  const [config] = useState<HeroConfig>(defaultConfig);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  const handleVideoPlay = () => {
    setIsVideoPlaying(true);
  };

  const handlePrimaryCta = () => {
    // Navigate to signup/trial
    console.log('Starting free trial');
  };

  const handleSecondaryCta = () => {
    // Navigate to features page
    console.log('Viewing features');
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-muted/20">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-secondary/5 rounded-full blur-3xl animate-pulse delay-500" />
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-20 animate-bounce delay-300">
          <div className="w-8 h-8 bg-primary/20 rounded-lg rotate-12 flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-primary" />
          </div>
        </div>
        <div className="absolute top-32 right-32 animate-bounce delay-700">
          <div className="w-6 h-6 bg-accent/20 rounded-full flex items-center justify-center">
            <Zap className="w-3 h-3 text-accent-foreground" />
          </div>
        </div>
        <div className="absolute bottom-32 left-32 animate-bounce delay-1000">
          <div className="w-10 h-10 bg-secondary/20 rounded-xl rotate-45 flex items-center justify-center">
            <Globe className="w-5 h-5 text-secondary-foreground" />
          </div>
        </div>
        <div className="absolute bottom-20 right-20 animate-bounce delay-500">
          <div className="w-7 h-7 bg-muted/30 rounded-lg flex items-center justify-center">
            <Rocket className="w-4 h-4 text-muted-foreground" />
          </div>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center space-y-8">
          {/* Badge */}
          <div className="flex justify-center animate-fade-in">
            <Badge
              variant="secondary"
              className="px-4 py-2 text-sm font-medium bg-primary/10 text-primary border-primary/20 hover:bg-primary/20 transition-colors duration-300"
            >
              <Star className="w-4 h-4 mr-2" />
              <span data-editable="badge">{config.badge}</span>
            </Badge>
          </div>

          {/* Main Title */}
          <div className="space-y-4 animate-fade-in delay-200">
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight">
              <span
                data-editable="title"
                className="bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent"
              >
                {config.title}
              </span>
            </h1>

            <p className="text-lg sm:text-xl lg:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              <span data-editable="subtitle">{config.subtitle}</span>
            </p>
          </div>

          {/* Feature Pills */}
          <div className="flex flex-wrap justify-center gap-3 animate-fade-in delay-300">
            {config.features.map((feature, index) => (
              <div
                key={index}
                className="flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-full text-sm font-medium text-card-foreground hover:bg-accent/50 transition-colors duration-300"
              >
                <Check className="w-4 h-4 text-primary" />
                <span data-editable={`feature-${index}`}>{feature}</span>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in delay-400">
            <Button
              size="lg"
              onClick={handlePrimaryCta}
              className="group px-8 py-4 text-lg font-semibold bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              <span data-editable="primaryCta">{config.primaryCta}</span>
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </Button>

            <Button
              size="lg"
              variant="outline"
              onClick={handleSecondaryCta}
              className="group px-8 py-4 text-lg font-semibold border-2 hover:bg-accent hover:text-accent-foreground transition-all duration-300"
            >
              <span data-editable="secondaryCta">{config.secondaryCta}</span>
            </Button>
          </div>

          {/* Video Demo Section */}
          <div className="mt-12 animate-fade-in delay-500">
            <div className="relative max-w-4xl mx-auto">
              <div className="relative bg-card border border-border rounded-2xl overflow-hidden shadow-2xl hover:shadow-3xl transition-shadow duration-500">
                {!isVideoPlaying ? (
                  <div
                    className="relative aspect-video bg-gradient-to-br from-muted/50 to-accent/20 flex items-center justify-center cursor-pointer group"
                    onClick={handleVideoPlay}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10" />
                    <Button
                      size="lg"
                      className="relative z-10 w-20 h-20 rounded-full bg-primary/90 hover:bg-primary text-primary-foreground shadow-lg group-hover:scale-110 transition-all duration-300"
                    >
                      <Play className="w-8 h-8 ml-1" />
                    </Button>
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
                  </div>
                ) : (
                  <div className="aspect-video bg-muted flex items-center justify-center">
                    <div className="text-center space-y-4">
                      <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto animate-pulse">
                        <Play className="w-8 h-8 text-primary" />
                      </div>
                      <p className="text-muted-foreground">Demo video would play here</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Floating Stats */}
              <div className="absolute -top-4 -left-4 bg-card border border-border rounded-xl p-4 shadow-lg animate-bounce delay-700">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-sm font-medium text-card-foreground">Live in 2 mins</span>
                </div>
              </div>

              <div className="absolute -bottom-4 -right-4 bg-card border border-border rounded-xl p-4 shadow-lg animate-bounce delay-1000">
                <div className="flex items-center gap-2">
                  <Star className="w-4 h-4 text-yellow-500" />
                  <span className="text-sm font-medium text-card-foreground">4.9/5 rating</span>
                </div>
              </div>
            </div>
          </div>

          {/* Social Proof */}
          <div className="mt-16 animate-fade-in delay-600">
            <div className="flex flex-col items-center space-y-4">
              <div className="flex items-center gap-2 text-muted-foreground">
                <div className="flex -space-x-2">
                  {[...Array(5)].map((_, i) => (
                    <div
                      key={i}
                      className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-full border-2 border-background flex items-center justify-center text-xs font-bold text-primary-foreground"
                    >
                      {String.fromCharCode(65 + i)}
                    </div>
                  ))}
                </div>
                <span className="text-sm">
                  <span data-editable="socialProof">{config.socialProof}</span>
                </span>
              </div>

              <div className="flex items-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                  <span>
                    <span data-editable="userCount">{config.userCount}</span> active users
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-accent rounded-full animate-pulse delay-300" />
                  <span>99.9% uptime</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-secondary rounded-full animate-pulse delay-600" />
                  <span>Global CDN</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
