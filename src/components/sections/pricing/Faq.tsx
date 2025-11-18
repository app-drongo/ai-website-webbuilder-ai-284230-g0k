'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

interface FAQConfig {
  title: string;
  subtitle: string;
  items: FAQItem[];
  categories: string[];
}

const defaultConfig: FAQConfig = {
  title: 'Frequently Asked Questions',
  subtitle: 'Everything you need to know about WebBuilder AI and how it works',
  categories: ['General', 'Templates', 'Pricing', 'Technical', 'Support'],
  items: [
    {
      id: '1',
      category: 'General',
      question: 'How does AI select templates for my website?',
      answer:
        'Our AI analyzes your prompt to understand your industry, target audience, and specific needs. It then selects the most suitable templates from our library of 100+ components for each section of your website. You can always swap any template if you prefer a different style.',
    },
    {
      id: '2',
      category: 'Templates',
      question: 'Can I change the templates AI picks for me?',
      answer:
        'Absolutely! While our AI selects the best-matching templates based on your prompt, you have full control to browse alternatives and swap any component with one click. Mix and match different template styles to create your perfect website.',
    },
    {
      id: '3',
      category: 'Pricing',
      question: 'How do custom domains work?',
      answer:
        "All paid plans include custom domain support. Simply connect your existing domain in the settings, and we'll handle the SSL certificate and DNS configuration automatically. Your website will be live on your custom domain within minutes.",
    },
    {
      id: '4',
      category: 'Technical',
      question: 'Can I export the code of my website?',
      answer:
        'Yes! Pro and Agency plans include code export functionality. Your website is built with modern technologies (Next.js 15, React 19, Tailwind CSS 4) and can be exported as a complete project that you can host anywhere.',
    },
    {
      id: '5',
      category: 'General',
      question: 'What if I need help building my website?',
      answer:
        'We offer multiple support channels: community support for free users, priority support for Pro users, and dedicated account managers for Agency customers. Plus, our AI chat interface helps you make changes through simple conversation.',
    },
    {
      id: '6',
      category: 'Templates',
      question: 'How many templates are available?',
      answer:
        'We have 100+ professionally designed templates across all component types: hero sections, features, pricing tables, testimonials, contact forms, and more. New templates are added regularly based on user feedback and design trends.',
    },
    {
      id: '7',
      category: 'Technical',
      question: 'Is my website mobile-friendly?',
      answer:
        'Yes! All our templates are fully responsive and optimized for mobile devices. Your website will look perfect on desktop, tablet, and mobile. We also ensure fast loading times and SEO optimization out of the box.',
    },
    {
      id: '8',
      category: 'Pricing',
      question: 'Can I upgrade or downgrade my plan anytime?',
      answer:
        'Absolutely! You can change your plan at any time. When upgrading, you get immediate access to new features. When downgrading, you keep access to premium features until your current billing period ends.',
    },
    {
      id: '9',
      category: 'Support',
      question: 'What happens if I exceed my website limit?',
      answer:
        "On the free Starter plan, you're limited to 3 active websites. If you need more, you can either delete old websites or upgrade to Pro for unlimited websites. We'll notify you before you reach your limit.",
    },
    {
      id: '10',
      category: 'Technical',
      question: 'How fast will my website load?',
      answer:
        'Very fast! We use modern web technologies, global CDN, automatic image optimization, and performance best practices. Most websites load in under 2 seconds globally. Pro and Agency plans include additional performance optimizations.',
    },
  ],
};

export default function Faq() {
  const [config] = useState<FAQConfig>(defaultConfig);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [openItems, setOpenItems] = useState<Set<string>>(new Set());

  const toggleItem = (itemId: string) => {
    const newOpenItems = new Set(openItems);
    if (newOpenItems.has(itemId)) {
      newOpenItems.delete(itemId);
    } else {
      newOpenItems.add(itemId);
    }
    setOpenItems(newOpenItems);
  };

  const filteredItems =
    activeCategory === 'All'
      ? config.items
      : config.items.filter(item => item.category === activeCategory);

  const categories = ['All', ...config.categories];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                activeCategory === category
                  ? 'bg-primary text-primary-foreground shadow-lg'
                  : 'bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {filteredItems.map(item => (
            <div
              key={item.id}
              className="bg-card border border-border rounded-lg overflow-hidden transition-all duration-200 hover:shadow-md"
            >
              <button
                onClick={() => toggleItem(item.id)}
                className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-accent/50 transition-colors duration-200"
                aria-expanded={openItems.has(item.id)}
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    {item.category && (
                      <span className="px-2 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full">
                        {item.category}
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-semibold text-foreground pr-4">
                    <span data-editable={`question-${item.id}`}>{item.question}</span>
                  </h3>
                </div>
                <div className="flex-shrink-0 ml-4">
                  {openItems.has(item.id) ? (
                    <ChevronUp className="w-5 h-5 text-muted-foreground" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-muted-foreground" />
                  )}
                </div>
              </button>

              {openItems.has(item.id) && (
                <div className="px-6 pb-5 animate-in slide-in-from-top-2 duration-200">
                  <div className="pt-2 border-t border-border">
                    <p className="text-muted-foreground leading-relaxed">
                      <span data-editable={`answer-${item.id}`}>{item.answer}</span>
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 p-8 bg-muted/50 rounded-2xl">
          <h3 className="text-2xl font-bold text-foreground mb-4">
            <span data-editable="ctaTitle">Still have questions?</span>
          </h3>
          <p className="text-muted-foreground mb-6">
            <span data-editable="ctaSubtitle">
              Can't find the answer you're looking for? Our support team is here to help.
            </span>
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors duration-200">
              <span data-editable="contactButton">Contact Support</span>
            </button>
            <button className="px-6 py-3 bg-background border border-border text-foreground rounded-lg font-medium hover:bg-accent transition-colors duration-200">
              <span data-editable="communityButton">Join Community</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
