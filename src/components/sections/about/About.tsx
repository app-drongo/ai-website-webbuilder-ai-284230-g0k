"use client"

import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Sparkles, Target, Users, Zap, Globe, Shield, Heart, Award } from 'lucide-react';

interface TeamMember {
  name: string;
  role: string;
  image: string;
  bio: string;
}

interface Stat {
  value: string;
  label: string;
  icon: React.ReactNode;
}

interface Value {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export default function About() {
  const stats: Stat[] = [
    {
      value: '10,000+',
      label: 'Websites Created',
      icon: <Globe className="w-5 h-5" />,
    },
    {
      value: '100+',
      label: 'Template Components',
      icon: <Sparkles className="w-5 h-5" />,
    },
    {
      value: '99.9%',
      label: 'Uptime Guarantee',
      icon: <Shield className="w-5 h-5" />,
    },
    {
      value: '4.9/5',
      label: 'User Rating',
      icon: <Award className="w-5 h-5" />,
    },
  ];

  const values: Value[] = [
    {
      title: 'AI-First Innovation',
      description:
        'We believe AI should enhance human creativity, not replace it. Our intelligent template selection empowers everyone to create professional websites.',
      icon: <Sparkles className="w-6 h-6 text-primary" />,
    },
    {
      title: 'Accessibility for All',
      description:
        "Professional web design shouldn't require technical expertise. We're democratizing website creation for entrepreneurs, creators, and businesses worldwide.",
      icon: <Users className="w-6 h-6 text-primary" />,
    },
    {
      title: 'Speed & Simplicity',
      description:
        'Time is precious. Our platform eliminates complexity and delivers professional results in minutes, not days or weeks.',
      icon: <Zap className="w-6 h-6 text-primary" />,
    },
    {
      title: 'Quality & Reliability',
      description:
        'Every template is crafted with modern standards, optimized for performance, and built to scale with your business needs.',
      icon: <Target className="w-6 h-6 text-primary" />,
    },
  ];

