'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, CheckCircle2, Layers } from 'lucide-react';
import { Button } from '@/components/ui/button';
import entrepreneurHeroImg from '@/assets/images/entrepreneur_path_hero_1797586586548.jpg';

const STORAGE_KEY = 'schw_academy_completed_tutorials';

interface PathModule {
  id: string;
  title: string;
  tutorialId: string;
  departmentLabel: string;
  outcome: string;
}

interface EntrepreneurStage {
  stageNumber: string;
  id: string;
  title: string;
  summary: string;
  deliverable: string;
  modules: PathModule[];
}

const ENTREPRENEUR_STAGES: EntrepreneurStage[] = [
  {
    stageNumber: '01',
    id: 'stage-01',
    title: 'Discover Your Entrepreneurial Potential',
    summary:
      'Build an ownership mindset, identify your strongest skills, and spot everyday problems worth turning into viable businesses.',
    deliverable: 'Founder strengths map & problem-opportunity shortlist',
    modules: [
      {
        id: 'ep-01-1',
        title: 'Introduction to Entrepreneurship',
        tutorialId: 'ENT01',
        departmentLabel: 'Dept 06 · Entrepreneurship',
        outcome: 'Understand how modern women-led ventures start lean and grow sustainably.',
      },
      {
        id: 'ep-01-2',
        title: 'Entrepreneurial Mindset',
        tutorialId: 'PERS02',
        departmentLabel: 'Dept 01 · Personality & Communication',
        outcome: 'Build decision confidence, calculated risk habits, and resilience.',
      },
      {
        id: 'ep-01-3',
        title: 'Identifying Your Strengths and Skills',
        tutorialId: 'PERS01',
        departmentLabel: 'Dept 01 · Personality & Communication',
        outcome: 'Audit your natural abilities, industry knowledge, and founder fit.',
      },
      {
        id: 'ep-01-4',
        title: 'Discovering Business Opportunities',
        tutorialId: 'ENT03',
        departmentLabel: 'Dept 06 · Entrepreneurship',
        outcome: 'Evaluate market demand, urgency, and recurring revenue potential.',
      },
      {
        id: 'ep-01-5',
        title: 'Finding Problems Worth Solving',
        tutorialId: 'ENT02',
        departmentLabel: 'Dept 06 · Entrepreneurship',
        outcome: 'Pinpoint genuine buyer pain points in underserved everyday markets.',
      },
    ],
  },
  {
    stageNumber: '02',
    id: 'stage-02',
    title: 'Idea Development & Validation',
    summary:
      'Move beyond assumptions by researching target buyers, mapping competitors, and validating real demand before spending capital.',
    deliverable: 'Customer discovery summary & validated idea brief',
    modules: [
      {
        id: 'ep-02-1',
        title: 'Generating Business Ideas',
        tutorialId: 'ENT03',
        departmentLabel: 'Dept 06 · Entrepreneurship',
        outcome: 'Brainstorm practical business concepts grounded in skills and demand.',
      },
      {
        id: 'ep-02-2',
        title: 'Identifying Target Customers',
        tutorialId: 'ENT05',
        departmentLabel: 'Dept 06 · Entrepreneurship',
        outcome: 'Define an Ideal Customer Profile with clear behaviors and triggers.',
      },
      {
        id: 'ep-02-3',
        title: 'Market Research',
        tutorialId: 'ENT04',
        departmentLabel: 'Dept 06 · Entrepreneurship',
        outcome: 'Conduct structured research and discovery interviews that reveal truth.',
      },
      {
        id: 'ep-02-4',
        title: 'Competitor Analysis',
        tutorialId: 'ENT06',
        departmentLabel: 'Dept 06 · Entrepreneurship',
        outcome: 'Benchmark existing solutions and carve out a clear, defensible niche.',
      },
      {
        id: 'ep-02-5',
        title: 'Validating Your Business Idea',
        tutorialId: 'ENT09',
        departmentLabel: 'Dept 06 · Entrepreneurship',
        outcome: 'Run low-cost smoke tests, pre-orders, and waitlists to verify demand.',
      },
      {
        id: 'ep-02-6',
        title: 'Understanding Customer Needs',
        tutorialId: 'MKT04',
        departmentLabel: 'Dept 07 · Branding & Marketing',
        outcome: 'Map how buyers evaluate value from awareness through repeat purchase.',
      },
    ],
  },
  {
    stageNumber: '03',
    id: 'stage-03',
    title: 'Business Planning & Strategy',
    summary:
      'Turn validated insights into a coherent business model, sharp value proposition, profitable pricing, and clear operational goals.',
    deliverable: 'One-page Business Model Canvas & strategic launch plan',
    modules: [
      {
        id: 'ep-03-1',
        title: 'Creating a Business Model',
        tutorialId: 'ENT08',
        departmentLabel: 'Dept 06 · Entrepreneurship',
        outcome: 'Choose the right revenue engine across services, products, or subscriptions.',
      },
      {
        id: 'ep-03-2',
        title: 'Business Model Canvas',
        tutorialId: 'ENT07',
        departmentLabel: 'Dept 06 · Entrepreneurship',
        outcome: 'Map all 9 strategic pillars of your business on a single clear page.',
      },
      {
        id: 'ep-03-3',
        title: 'Developing a Business Plan',
        tutorialId: 'ENT20',
        departmentLabel: 'Dept 06 · Entrepreneurship',
        outcome: 'Synthesize market, operations, and 90-day milestones into an actionable plan.',
      },
      {
        id: 'ep-03-4',
        title: 'Defining Your Value Proposition',
        tutorialId: 'ENT05',
        departmentLabel: 'Dept 06 · Entrepreneurship',
        outcome: 'Articulate why buyers choose your offer clearly in one compelling sentence.',
      },
      {
        id: 'ep-03-5',
        title: 'Pricing Your Products and Services',
        tutorialId: 'ENT11',
        departmentLabel: 'Dept 06 · Entrepreneurship',
        outcome: 'Set confident prices anchored in customer value and healthy margins.',
      },
      {
        id: 'ep-03-6',
        title: 'Setting Business Goals',
        tutorialId: 'ADV11',
        departmentLabel: 'Dept 10 · Leadership & Scaling',
        outcome: 'Track measurable growth KPIs, retention targets, and founder milestones.',
      },
    ],
  },
  {
    stageNumber: '04',
    id: 'stage-04',
    title: 'Finance & Business Fundamentals',
    summary:
      'Master startup budgeting, unit economics, cash flow control, bootstrapping, and essential legal/compliance foundations.',
    deliverable: 'Startup budget tracker, margin calculator & compliance checklist',
    modules: [
      {
        id: 'ep-04-1',
        title: 'Financial Literacy for Entrepreneurs',
        tutorialId: 'FIN01',
        departmentLabel: 'Dept 09 · Business Finance',
        outcome: 'Build personal and business financial fluency without intimidation.',
      },
      {
        id: 'ep-04-2',
        title: 'Startup Budgeting',
        tutorialId: 'FIN02',
        departmentLabel: 'Dept 09 · Business Finance',
        outcome: 'Plan fixed costs, startup runway, and disciplined personal safety buffers.',
      },
      {
        id: 'ep-04-3',
        title: 'Understanding Revenue and Profit',
        tutorialId: 'FIN06',
        departmentLabel: 'Dept 09 · Business Finance',
        outcome: 'Separate top-line revenue from COGS, gross margin, and net profit.',
      },
      {
        id: 'ep-04-4',
        title: 'Cash Flow Management',
        tutorialId: 'FIN08',
        departmentLabel: 'Dept 09 · Business Finance',
        outcome: 'Keep cash positive through smart payment milestones and expense timing.',
      },
      {
        id: 'ep-04-5',
        title: 'Funding and Bootstrapping',
        tutorialId: 'ENT12',
        departmentLabel: 'Dept 06 · Entrepreneurship',
        outcome: 'Start lean from home and evaluate grants, accelerators, or outside capital.',
      },
      {
        id: 'ep-04-6',
        title: 'Introduction to Business Compliance',
        tutorialId: 'ENT14',
        departmentLabel: 'Dept 06 · Entrepreneurship',
        outcome: 'Navigate business registrations, tax basics, and brand protection cleanly.',
      },
    ],
  },
  {
    stageNumber: '05',
    id: 'stage-05',
    title: 'Branding, Marketing & Sales',
    summary:
      'Craft an unmistakable brand identity, launch your website, build organic and content channels, and win loyal paying customers.',
    deliverable: 'Brand kit, business website & customer acquisition engine',
    modules: [
      {
        id: 'ep-05-1',
        title: 'Creating Your Brand Identity',
        tutorialId: 'MKT03',
        departmentLabel: 'Dept 07 · Branding & Marketing',
        outcome: 'Design a cohesive palette, typography pairing, logo direction, and lookbook.',
      },
      {
        id: 'ep-05-2',
        title: 'Building a Business Website',
        tutorialId: 'TECH08',
        departmentLabel: 'Dept 08 · Build & Create',
        outcome: 'Launch a high-converting business website and lead capture page.',
      },
      {
        id: 'ep-05-3',
        title: 'Social Media Marketing',
        tutorialId: 'MKT05',
        departmentLabel: 'Dept 07 · Branding & Marketing',
        outcome: 'Grow organic visibility across Instagram, LinkedIn, and Pinterest.',
      },
      {
        id: 'ep-05-4',
        title: 'Content Marketing',
        tutorialId: 'CRE02',
        departmentLabel: 'Dept 07 · Branding & Marketing',
        outcome: 'Publish story-driven blogs, carousels, and short videos that build trust.',
      },
      {
        id: 'ep-05-5',
        title: 'Digital Marketing Fundamentals',
        tutorialId: 'MKT07',
        departmentLabel: 'Dept 07 · Branding & Marketing',
        outcome: 'Write persuasive benefit-first landing copy, SEO pages, and email funnels.',
      },
      {
        id: 'ep-05-6',
        title: 'Customer Acquisition',
        tutorialId: 'ENT16',
        departmentLabel: 'Dept 06 · Entrepreneurship',
        outcome: 'Win your first 10–100 paying customers systematically through outreach and proof.',
      },
      {
        id: 'ep-05-7',
        title: 'Sales and Customer Relationships',
        tutorialId: 'MKT10',
        departmentLabel: 'Dept 07 · Branding & Marketing',
        outcome: 'Turn WhatsApp, DMs, and onboarding into loyal repeat-buyer relationships.',
      },
    ],
  },
  {
    stageNumber: '06',
    id: 'stage-06',
    title: 'AI-Powered Entrepreneurship',
    summary:
      'Leverage Gemini, ChatGPT, no-code platforms, and intelligent automation to research faster, run lean operations, and build AI-enabled products.',
    deliverable: 'AI research workflow, automated business stack & live AI product MVP',
    modules: [
      {
        id: 'ep-06-1',
        title: 'Introduction to AI for Entrepreneurs',
        tutorialId: 'AI01',
        departmentLabel: 'Dept 02 · AI & Emerging Tech',
        outcome: 'Understand modern AI capabilities and high-leverage founder use cases.',
      },
      {
        id: 'ep-06-2',
        title: 'Using ChatGPT and Gemini for Business',
        tutorialId: 'AI02',
        departmentLabel: 'Dept 02 · AI & Emerging Tech',
        outcome: 'Choose and prompt top AI partners cleanly for daily startup operations.',
      },
      {
        id: 'ep-06-3',
        title: 'AI-Powered Market Research',
        tutorialId: 'AI04',
        departmentLabel: 'Dept 02 · AI & Emerging Tech',
        outcome: 'Synthesize industry reports, customer interviews, and competitor notes quickly.',
      },
      {
        id: 'ep-06-4',
        title: 'AI for Business Planning',
        tutorialId: 'AI11',
        departmentLabel: 'Dept 02 · AI & Emerging Tech',
        outcome: 'Draft business plans, SOPs, and customer support workflows responsibly.',
      },
      {
        id: 'ep-06-5',
        title: 'AI Content Creation and Marketing',
        tutorialId: 'CRE11',
        departmentLabel: 'Dept 03 · Design & Creative Tools',
        outcome: 'Repurpose brand campaigns ethically while preserving authentic voice.',
      },
      {
        id: 'ep-06-6',
        title: 'No-Code and Low-Code Business Tools',
        tutorialId: 'TECH05',
        departmentLabel: 'Dept 08 · Build & Create',
        outcome: 'Build directories, portals, and internal business apps without engineering bottlenecks.',
      },
      {
        id: 'ep-06-7',
        title: 'AI Automation for Small Businesses',
        tutorialId: 'AI08',
        departmentLabel: 'Dept 02 · AI & Emerging Tech',
        outcome: 'Automate leads, forms, summaries, and workspace tasks with Zapier and Make.',
      },
      {
        id: 'ep-06-8',
        title: 'Building AI-Powered Products and Services',
        tutorialId: 'AI15',
        departmentLabel: 'Dept 02 · AI & Emerging Tech',
        outcome: 'Design and prototype modern AI-enabled tools, micro-products, and services.',
      },
    ],
  },
];

