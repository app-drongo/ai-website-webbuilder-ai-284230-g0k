"use client"
import React from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Linkedin, Twitter, Github, Mail } from 'lucide-react';

interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: string;
  bio: string;
  image: string;
  social: {
    linkedin?: string;
    twitter?: string;
    github?: string;
    email?: string;
  };
  skills: string[];
}

const teamMembers: TeamMember[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    role: 'CEO & Co-Founder',
    department: 'Leadership',
    bio: 'Former VP of Engineering at Vercel. Led AI initiatives at Google for 8 years. Passionate about making web development accessible to everyone.',
    image: '/api/placeholder/150/150',
    social: {
      linkedin: '#',
      twitter: '#',
      email: 'sarah@webbuilder.ai',
    },
    skills: ['AI Strategy', 'Product Vision', 'Team Leadership'],
  },
  {
    id: '2',
    name: 'Marcus Rodriguez',
    role: 'CTO & Co-Founder',
    department: 'Engineering',
    bio: 'Ex-Principal Engineer at OpenAI. Built scalable AI systems serving millions of users. Expert in machine learning and distributed systems.',
    image: '/api/placeholder/150/150',
    social: {
      linkedin: '#',
      github: '#',
      email: 'marcus@webbuilder.ai',
    },
    skills: ['AI/ML', 'System Architecture', 'Full-Stack Development'],
  },
  {
    id: '3',
    name: 'Emily Watson',
    role: 'Head of Design',
    department: 'Design',
    bio: 'Previously Design Lead at Figma. Created design systems used by Fortune 500 companies. Believes great design should be accessible to all.',
    image: '/api/placeholder/150/150',
    social: {
      linkedin: '#',
      twitter: '#',
      email: 'emily@webbuilder.ai',
    },
    skills: ['UI/UX Design', 'Design Systems', 'User Research'],
  },
  {
    id: '4',
    name: 'David Kim',
    role: 'Lead AI Engineer',
    department: 'Engineering',
    bio: 'PhD in Computer Science from Stanford. Specialized in natural language processing and computer vision. Published 20+ papers in top AI conferences.',
    image: '/api/placeholder/150/150',
    social: {
      linkedin: '#',
      github: '#',
      email: 'david@webbuilder.ai',
    },
    skills: ['NLP', 'Computer Vision', 'Deep Learning'],
  },
  {
    id: '5',
    name: 'Lisa Thompson',
    role: 'VP of Product',
    department: 'Product',
    bio: 'Former Product Manager at Stripe. Built products used by millions of developers. Expert in product strategy and user experience.',
    image: '/api/placeholder/150/150',
    social: {
      linkedin: '#',
      twitter: '#',
      email: 'lisa@webbuilder.ai',
    },
    skills: ['Product Strategy', 'User Experience', 'Growth'],
  },
  {
    id: '6',
    name: 'Alex Johnson',
    role: 'Senior Frontend Engineer',
    department: 'Engineering',
    bio: 'React core contributor. Built developer tools at Meta for 5 years. Passionate about performance optimization and developer experience.',
    image: '/api/placeholder/150/150',
    social: {
      linkedin: '#',
      github: '#',
      email: 'alex@webbuilder.ai',
    },
    skills: ['React', 'TypeScript', 'Performance Optimization'],
  },
  {
    id: '7',
    name: 'Maya Patel',
    role: 'Head of Customer Success',
    department: 'Customer Success',
    bio: 'Led customer success teams at Notion and Airtable. Helped thousands of users build successful products. Advocates for user-centric design.',
    image: '/api/placeholder/150/150',
    social: {
      linkedin: '#',
      twitter: '#',
      email: 'maya@webbuilder.ai',
    },
    skills: ['Customer Success', 'User Onboarding', 'Community Building'],
  },
  {
    id: '8',
    name: 'James Wilson',
    role: 'Senior Backend Engineer',
    department: 'Engineering',
    bio: 'Infrastructure expert with 10+ years at AWS. Built systems handling billions of requests. Ensures WebBuilder AI scales seamlessly.',
    image: '/api/placeholder/150/150',
    social: {
      linkedin: '#',
      github: '#',
      email: 'james@webbuilder.ai',
    },
    skills: ['Cloud Infrastructure', 'Microservices', 'DevOps'],
  },
];

const departments = ['All', 'Leadership', 'Engineering', 'Design', 'Product', 'Customer Success'];

