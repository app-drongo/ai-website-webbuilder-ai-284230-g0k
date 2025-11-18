"use client"

import React from 'react';
import { Star, Quote } from 'lucide-react';

interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  avatar: string;
}

const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    role: 'Founder',
    company: 'TechStart',
    content:
      'WebBuilder AI transformed how we create landing pages. What used to take weeks now takes minutes. The AI template selection is incredibly smart.',
    rating: 5,
    avatar: '/api/placeholder/64/64',
  },
  {
    id: '2',
    name: 'Marcus Rodriguez',
    role: 'Marketing Director',
    company: 'GrowthCorp',
    content:
      'The AI understands exactly what we need. Just describe your vision and get a professional website instantly. Game-changer for our agency.',
    rating: 5,
    avatar: '/api/placeholder/64/64',
  },
  {
    id: '3',
    name: 'Emily Watson',
    role: 'Product Manager',
    company: 'InnovateLab',
    content:
      'I love how I can swap any template the AI picks. Perfect balance of automation and control. Our team productivity has increased 10x.',
    rating: 5,
    avatar: '/api/placeholder/64/64',
  },
  {
    id: '4',
    name: 'David Kim',
    role: 'CEO',
    company: 'StartupFlow',
    content:
      'From prompt to live URL in minutes - it sounds impossible but it works perfectly. The quality of generated websites is outstanding.',
    rating: 5,
    avatar: '/api/placeholder/64/64',
  },
  {
    id: '5',
    name: 'Lisa Thompson',
    role: 'Designer',
    company: 'CreativeStudio',
    content:
      'As a designer, I was skeptical about AI-generated websites. But the template selection is spot-on and the customization options are endless.',
    rating: 5,
    avatar: '/api/placeholder/64/64',
  },
  {
    id: '6',
    name: 'Alex Johnson',
    role: 'Entrepreneur',
    company: 'VisionTech',
    content:
      'No more struggling with complex website builders. Just tell WebBuilder AI what you want and watch the magic happen. Absolutely brilliant.',
    rating: 5,
    avatar: '/api/placeholder/64/64',
  },
];

export default function Testimonials() {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`w-4 h-4 ${
          index < rating ? 'text-yellow-400 fill-current' : 'text-muted-foreground'
        }`}
      />
    ));
  };

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
      <div className="absolute top-20 left-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Quote className="w-4 h-4" />
            <span data-editable="badge">Customer Stories</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            <span data-editable="title">Loved by 10,000+ Users</span>
          </h2>

          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            <span data-editable="subtitle">
              See how WebBuilder AI is transforming how people create websites. From entrepreneurs
              to agencies, everyone loves the speed and quality.
            </span>
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="group bg-card border border-border rounded-2xl p-8 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-1 relative overflow-hidden"
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              {/* Card background gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Quote icon */}
              <div className="absolute top-6 right-6 text-primary/20 group-hover:text-primary/30 transition-colors duration-300">
                <Quote className="w-8 h-8" />
              </div>

              <div className="relative">
                {/* Rating */}
                <div className="flex items-center gap-1 mb-4">
                  {renderStars(testimonial.rating)}
                </div>

                {/* Content */}
                <blockquote className="text-foreground text-lg leading-relaxed mb-6 font-medium">
                  <span data-editable={`testimonial-${testimonial.id}-content`}>
                    "{testimonial.content}"
                  </span>
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground font-semibold text-lg">
                    <span data-editable={`testimonial-${testimonial.id}-initial`}>
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>

                  <div>
                    <div className="font-semibold text-foreground">
                      <span data-editable={`testimonial-${testimonial.id}-name`}>
                        {testimonial.name}
                      </span>
                    </div>
                    <div className="text-muted-foreground text-sm">
                      <span data-editable={`testimonial-${testimonial.id}-role`}>
                        {testimonial.role}
                      </span>
                      {' at '}
                      <span data-editable={`testimonial-${testimonial.id}-company`}>
                        {testimonial.company}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="bg-card border border-border rounded-3xl p-8 md:p-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-accent/10" />

          <div className="relative">
            <div className="text-center mb-8">
              <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                <span data-editable="stats-title">Join Thousands of Happy Users</span>
              </h3>
              <p className="text-muted-foreground text-lg">
                <span data-editable="stats-subtitle">
                  WebBuilder AI is trusted by creators worldwide
                </span>
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="group">
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform duration-300">
                  <span data-editable="stat-1-number">10,000+</span>
                </div>
                <div className="text-muted-foreground font-medium">
                  <span data-editable="stat-1-label">Websites Created</span>
                </div>
              </div>

              <div className="group">
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform duration-300">
                  <span data-editable="stat-2-number">98%</span>
                </div>
                <div className="text-muted-foreground font-medium">
                  <span data-editable="stat-2-label">Customer Satisfaction</span>
                </div>
              </div>

              <div className="group">
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform duration-300">
                  <span data-editable="stat-3-number">2 min</span>
                </div>
                <div className="text-muted-foreground font-medium">
                  <span data-editable="stat-3-label">Average Build Time</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            <span data-editable="cta-title">Ready to Join Them?</span>
          </h3>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            <span data-editable="cta-subtitle">
              Start building your website with AI today. Join thousands of satisfied users who've
              transformed their web presence.
            </span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/25">
              <span data-editable="cta-primary">Start Building Free</span>
            </button>
            <button className="bg-secondary hover:bg-secondary/80 text-secondary-foreground px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 hover:scale-105 border border-border">
              <span data-editable="cta-secondary">View Examples</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
