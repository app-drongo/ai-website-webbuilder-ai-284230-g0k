'use client';

import React, { useState } from 'react';
import { Check, Zap, Crown, Building2, ArrowRight, Sparkles } from 'lucide-react';

interface PricingTier {
  id: string;
  name: string;
  price: number;
  yearlyPrice: number;
  description: string;
  features: string[];
  cta: string;
  popular?: boolean;
  enterprise?: boolean;
}

interface PricingConfig {
  badge: string;
  title: string;
  subtitle: string;
  billingToggle: {
    monthly: string;
    yearly: string;
    yearlyDiscount: string;
  };
  tiers: PricingTier[];
  faq: {
    title: string;
    items: Array<{
      question: string;
      answer: string;
    }>;
  };
  bottomCta: {
    title: string;
    subtitle: string;
    buttonText: string;
    buttonHref: string;
  };
}

const defaultConfig: PricingConfig = {
  badge: 'Simple, Transparent Pricing',
  title: 'Choose Your Perfect Plan',
  subtitle:
    'Start free with instant live URLs. All plans include AI template selection and customization.',
  billingToggle: {
    monthly: 'Monthly',
    yearly: 'Yearly',
    yearlyDiscount: 'Save 20%',
  },
  tiers: [
    {
      id: 'starter',
      name: 'Starter',
      price: 0,
      yearlyPrice: 0,
      description: 'Perfect for trying out WebBuilder AI',
      features: [
        '3 active websites',
        'AI template selection',
        '50+ component templates',
        'Live URL (subdomain)',
        'Community support',
        'Basic customization',
      ],
      cta: 'Start Free',
    },
    {
      id: 'pro',
      name: 'Pro',
      price: 29,
      yearlyPrice: 23,
      description: 'For professionals and growing businesses',
      features: [
        'Unlimited websites',
        'AI template selection + advanced customization',
        '100+ premium templates',
        'Custom domain support',
        'Live URL + global CDN',
        'Priority support',
        'Remove WebBuilder branding',
        'Version history',
        'Advanced AI features',
      ],
      cta: 'Start Free Trial',
      popular: true,
    },
    {
      id: 'agency',
      name: 'Agency',
      price: 99,
      yearlyPrice: 79,
      description: 'For agencies and large teams',
      features: [
        'Everything in Pro',
        'White-label solution',
        'Team collaboration (5 seats)',
        'Priority AI template selection',
        'Custom component templates',
        'API access',
        'Dedicated account manager',
        'SLA guarantee',
        'Advanced analytics',
      ],
      cta: 'Contact Sales',
      enterprise: true,
    },
  ],
  faq: {
    title: 'Frequently Asked Questions',
    items: [
      {
        question: 'How does AI select templates?',
        answer:
          'Our AI analyzes your prompt to understand your industry, style preferences, and required functionality. It then selects the most suitable templates from our library of 100+ professionally designed components.',
      },
      {
        question: 'Can I change the templates AI picks?',
        answer:
          'Absolutely! While AI makes intelligent selections, you have full control. Click any section to browse alternatives and swap templates instantly. Your content and customizations are preserved.',
      },
      {
        question: 'How do custom domains work?',
        answer:
          'With Pro and Agency plans, you can connect your own domain in one click. We handle SSL certificates automatically and provide DNS configuration help if needed.',
      },
      {
        question: 'Can I export the code?',
        answer:
          "Yes! All plans allow you to export your website's code. You get clean, modern code built with Next.js, React, and Tailwind CSS that you can host anywhere.",
      },
      {
        question: 'What if I need help?',
        answer:
          'We offer community support for free users, priority support for Pro users, and dedicated account management for Agency customers. Our help center and documentation are available 24/7.',
      },
    ],
  },
  bottomCta: {
    title: 'Ready to Build Your Website?',
    subtitle: 'Join thousands of users creating professional websites with AI',
    buttonText: 'Start Building Free',
    buttonHref: '/signup',
  },
};

