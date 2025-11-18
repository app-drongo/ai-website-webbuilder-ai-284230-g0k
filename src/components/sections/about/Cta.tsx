'use client';

import React, { useState, useEffect } from 'react';
import { ArrowRight, Sparkles, Zap, Globe, Users } from 'lucide-react';

export default function Cta() {
  const [isVisible, setIsVisible] = useState(false);
  const [currentFeature, setCurrentFeature] = useState(0);

  const features = [
    'AI Template Selection',
    'Instant Live URLs',
    'Custom Domains',
    'Zero Coding Required',
  ];

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentFeature(prev => (prev + 1) % features.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const handlePrimaryClick = () => {
    // Navigate to signup/builder
    console.log('Start building clicked');
  };

  const handleSecondaryClick = () => {
    // Navigate to contact or demo
    console.log('Contact sales clicked');
  };

  return (
    <section className="relative py-24 px-4 overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000"></div>

        {/* Floating Particles */}
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-primary/20 rounded-full animate-bounce"
            style={{
              left: `${20 + i * 15}%`,
              top: `${30 + (i % 2) * 40}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${3 + i * 0.5}s`,
            }}
          ></div>
        ))}
      </div>

      <div className="relative max-w-4xl mx-auto text-center">
        {/* Badge */}
        <div
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <Sparkles className="w-4 h-4 text-primary animate-pulse" />
          <span className="text-sm font-medium text-primary" data-editable="badge">
            Ready to Transform Your Web Presence?
          </span>
        </div>

        {/* Main Headline */}
        <h2
          className={`text-4xl md:text-6xl font-bold mb-6 transition-all duration-700 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <span
            data-editable="headline"
            className="bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent"
          >
            Start Building with AI Today
          </span>
        </h2>

        {/* Subtitle */}
        <p
          className={`text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto transition-all duration-700 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <span data-editable="subtitle">
            Join thousands of creators who've discovered the fastest way to build professional
            websites. Your perfect website is just one prompt away.
          </span>
        </p>

        {/* Cycling Features */}
        <div
          className={`mb-12 transition-all duration-700 delay-400 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <div className="flex flex-wrap justify-center gap-3 mb-6">
            {features.map((feature, index) => (
              <div
                key={feature}
                className={`px-4 py-2 rounded-full border transition-all duration-500 ${
                  index === currentFeature
                    ? 'bg-primary text-primary-foreground border-primary shadow-lg scale-105'
                    : 'bg-card text-muted-foreground border-border hover:border-primary/50'
                }`}
              >
                <span className="text-sm font-medium">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row gap-4 justify-center items-center mb-12 transition-all duration-700 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <button
            onClick={handlePrimaryClick}
            className="group relative px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-primary/25 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
            data-editable="primaryCta"
          >
            <span className="flex items-center gap-2">
              <Zap className="w-5 h-5" />
              Start Building Free
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </span>
            <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-primary to-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
          </button>

          <button
            onClick={handleSecondaryClick}
            className="group px-8 py-4 bg-card text-foreground border border-border rounded-lg font-semibold text-lg transition-all duration-300 hover:bg-accent hover:border-primary/50 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
            data-editable="secondaryCta"
          >
            <span className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              Talk to Sales
            </span>
          </button>
        </div>

        {/* Stats Row */}
        <div
          className={`grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 transition-all duration-700 delay-600 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2" data-editable="stat1Value">
              10,000+
            </div>
            <div className="text-muted-foreground" data-editable="stat1Label">
              Websites Created
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2" data-editable="stat2Value">
              2 Minutes
            </div>
            <div className="text-muted-foreground" data-editable="stat2Label">
              Average Build Time
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2" data-editable="stat3Value">
              99.9%
            </div>
            <div className="text-muted-foreground" data-editable="stat3Label">
              Uptime Guarantee
            </div>
          </div>
        </div>

        {/* Final Message */}
        <div
          className={`bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-8 transition-all duration-700 delay-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Globe className="w-6 h-6 text-primary" />
            <span className="text-lg font-semibold text-foreground" data-editable="finalMessage">
              Your website will be live in minutes, not days
            </span>
          </div>
          <p className="text-muted-foreground" data-editable="finalDescription">
            No credit card required. Start with our free plan and upgrade when you're ready.
          </p>
        </div>

        {/* Trust Indicators */}
        <div
          className={`flex flex-wrap justify-center items-center gap-6 mt-12 opacity-60 transition-all duration-700 delay-800 ${
            isVisible ? 'opacity-60 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span data-editable="trust1">SSL Secured</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span data-editable="trust2">GDPR Compliant</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span data-editable="trust3">24/7 Support</span>
          </div>
        </div>
      </div>
    </section>
  );
}