export default function EntrepreneurPathClient() {
  const [activeStageFilter, setActiveStageFilter] = useState<string>('all');
  const [completedIds, setCompletedIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setCompletedIds(parsed);
      }
    } catch {
      // ignore localStorage read errors
    }
  }, []);

  const totalModules = useMemo(
    () => ENTREPRENEUR_STAGES.reduce((acc, s) => acc + s.modules.length, 0),
    []
  );

  const visibleStages = useMemo(() => {
    if (activeStageFilter === 'all') return ENTREPRENEUR_STAGES;
    return ENTREPRENEUR_STAGES.filter((s) => s.id === activeStageFilter);
  }, [activeStageFilter]);

  return (
    <div className="bg-[#FCFAF8] text-foreground">
      {/* 1. HERO SECTION */}
      <section className="border-b border-border/60 bg-gradient-to-b from-secondary/50 via-[#FCFAF8] to-[#FCFAF8]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
                Entrepreneur Path – From Idea to Impact
              </p>
              <h1 className="font-headline text-4xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight text-foreground leading-[1.1] max-w-2xl">
                Your Entrepreneurial Journey Starts Here.
              </h1>
              <p className="mt-4 text-lg sm:text-xl font-semibold text-primary">
                Turn Your Ideas Into Opportunities. Build, Launch and Grow Your Business.
              </p>
              <p className="mt-3 text-xl text-foreground/80 leading-relaxed max-w-xl">
                Discover your potential, develop your business idea and gain the skills to become a
                confident entrepreneur.
              </p>
              <p className="mt-3 text-lg text-muted-foreground leading-relaxed max-w-xl">
                A practical learning journey designed to help women transform their ideas into
                sustainable businesses—covering entrepreneurship fundamentals, business planning,
                financial management, branding, marketing, and AI-powered modern businesses.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground tabular-nums">
                <span>6 Progressive Stages</span>
                <span aria-hidden="true">·</span>
                <span>{totalModules} Practical Modules</span>
                <span aria-hidden="true">·</span>
                <span>Connected to AI Business Builder</span>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Button
                  size="lg"
                  className="rounded-full px-7 whitespace-nowrap"
                  onClick={() => {
                    setActiveStageFilter('stage-01');
                    document
                      .getElementById('learning-modules')
                      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                >
                  Start Your Journey
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="rounded-full px-6 bg-white whitespace-nowrap"
                  onClick={() => {
                    setActiveStageFilter('all');
                    document
                      .getElementById('learning-modules')
                      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                >
                  Explore Learning Modules
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6 flex">
              <div className="relative w-full min-h-[280px] lg:min-h-[420px] rounded-2xl overflow-hidden border border-border shadow-sm bg-secondary/30">
                <Image
                  src={entrepreneurHeroImg}
                  alt="Women entrepreneurs collaborating around laptops, moodboards, and business strategy plans"
                  fill
                  priority
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/85 mb-1">
                    6-Stage Founder Progression
                  </p>
                  <p className="font-headline text-xl sm:text-2xl font-bold">
                    Mindset · Validation · Strategy · Finance · Branding · AI Business Building
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ENTREPRENEURIAL LEARNING PATH */}
      <section id="learning-modules" className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-16 scroll-mt-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">
              Structured 6-Stage Curriculum
            </p>
            <h2 className="font-headline text-3xl sm:text-4xl font-bold text-foreground">
              Entrepreneurial Learning Path
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground mt-2 leading-relaxed">
              Follow each stage sequentially from discovering your strengths to launching an AI-enabled venture.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 p-1 bg-white border border-border rounded-xl self-start lg:self-auto">
            <button
              type="button"
              onClick={() => setActiveStageFilter('all')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                activeStageFilter === 'all'
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              All 6 Stages
            </button>
            {ENTREPRENEUR_STAGES.map((stage) => (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveStageFilter(stage.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap tabular-nums ${
                  activeStageFilter === stage.id
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Stage {stage.stageNumber}
              </button>
            ))}
          </div>
        </div>

        {/* 6 Progressive Stage Blocks */}
        <div className="space-y-8">
          {visibleStages.map((stage) => {
            const completedCount = stage.modules.filter((m) =>
              completedIds.includes(m.tutorialId)
            ).length;

            return (
              <div
                key={stage.id}
                id={stage.id}
                className="rounded-3xl border border-white/85 ring-1 ring-primary/15 bg-white/75 backdrop-blur-xl p-6 sm:p-8 shadow-[0_10px_34px_-6px_rgba(92,158,126,0.16),0_4px_18px_-4px_rgba(232,138,165,0.14)] scroll-mt-24"
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-6 border-b border-border/70">
                  <div className="max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground mb-2">
                      <span className="font-mono font-bold text-primary uppercase tracking-wider">
                        Stage {stage.stageNumber}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{stage.modules.length} Learning Modules</span>
                      {completedCount > 0 && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-primary tabular-nums">
                            {completedCount} completed
                          </span>
                        </>
                      )}
                    </div>
                    <h3 className="font-headline text-2xl sm:text-3xl font-bold text-foreground">
                      {stage.title}
                    </h3>
                    <p className="text-lg sm:text-xl text-muted-foreground mt-2 leading-relaxed">
                      {stage.summary}
                    </p>
                  </div>

                  <div className="shrink-0 md:text-right">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Stage Deliverable
                    </p>
                    <p className="text-base font-semibold text-primary mt-1 max-w-xs">
                      {stage.deliverable}
                    </p>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {stage.modules.map((mod, idx) => {
                    const isDone = completedIds.includes(mod.tutorialId);
                    return (
                      <Link
                        key={mod.id}
                        href={`/learning-academy/tutorial/${mod.tutorialId}`}
                        className="group rounded-2xl border border-border/80 bg-white p-5 hover:border-primary/50 hover:shadow-md transition-all flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground mb-2">
                            <span className="font-mono font-bold text-primary tabular-nums">
                              {stage.stageNumber}.{idx + 1} · {mod.tutorialId}
                            </span>
                            <span className="truncate">{mod.departmentLabel}</span>
                          </div>
                          <h4 className="font-headline text-lg font-bold text-foreground group-hover:text-primary transition-colors flex items-start justify-between gap-2">
                            <span>{mod.title}</span>
                            {isDone && (
                              <CheckCircle2
                                className="h-4 w-4 text-primary shrink-0 mt-1"
                                aria-label="Completed"
                              />
                            )}
                          </h4>
                          <p className="text-base text-muted-foreground mt-2 leading-relaxed">
                            {mod.outcome}
                          </p>
                        </div>

                        <div className="mt-4 pt-3 border-t border-border/60 flex items-center justify-between text-xs font-semibold text-primary">
                          <span>Start Module</span>
                          <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Bridge to AI Business Builder & Full Academy */}
        <div className="mt-14 rounded-3xl border border-primary/25 bg-gradient-to-br from-[#F7E8EA]/55 via-white to-[#5C9E7E]/15 p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2 flex items-center gap-2">
              <Layers className="h-4 w-4" />
              Connected Academy Infrastructure
            </p>
            <h3 className="font-headline text-2xl sm:text-3xl font-bold text-foreground">
              Continue Into AI Business Builder &amp; All 10 Departments
            </h3>
            <p className="text-lg sm:text-xl text-muted-foreground mt-2 leading-relaxed">
              Ready to assemble your full Business Opportunity Report, Brand Identity, Website Prototype, and Launch Plan? Explore the full Learning Academy catalogue.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Button asChild size="lg" className="rounded-full px-6 whitespace-nowrap">
              <Link href="/learning-academy#ai-business-builder">
                View AI Business Builder
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-full bg-white whitespace-nowrap">
              <Link href="/learning-academy#tutorial-catalogue">Browse All 10 Departments</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