export default function Pricing() {
  const [config] = useState<PricingConfig>(defaultConfig);
  const [isYearly, setIsYearly] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleCtaClick = (tier: PricingTier) => {
    if (tier.enterprise) {
      // Handle contact sales
      window.open('/contact', '_blank');
    } else {
      // Handle signup/trial
      window.open('/signup', '_blank');
    }
  };

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <section className="relative py-24 bg-background overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary" data-editable="badge">
              {config.badge}
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span
              className="bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent"
              data-editable="title"
            >
              {config.title}
            </span>
          </h1>

          <p
            className="text-xl text-muted-foreground max-w-3xl mx-auto mb-12"
            data-editable="subtitle"
          >
            {config.subtitle}
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center gap-4 p-1 bg-muted rounded-full">
            <button
              onClick={() => setIsYearly(false)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                !isYearly
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <span data-editable="monthlyLabel">{config.billingToggle.monthly}</span>
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                isYearly
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <span data-editable="yearlyLabel">{config.billingToggle.yearly}</span>
              <span
                className="px-2 py-1 bg-primary text-primary-foreground text-xs rounded-full"
                data-editable="yearlyDiscount"
              >
                {config.billingToggle.yearlyDiscount}
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid lg:grid-cols-3 gap-8 mb-24">
          {config.tiers.map((tier, index) => {
            const price = isYearly ? tier.yearlyPrice : tier.price;
            const IconComponent = tier.enterprise ? Building2 : tier.popular ? Crown : Zap;

            return (
              <div
                key={tier.id}
                className={`relative rounded-2xl border bg-card p-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
                  tier.popular
                    ? 'border-primary shadow-lg ring-1 ring-primary/20 scale-105'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <div className="bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium">
                      Most Popular
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-2 rounded-lg ${tier.popular ? 'bg-primary/10' : 'bg-muted'}`}>
                    <IconComponent
                      className={`w-5 h-5 ${
                        tier.popular ? 'text-primary' : 'text-muted-foreground'
                      }`}
                    />
                  </div>
                  <div>
                    <h3
                      className="text-xl font-bold text-foreground"
                      data-editable={`tier${index}Name`}
                    >
                      {tier.name}
                    </h3>
                    <p
                      className="text-sm text-muted-foreground"
                      data-editable={`tier${index}Description`}
                    >
                      {tier.description}
                    </p>
                  </div>
                </div>

                <div className="mb-6">
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold text-foreground">${price}</span>
                    {price > 0 && (
                      <span className="text-muted-foreground">/{isYearly ? 'year' : 'month'}</span>
                    )}
                  </div>
                  {isYearly && tier.price > 0 && (
                    <p className="text-sm text-muted-foreground mt-1">
                      ${tier.price}/month billed annually
                    </p>
                  )}
                </div>

                <button
                  onClick={() => handleCtaClick(tier)}
                  className={`w-full py-3 px-6 rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2 mb-8 ${
                    tier.popular
                      ? 'bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg hover:shadow-xl'
                      : 'bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-border'
                  }`}
                >
                  <span data-editable={`tier${index}Cta`}>{tier.cta}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <ul className="space-y-4">
                  {tier.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center mt-0.5">
                        <Check className="w-3 h-3 text-primary" />
                      </div>
                      <span
                        className="text-sm text-muted-foreground"
                        data-editable={`tier${index}Feature${featureIndex}`}
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto mb-24">
          <h2 className="text-3xl font-bold text-center mb-12" data-editable="faqTitle">
            {config.faq.title}
          </h2>

          <div className="space-y-4">
            {config.faq.items.map((item, index) => (
              <div key={index} className="border border-border rounded-lg bg-card overflow-hidden">
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-muted/50 transition-colors"
                >
                  <span
                    className="font-medium text-foreground"
                    data-editable={`faqQuestion${index}`}
                  >
                    {item.question}
                  </span>
                  <div
                    className={`transform transition-transform ${
                      openFaq === index ? 'rotate-180' : ''
                    }`}
                  >
                    <svg
                      className="w-5 h-5 text-muted-foreground"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </div>
                </button>

                {openFaq === index && (
                  <div className="px-6 pb-4">
                    <p className="text-muted-foreground" data-editable={`faqAnswer${index}`}>
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-2xl p-12 border border-primary/20">
          <h2 className="text-3xl font-bold mb-4" data-editable="bottomCtaTitle">
            {config.bottomCta.title}
          </h2>
          <p className="text-xl text-muted-foreground mb-8" data-editable="bottomCtaSubtitle">
            {config.bottomCta.subtitle}
          </p>
          <button
            onClick={() => window.open(config.bottomCta.buttonHref, '_blank')}
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-lg font-medium hover:bg-primary/90 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            data-editable-href="bottomCtaHref"
            data-href={config.bottomCta.buttonHref}
          >
            <span data-editable="bottomCtaButton">{config.bottomCta.buttonText}</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