export default function Team() {
  const [selectedDepartment, setSelectedDepartment] = React.useState('All');

  const filteredMembers =
    selectedDepartment === 'All'
      ? teamMembers
      : teamMembers.filter(member => member.department === selectedDepartment);

  const getSocialIcon = (platform: string) => {
    switch (platform) {
      case 'linkedin':
        return <Linkedin className="h-4 w-4" />;
      case 'twitter':
        return <Twitter className="h-4 w-4" />;
      case 'github':
        return <Github className="h-4 w-4" />;
      case 'email':
        return <Mail className="h-4 w-4" />;
      default:
        return null;
    }
  };

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/5 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: '2s' }}
        />
      </div>

      <div className="container mx-auto px-4 relative">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <Badge variant="outline" className="mb-4 bg-primary/10 text-primary border-primary/20">
            <span data-editable="badge">Meet Our Team</span>
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span
              data-editable="title"
              className="bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent"
            >
              The Minds Behind WebBuilder AI
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            <span data-editable="subtitle">
              We're a diverse team of engineers, designers, and AI researchers united by one
              mission: making professional website creation accessible to everyone through
              intelligent automation.
            </span>
          </p>
        </div>

        {/* Department Filter */}
        <div
          className="flex flex-wrap justify-center gap-2 mb-12 animate-fade-in"
          style={{ animationDelay: '0.2s' }}
        >
          {departments.map(dept => (
            <button
              key={dept}
              onClick={() => setSelectedDepartment(dept)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 ${
                selectedDepartment === dept
                  ? 'bg-primary text-primary-foreground shadow-lg'
                  : 'bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground'
              }`}
            >
              {dept}
            </button>
          ))}
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredMembers.map((member, index) => (
            <div
              key={member.id}
              className="group bg-card rounded-2xl p-6 border border-border hover:border-primary/20 transition-all duration-500 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-2 animate-fade-in"
              style={{ animationDelay: `${0.1 * index}s` }}
            >
              {/* Avatar */}
              <div className="relative mb-4">
                <Avatar className="w-20 h-20 mx-auto ring-4 ring-background group-hover:ring-primary/20 transition-all duration-300">
                  <AvatarImage src={member.image} alt={member.name} />
                  <AvatarFallback className="bg-primary/10 text-primary text-lg font-semibold">
                    {member.name
                      .split(' ')
                      .map(n => n[0])
                      .join('')}
                  </AvatarFallback>
                </Avatar>
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-primary-foreground rounded-full" />
                </div>
              </div>

              {/* Info */}
              <div className="text-center mb-4">
                <h3
                  className="font-semibold text-lg text-foreground mb-1"
                  data-editable={`member-${member.id}-name`}
                >
                  {member.name}
                </h3>
                <p
                  className="text-primary font-medium mb-1"
                  data-editable={`member-${member.id}-role`}
                >
                  {member.role}
                </p>
                <Badge variant="secondary" className="text-xs">
                  <span data-editable={`member-${member.id}-department`}>{member.department}</span>
                </Badge>
              </div>

              {/* Bio */}
              <p
                className="text-sm text-muted-foreground mb-4 leading-relaxed"
                data-editable={`member-${member.id}-bio`}
              >
                {member.bio}
              </p>

              {/* Skills */}
              <div className="flex flex-wrap gap-1 mb-4">
                {member.skills.map((skill, skillIndex) => (
                  <Badge key={skillIndex} variant="outline" className="text-xs bg-muted/50">
                    <span data-editable={`member-${member.id}-skill-${skillIndex}`}>{skill}</span>
                  </Badge>
                ))}
              </div>

              {/* Social Links */}
              <div className="flex justify-center gap-3">
                {Object.entries(member.social).map(([platform, url]) => (
                  <a
                    key={platform}
                    href={url}
                    data-editable-href={`member-${member.id}-${platform}`}
                    data-href={url}
                    className="w-8 h-8 rounded-full bg-muted hover:bg-primary text-muted-foreground hover:text-primary-foreground transition-all duration-300 flex items-center justify-center hover:scale-110"
                    aria-label={`${member.name} ${platform}`}
                  >
                    {getSocialIcon(platform)}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 animate-fade-in" style={{ animationDelay: '0.6s' }}>
          <div className="bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-2xl p-8 border border-border">
            <h3 className="text-2xl font-bold mb-4">
              <span data-editable="cta-title">Want to Join Our Team?</span>
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              <span data-editable="cta-description">
                We're always looking for talented individuals who share our passion for AI and web
                development. Check out our open positions and help us shape the future of website
                creation.
              </span>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/25">
                <span data-editable="cta-primary">View Open Positions</span>
              </button>
              <button className="px-6 py-3 bg-secondary text-secondary-foreground rounded-lg font-medium hover:bg-secondary/80 transition-all duration-300 hover:scale-105">
                <span data-editable="cta-secondary">Learn About Our Culture</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }
      `}</style>
    </section>
  );
}