  const teamMembers: TeamMember[] = [
    {
      name: 'Sarah Chen',
      role: 'CEO & Co-founder',
      image: '/api/placeholder/120/120',
      bio: 'Former Google AI researcher with 10+ years in machine learning and web technologies.',
    },
    {
      name: 'Marcus Rodriguez',
      role: 'CTO & Co-founder',
      image: '/api/placeholder/120/120',
      bio: 'Full-stack architect who previously led engineering teams at Stripe and Vercel.',
    },
    {
      name: 'Emily Watson',
      role: 'Head of Design',
      image: '/api/placeholder/120/120',
      bio: 'Award-winning designer with experience at Figma and Adobe, passionate about accessible design.',
    },
    {
      name: 'David Kim',
      role: 'AI Engineering Lead',
      image: '/api/placeholder/120/120',
      bio: 'PhD in Computer Science, specializing in natural language processing and template generation.',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
          <div className="absolute inset-0">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="absolute animate-pulse"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 3}s`,
                  animationDuration: `${3 + Math.random() * 2}s`,
                }}
              >
                <div className="w-1 h-1 bg-primary/20 rounded-full" />
              </div>
            ))}
          </div>
        </div>

        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-6 animate-fade-in">
              <Heart className="w-4 h-4 mr-2" />
              <span data-editable="heroBadge">About WebBuilder AI</span>
            </Badge>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 animate-fade-in animation-delay-200">
              <span data-editable="heroTitle">AI-Powered Website Creation</span>
              <br />
              <span className="bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent">
                <span data-editable="heroTitleGradient">for Everyone</span>
              </span>
            </h1>

            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto animate-fade-in animation-delay-400">
              <span data-editable="heroSubtitle">
                We combine beautiful design templates with intelligent AI to make professional
                website creation instant and accessible. No coding required, no complexity—just
                describe your vision and watch it come to life.
              </span>
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in animation-delay-600">
              <Button size="lg" className="group">
                <span data-editable="heroPrimaryCta">Start Building Free</span>
                <Sparkles className="w-4 h-4 ml-2 group-hover:rotate-12 transition-transform" />
              </Button>
              <Button variant="outline" size="lg">
                <span data-editable="heroSecondaryCta">Learn Our Story</span>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 border-t border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex justify-center mb-3">{stat.icon}</div>
                <div className="text-3xl font-bold text-foreground mb-2">
                  <span data-editable={`stat${index}Value`}>{stat.value}</span>
                </div>
                <div className="text-sm text-muted-foreground">
                  <span data-editable={`stat${index}Label`}>{stat.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <Badge variant="secondary" className="mb-6">
                <Target className="w-4 h-4 mr-2" />
                <span data-editable="missionBadge">Our Mission</span>
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                <span data-editable="missionTitle">Democratizing Professional Web Design</span>
              </h2>
              <p className="text-xl text-muted-foreground">
                <span data-editable="missionDescription">
                  We believe everyone should have access to professional web design, regardless of
                  technical expertise or budget. Our AI-powered platform eliminates barriers and
                  empowers creators worldwide.
                </span>
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-bold mb-4">
                  <span data-editable="approachTitle">The Challenge We're Solving</span>
                </h3>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    <span data-editable="challengeText1">
                      Traditional website builders are either too complex for beginners or too
                      limiting for professionals. Starting from scratch is overwhelming, while
                      template-based solutions lack personalization.
                    </span>
                  </p>
                  <p>
                    <span data-editable="challengeText2">
                      Our solution bridges this gap: describe what you need, and our AI selects the
                      perfect templates for each component, customizes everything to your vision,
                      and delivers a live website in minutes.
                    </span>
                  </p>
                </div>
              </div>
              <div className="relative">
                <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-8 border border-border">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                        <span className="text-sm font-bold text-primary">1</span>
                      </div>
                      <span className="text-sm text-muted-foreground">Describe your website</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary/40 rounded-full flex items-center justify-center">
                        <span className="text-sm font-bold text-primary">2</span>
                      </div>
                      <span className="text-sm text-muted-foreground">
                        AI selects perfect templates
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary/60 rounded-full flex items-center justify-center">
                        <span className="text-sm font-bold text-primary-foreground">3</span>
                      </div>
                      <span className="text-sm text-muted-foreground">
                        Customize through conversation
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                        <span className="text-sm font-bold text-primary-foreground">4</span>
                      </div>
                      <span className="text-sm text-muted-foreground">
                        Get your live URL instantly
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-6">
              <Sparkles className="w-4 h-4 mr-2" />
              <span data-editable="valuesBadge">Our Values</span>
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              <span data-editable="valuesTitle">What Drives Us Forward</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              <span data-editable="valuesDescription">
                Our core principles guide every decision we make and every feature we build.
              </span>
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <Card
                key={index}
                className="border-border hover:shadow-lg transition-shadow duration-300"
              >
                <CardContent className="p-8">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      {value.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-3">
                        <span data-editable={`value${index}Title`}>{value.title}</span>
                      </h3>
                      <p className="text-muted-foreground">
                        <span data-editable={`value${index}Description`}>{value.description}</span>
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-6">
              <Users className="w-4 h-4 mr-2" />
              <span data-editable="teamBadge">Meet Our Team</span>
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              <span data-editable="teamTitle">The People Behind the Magic</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              <span data-editable="teamDescription">
                Our diverse team of engineers, designers, and AI researchers is passionate about
                making web creation accessible to everyone.
              </span>
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {teamMembers.map((member, index) => (
              <Card
                key={index}
                className="border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <CardContent className="p-6 text-center">
                  <div className="w-24 h-24 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Users className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-bold mb-1">
                    <span data-editable={`team${index}Name`}>{member.name}</span>
                  </h3>
                  <p className="text-primary text-sm font-medium mb-3">
                    <span data-editable={`team${index}Role`}>{member.role}</span>
                  </p>
                  <p className="text-sm text-muted-foreground">
                    <span data-editable={`team${index}Bio`}>{member.bio}</span>
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-6">
              <Zap className="w-4 h-4 mr-2" />
              <span data-editable="techBadge">Our Technology</span>
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              <span data-editable="techTitle">Built with Modern Standards</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-12">
              <span data-editable="techDescription">
                Every website created with WebBuilder AI is built using the latest technologies,
                ensuring fast performance, security, and scalability.
              </span>
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { name: 'Next.js 15', desc: 'React Framework' },
                { name: 'React 19', desc: 'UI Library' },
                { name: 'TypeScript', desc: 'Type Safety' },
                { name: 'Tailwind CSS', desc: 'Styling' },
                { name: 'shadcn/ui', desc: 'Components' },
                { name: 'Global CDN', desc: 'Fast Loading' },
                { name: 'SSL Security', desc: 'Encryption' },
                { name: '99.9% Uptime', desc: 'Reliability' },
              ].map((tech, index) => (
                <div key={index} className="bg-background rounded-lg p-4 border border-border">
                  <div className="font-semibold text-foreground">
                    <span data-editable={`tech${index}Name`}>{tech.name}</span>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    <span data-editable={`tech${index}Desc`}>{tech.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-primary/5 to-secondary/10" />
        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              <span data-editable="ctaTitle">Ready to Build Your Website?</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              <span data-editable="ctaDescription">
                Join thousands of creators who've already built their dream websites with AI. Start
                with a simple prompt and get your live URL in minutes.
              </span>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="group">
                <span data-editable="ctaPrimary">Start Building Today</span>
                <Sparkles className="w-4 h-4 ml-2 group-hover:rotate-12 transition-transform" />
              </Button>
              <Button variant="outline" size="lg">
                <span data-editable="ctaSecondary">View Examples</span>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
