'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  AI_BUSINESS_BUILDER_PROGRAMME,
  AcademyPhase,
  DEPARTMENTS,
  DifficultyLevel,
  REAL_BRANDS,
  THREE_JOURNEYS,
  getAllTutorials,
  getPriorityLaunchTutorials,
} from '@/lib/learning-academy-data';
import MasterPromptStudio from './master-prompt-studio';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  ArrowRight,
  CheckCircle2,
  Search,
} from 'lucide-react';

import academyHeroImg from '@/assets/images/learning_academy_hero_1797581212848.jpg';
import bellaCultImg from '@/assets/images/brand_bella_cult_1797581215054.jpg';
import carmenCandleImg from '@/assets/images/brand_carmen_candle_1797581214233.jpg';
import essenoraSkincareImg from '@/assets/images/brand_essenora_skincare_1797581213512.jpg';

const STORAGE_KEY = 'schw_academy_completed_tutorials';

const BRAND_CARD_IMAGES: Record<string, typeof bellaCultImg> = {
  'bella-cult': bellaCultImg,
  carmen: carmenCandleImg,
  essenora: essenoraSkincareImg,
};

export default function LearningAcademyClient() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedJourney, setSelectedJourney] = useState<'all' | 'career' | 'business' | 'independent'>('all');
  const [selectedPhase, setSelectedPhase] = useState<'all' | AcademyPhase>('all');
  const [selectedDeptId, setSelectedDeptId] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<'all' | DifficultyLevel>('all');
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

    const syncFromHash = () => {
      if (typeof window === 'undefined') return;
      const hash = window.location.hash;
      if (hash.startsWith('#dept-')) {
        const deptId = hash.slice('#dept-'.length);
        if (DEPARTMENTS.some((d) => d.id === deptId)) {
          setSelectedDeptId(deptId);
          setSelectedPhase('all');
          setSelectedJourney('all');
          setSelectedDifficulty('all');
          setSearchQuery('');
        }
      }
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const totalTutorials = useMemo(() => getAllTutorials().length, []);
  const priorityTutorials = useMemo(() => getPriorityLaunchTutorials(), []);

  const filteredDepartments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return DEPARTMENTS.filter((dept) => {
      if (selectedJourney !== 'all' && !dept.journeyIds.includes(selectedJourney)) return false;
      if (selectedPhase !== 'all' && dept.phase !== selectedPhase) return false;
      if (selectedDeptId !== 'all' && dept.id !== selectedDeptId) return false;
      return true;
    })
      .map((dept) => {
        const matchingTutorials = dept.tutorials.filter((tut) => {
          if (selectedDifficulty !== 'all' && tut.difficulty !== selectedDifficulty) return false;
          if (!q) return true;
          return (
            tut.title.toLowerCase().includes(q) ||
            tut.id.toLowerCase().includes(q) ||
            dept.title.toLowerCase().includes(q) ||
            dept.purpose.toLowerCase().includes(q) ||
            dept.practicalSummary.toLowerCase().includes(q)
          );
        });
        return { ...dept, tutorials: matchingTutorials };
      })
      .filter((dept) => dept.tutorials.length > 0);
  }, [searchQuery, selectedJourney, selectedPhase, selectedDeptId, selectedDifficulty]);

  const matchingTutorialCount = useMemo(
    () => filteredDepartments.reduce((sum, d) => sum + d.tutorials.length, 0),
    [filteredDepartments]
  );

  const activeJourneyObj = useMemo(
    () => THREE_JOURNEYS.find((j) => j.id === selectedJourney) || null,
    [selectedJourney]
  );

  const openDepartment = (deptId: string) => {
    setSelectedDeptId(deptId);
    setSelectedPhase('all');
    setSelectedJourney('all');
    setSelectedDifficulty('all');
    setSearchQuery('');
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `#dept-${deptId}`);
      requestAnimationFrame(() => {
        document.getElementById('department-results')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedJourney('all');
    setSelectedPhase('all');
    setSelectedDeptId('all');
    setSelectedDifficulty('all');
    if (typeof window !== 'undefined' && window.location.hash.startsWith('#dept-')) {
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
    }
  };

  const hasActiveFilters =
    Boolean(searchQuery) ||
    selectedJourney !== 'all' ||
    selectedPhase !== 'all' ||
    selectedDeptId !== 'all' ||
    selectedDifficulty !== 'all';

  return (
    <div className="bg-[#FCFAF8] text-foreground">
      {/* HERO SECTION */}
      <section className="border-b border-border/60 bg-gradient-to-b from-secondary/50 via-[#FCFAF8] to-[#FCFAF8]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
                SheCodesHerWay Learning Academy · {DEPARTMENTS.length} Outcome-Aligned Departments
              </p>
              <h1 className="font-headline text-4xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight text-foreground leading-[1.1] max-w-2xl">
                From Learning to Employment, Entrepreneurship &amp; Leadership.
              </h1>
              <p className="mt-5 text-xl text-foreground/80 leading-relaxed max-w-xl">
                Explore {totalTutorials} hands-on tutorials organized around women’s real goals—career
                readiness, independent freelancing, AI literacy, graphic design, startup building,
                branding, finance, and global leadership.
              </p>

              {/* Search Bar */}
              <div className="mt-7 max-w-xl">
                <div className="relative">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search skill, tool, or ID (e.g. Resume, Interview, AI, Canva, Startup, TECH01)..."
                    aria-label="Search tutorials and courses"
                    className="pl-10 h-12 bg-white border-border text-sm shadow-sm"
                  />
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground tabular-nums">
                  <span>{DEPARTMENTS.length} Departments</span>
                  <span aria-hidden="true">·</span>
                  <span>{totalTutorials} Practical Tutorials</span>
                  <span aria-hidden="true">·</span>
                  <span>4 Learning Phases</span>
                  <span aria-hidden="true">·</span>
                  <span>{completedIds.length} Completed</span>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Button asChild size="lg" className="rounded-full px-7 whitespace-nowrap">
                  <a href="#tutorial-catalogue">
                    Explore {DEPARTMENTS.length} Departments
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="rounded-full px-6 bg-white whitespace-nowrap"
                >
                  <Link href="/entrepreneur-path">Open Entrepreneur Path</Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6 flex">
              <div className="relative w-full min-h-[280px] lg:min-h-[400px] rounded-2xl overflow-hidden border border-border shadow-sm bg-secondary/30">
                <Image
                  src={academyHeroImg}
                  alt="Women collaborating on laptops and study notebooks in the SheCodesHerWay Learning Academy"
                  fill
                  priority
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/85 mb-1">
                    4-Phase Structured Progression
                  </p>
                  <p className="font-headline text-xl sm:text-2xl font-bold">
                    Foundation · Career &amp; Independent Work · Business Building · Advanced Growth
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* THREE PRIMARY OUTCOMES */}
        <section id="primary-outcomes" className="py-16 border-b border-border/60">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">
                Built Around Women’s Real Outcomes
              </p>
              <h2 className="font-headline text-3xl sm:text-4xl font-bold text-foreground">
                Three Primary Goals of SheCodesHerWay
              </h2>
              <p className="text-lg sm:text-xl text-muted-foreground mt-2 leading-relaxed">
                Every tutorial across our 10 departments serves one or more of these three outcomes:
                preparing women for organisations, launching independent businesses, and building lasting financial and leadership independence.
              </p>
            </div>
            {selectedJourney !== 'all' && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedJourney('all')}
                className="bg-white self-start md:self-auto"
              >
                Show All Outcomes
              </Button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {THREE_JOURNEYS.map((journey) => {
              const isSelected = selectedJourney === journey.id;
              return (
                <div
                  key={journey.id}
                  className={`rounded-2xl border p-6 sm:p-7 transition-colors flex flex-col justify-between bg-white ${
                    isSelected
                      ? 'border-primary ring-1 ring-primary'
                      : 'border-border hover:border-primary/40'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
                      <span className="font-mono font-semibold text-primary">
                        Journey {journey.number}
                      </span>
                      <span>{journey.pillarLabel}</span>
                    </div>
                    <h3 className="font-headline text-2xl font-bold text-foreground mb-2">
                      {journey.title}
                    </h3>
                    <p className="text-[17px] font-medium text-primary mb-3 leading-snug">{journey.subtitle}</p>
                    <p className="text-[17px] sm:text-lg text-muted-foreground leading-relaxed mb-5">
                      {journey.description}
                    </p>
                    <ul className="space-y-2 mb-6 border-t border-border/60 pt-4">
                      {journey.outcomes.map((outcome) => (
                        <li
                          key={outcome}
                          className="text-base text-foreground/80 flex items-start gap-2"
                        >
                          <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-1" />
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col gap-2 pt-2">
                    <Button
                      variant={isSelected ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => {
                        setSelectedJourney(isSelected ? 'all' : journey.id);
                        document
                          .getElementById('tutorial-catalogue')
                          ?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="w-full"
                    >
                      {isSelected ? 'Filtering Catalogue ✓' : `Filter ${journey.title} Departments`}
                    </Button>
                    {journey.id === 'business' && (
                      <Button asChild variant="ghost" size="sm" className="w-full text-primary hover:text-primary">
                        <Link href="/entrepreneur-path">
                          Open Dedicated Entrepreneur Path
                          <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                        </Link>
                      </Button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {activeJourneyObj && (
            <div className="mt-6 p-5 rounded-xl bg-secondary/40 border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-sm font-bold text-foreground">
                  Starter Tutorials for {activeJourneyObj.title}:
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Recommended first steps you can begin right now.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {activeJourneyObj.starterTutorialIds.map((tid) => (
                  <Button key={tid} asChild variant="outline" size="sm" className="bg-white">
                    <Link href={`/learning-academy/tutorial/${tid}`}>{tid}</Link>
                  </Button>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* FLAGSHIP SIGNATURE PROGRAMME: AI BUSINESS BUILDER */}
        <section id="ai-business-builder" className="py-16 border-b border-border/60 scroll-mt-24">
          <div className="rounded-3xl border border-primary/25 bg-gradient-to-br from-[#F7E8EA]/55 via-white to-[#5C9E7E]/12 p-7 sm:p-10 shadow-sm">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-border/70">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">
                  {AI_BUSINESS_BUILDER_PROGRAMME.eyebrow} · {AI_BUSINESS_BUILDER_PROGRAMME.connectedDepartmentsLabel}
                </p>
                <h2 className="font-headline text-3xl sm:text-4xl font-bold text-foreground">
                  {AI_BUSINESS_BUILDER_PROGRAMME.title} — {AI_BUSINESS_BUILDER_PROGRAMME.subtitle}
                </h2>
                <p className="text-lg sm:text-xl text-foreground/80 mt-3 leading-relaxed">
                  {AI_BUSINESS_BUILDER_PROGRAMME.description}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Button asChild className="rounded-full px-6 whitespace-nowrap">
                  <Link href="/entrepreneur-path">
                    Open Entrepreneur Path
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  className="rounded-full bg-white whitespace-nowrap"
                  onClick={() => openDepartment('entrepreneurship-startups')}
                >
                  Browse Startup Modules
                </Button>
              </div>
            </div>

            <div className="mt-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">
                9 Tangible Programme Deliverables &amp; Connected Academy Modules
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {AI_BUSINESS_BUILDER_PROGRAMME.deliverables.map((item, idx) => (
                  <Link
                    key={item.title}
                    href={`/learning-academy/tutorial/${item.tutorialId}`}
                    className="group rounded-xl border border-border/80 bg-white/90 p-5 hover:border-primary/50 hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground mb-2">
                        <span className="font-mono font-bold text-primary tabular-nums">
                          {String(idx + 1).padStart(2, '0')} · {item.tutorialId}
                        </span>
                        <span className="truncate">{item.departmentRef}</span>
                      </div>
                      <h3 className="font-headline text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-base text-muted-foreground mt-1.5 leading-relaxed">
                        {item.summary}
                      </p>
                    </div>
                    <div className="mt-3 pt-2.5 border-t border-border/50 flex items-center justify-between text-xs font-semibold text-primary">
                      <span>Open Linked Tutorial</span>
                      <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* PART 7: FIRST 10 TUTORIALS TO PUBLISH (LAUNCH COLLECTION) */}
        <section className="py-16 border-b border-border/60">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">
                Priority Launch Collection
              </p>
              <h2 className="font-headline text-3xl sm:text-4xl font-bold text-foreground">
                Start With Our First 10 Vibe Coding &amp; Prototype Tutorials
              </h2>
              <p className="text-lg sm:text-xl text-muted-foreground mt-2 leading-relaxed">
                A practical launch path covering vibe coding, startup user flows, Google AI Studio,
                Lovable, Bolt.new, v0, GitHub versioning, debugging, and live deployment.
              </p>
            </div>
          </div>

          <div className="bg-white border border-border rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-border bg-muted/30 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    <th className="py-3.5 px-4 w-20">Priority</th>
                    <th className="py-3.5 px-4 w-28">ID</th>
                    <th className="py-3.5 px-4">Tutorial</th>
                    <th className="py-3.5 px-4">Why First?</th>
                    <th className="py-3.5 px-4 w-32">Est. Time</th>
                    <th className="py-3.5 px-4 text-right w-36">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-sm">
                  {priorityTutorials.map((tut) => {
                    const isDone = completedIds.includes(tut.id);
                    return (
                      <tr key={tut.id} className="hover:bg-muted/20 transition-colors">
                        <td className="py-3.5 px-4 font-mono tabular-nums text-xs font-bold text-primary">
                          {String(tut.priorityRank).padStart(2, '0')}
                        </td>
                        <td className="py-3.5 px-4 font-mono text-xs text-muted-foreground">
                          {tut.id}
                        </td>
                        <td className="py-3.5 px-4 font-semibold text-foreground">
                          <Link
                            href={`/learning-academy/tutorial/${tut.id}`}
                            className="hover:text-primary transition-colors flex items-center gap-2"
                          >
                            <span>{tut.title}</span>
                            {isDone && (
                              <CheckCircle2
                                className="h-4 w-4 text-primary shrink-0"
                                aria-label="Completed"
                              />
                            )}
                          </Link>
                        </td>
                        <td className="py-3.5 px-4 text-muted-foreground">{tut.whyFirst}</td>
                        <td className="py-3.5 px-4 text-xs text-muted-foreground tabular-nums whitespace-nowrap">
                          {tut.estimatedTime}
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <Button asChild size="sm" variant="outline" className="whitespace-nowrap">
                            <Link href={`/learning-academy/tutorial/${tut.id}`}>
                              Open Lesson
                            </Link>
                          </Button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* COMPLETE DEPARTMENT & TUTORIAL CATALOGUE */}
        <section id="tutorial-catalogue" className="py-16 border-b border-border/60">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">
                Complete Department Curriculum
              </p>
              <h2 className="font-headline text-3xl sm:text-4xl font-bold text-foreground">
                Departments &amp; Tutorial Catalogue
              </h2>
              <p className="text-lg text-muted-foreground mt-2 leading-relaxed">
                Showing{' '}
                <span className="font-semibold text-foreground tabular-nums">
                  {matchingTutorialCount}
                </span>{' '}
                tutorials across{' '}
                <span className="font-semibold text-foreground tabular-nums">
                  {filteredDepartments.length}
                </span>{' '}
                departments.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select
                value={selectedPhase}
                onChange={(e) => setSelectedPhase(e.target.value as 'all' | AcademyPhase)}
                aria-label="Filter by phase"
                className="h-9 px-3 rounded-md border border-border bg-white text-xs font-medium text-foreground"
              >
                <option value="all">All Phases (4)</option>
                <option value="Phase 1 – Foundation">Phase 1 – Foundation</option>
                <option value="Phase 2 – Career & Independent Work">Phase 2 – Career &amp; Independent Work</option>
                <option value="Phase 3 – Entrepreneurship & Business Building">Phase 3 – Entrepreneurship &amp; Business Building</option>
                <option value="Phase 4 – Advanced Growth">Phase 4 – Advanced Growth</option>
              </select>

              <select
                value={selectedDeptId}
                onChange={(e) => setSelectedDeptId(e.target.value)}
                aria-label="Filter by department"
                className="h-9 px-3 rounded-md border border-border bg-white text-xs font-medium text-foreground max-w-[230px]"
              >
                <option value="all">All Departments ({DEPARTMENTS.length})</option>
                {DEPARTMENTS.map((dept) => (
                  <option key={dept.id} value={dept.id}>
                    Dept {dept.number}: {dept.shortName}
                  </option>
                ))}
              </select>

              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value as 'all' | DifficultyLevel)}
                aria-label="Filter by difficulty"
                className="h-9 px-3 rounded-md border border-border bg-white text-xs font-medium text-foreground"
              >
                <option value="all">All Levels</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>

              {hasActiveFilters && (
                <Button variant="ghost" size="sm" onClick={resetFilters} className="text-xs">
                  Reset Filters
                </Button>
              )}
            </div>
          </div>

          {/* Department Quick Directory */}
          <div className="relative mb-14 rounded-3xl p-4 sm:p-6 bg-gradient-to-br from-[#F7E8EA]/55 via-[#FCFAF8] to-[#5C9E7E]/15 border border-white/70">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {DEPARTMENTS.map((dept) => {
                const isDeptActive = selectedDeptId === dept.id;
                return (
                  <a
                    key={dept.id}
                    href={`#dept-${dept.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      openDepartment(dept.id);
                    }}
                    className={`group relative overflow-hidden rounded-2xl border backdrop-blur-xl p-6 sm:p-7 transition-all duration-300 flex flex-col justify-between min-h-[185px] ${
                      isDeptActive
                        ? 'border-primary/70 ring-2 ring-primary/35 bg-white/85 -translate-y-0.5 shadow-[0_18px_46px_-6px_rgba(92,158,126,0.36),0_10px_26px_-4px_rgba(232,138,165,0.28),inset_0_1px_2px_rgba(255,255,255,1)]'
                        : 'border-white/85 ring-1 ring-primary/15 bg-white/65 shadow-[0_10px_34px_-6px_rgba(92,158,126,0.22),0_4px_18px_-4px_rgba(232,138,165,0.18),inset_0_1px_1px_rgba(255,255,255,0.95)] hover:-translate-y-1 hover:bg-white/80 hover:ring-primary/35 hover:shadow-[0_18px_46px_-6px_rgba(92,158,126,0.36),0_10px_26px_-4px_rgba(232,138,165,0.28),inset_0_1px_2px_rgba(255,255,255,1)]'
                    }`}
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-gradient-to-br from-white/80 via-[#F7E8EA]/45 to-transparent blur-xl opacity-75 group-hover:opacity-100 transition-opacity"
                    />
                    <div className="relative">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground mb-3">
                        <span className="font-mono font-bold text-primary tracking-wide uppercase">
                          Department {dept.number} · {dept.phase}
                        </span>
                        <span className="tabular-nums font-semibold text-foreground/75">
                          {dept.tutorials.length} lessons
                        </span>
                      </div>
                      <h3 className="font-headline text-xl sm:text-2xl font-bold text-foreground group-hover:text-primary transition-colors leading-snug">
                        {dept.title}
                      </h3>
                      <p className="mt-2.5 text-[17px] sm:text-lg text-foreground/75 leading-relaxed line-clamp-2">
                        {dept.purpose}
                      </p>
                      {dept.learningOutcomes[0] && (
                        <p className="mt-2 text-base text-muted-foreground line-clamp-1">
                          Outcome: {dept.learningOutcomes[0]}
                        </p>
                      )}
                    </div>
                    <div className="relative mt-5 pt-3 border-t border-white/70 flex items-center justify-between text-sm font-semibold text-primary">
                      <span>{dept.badgeNote || dept.shortName}</span>
                      <span className="inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                        Explore
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Department Sections */}
          <div id="department-results" className="scroll-mt-24">
            {selectedDeptId !== 'all' && filteredDepartments.length === 1 && (
              <div className="mb-6 rounded-2xl border border-primary/25 bg-white/85 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm">
                <p className="text-sm sm:text-base font-medium text-foreground">
                  Showing{' '}
                  <span className="font-semibold text-primary">
                    Department {filteredDepartments[0].number}: {filteredDepartments[0].title}
                  </span>{' '}
                  ({filteredDepartments[0].tutorials.length} lessons)
                </p>
                <Button variant="outline" size="sm" onClick={resetFilters} className="bg-white self-start sm:self-auto">
                  View All {DEPARTMENTS.length} Departments
                </Button>
              </div>
            )}

            {filteredDepartments.length > 0 ? (
              <div className="space-y-10">
                {filteredDepartments.map((dept) => (
                  <div
                    key={dept.id}
                    id={`dept-${dept.id}`}
                    className="bg-white border border-border rounded-2xl overflow-hidden scroll-mt-24"
                  >
                  {/* Department Header */}
                  <div className="p-6 sm:p-8 border-b border-border bg-secondary/20">
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground mb-2">
                          <span className="font-mono font-bold text-primary">
                            Department {dept.number}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{dept.phase}</span>
                          {dept.badgeNote && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="font-semibold text-foreground">{dept.badgeNote}</span>
                            </>
                          )}
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{dept.tutorials.length} tutorials</span>
                        </div>
                        <h3 className="font-headline text-2xl sm:text-3xl font-bold text-foreground">
                          {dept.title}
                        </h3>
                        <p className="text-lg sm:text-xl text-muted-foreground mt-2 max-w-3xl leading-relaxed">
                          <span className="font-semibold text-foreground">Purpose:</span>{' '}
                          {dept.purpose}
                        </p>
                      </div>
                    </div>
                    {dept.learningOutcomes && dept.learningOutcomes.length > 0 && (
                      <div className="mt-4 pt-4 border-t border-border/60">
                        <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-2">
                          Key Learning Outcomes
                        </p>
                        <ul className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-base text-foreground/85">
                          {dept.learningOutcomes.map((outcome) => (
                            <li key={outcome} className="flex items-start gap-2">
                              <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-1" />
                              <span>{outcome}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    <p className="mt-4 pt-4 border-t border-border/60 text-base sm:text-lg text-foreground/80 leading-relaxed">
                      <span className="font-semibold text-primary">{dept.practicalLabel}:</span>{' '}
                      {dept.practicalSummary}
                    </p>
                  </div>

                  {/* Tutorials Table */}
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-border text-[11px] uppercase tracking-wider text-muted-foreground bg-muted/20">
                          <th className="py-2.5 px-6 w-28">Tutorial ID</th>
                          <th className="py-2.5 px-4">Tutorial Title</th>
                          <th className="py-2.5 px-4 w-32">Level</th>
                          <th className="py-2.5 px-4 w-28">Time</th>
                          <th className="py-2.5 px-6 text-right w-36">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border/70 text-sm">
                        {dept.tutorials.map((tut) => {
                          const isDone = completedIds.includes(tut.id);
                          return (
                            <tr key={tut.id} className="hover:bg-muted/20 transition-colors">
                              <td className="py-3 px-6 font-mono text-xs font-semibold text-primary whitespace-nowrap">
                                {tut.id}
                              </td>
                              <td className="py-3 px-4 font-medium text-foreground">
                                <Link
                                  href={`/learning-academy/tutorial/${tut.id}`}
                                  className="hover:text-primary transition-colors inline-flex items-center gap-2"
                                >
                                  <span>{tut.title}</span>
                                  {isDone && (
                                    <CheckCircle2
                                      className="h-4 w-4 text-primary shrink-0"
                                      aria-label="Completed"
                                    />
                                  )}
                                </Link>
                              </td>
                              <td className="py-3 px-4 text-xs text-muted-foreground whitespace-nowrap">
                                {tut.difficulty}
                              </td>
                              <td className="py-3 px-4 text-xs text-muted-foreground tabular-nums whitespace-nowrap">
                                {tut.estimatedTime}
                              </td>
                              <td className="py-3 px-6 text-right">
                                <Link
                                  href={`/learning-academy/tutorial/${tut.id}`}
                                  className="inline-flex items-center text-xs font-semibold text-primary hover:underline whitespace-nowrap"
                                >
                                  Start Lesson
                                  <ArrowRight className="ml-1 h-3.5 w-3.5" />
                                </Link>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
              </div>
            ) : (
              <div className="bg-white border border-dashed border-border rounded-2xl p-12 text-center">
                <p className="text-base text-muted-foreground mb-4">
                  No tutorials matched your current search or filter selection.
                </p>
                <Button variant="outline" onClick={resetFilters}>
                  Clear All Filters
                </Button>
              </div>
            )}
          </div>
        </section>

        {/* LEARN THROUGH REAL BRANDS */}
        <section id="real-brands" className="py-16 border-b border-border/60 scroll-mt-24">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">
              Applied Case Studies
            </p>
            <h2 className="font-headline text-3xl sm:text-4xl font-bold text-foreground">
              Learn Through Real Brands
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground mt-2 leading-relaxed">
              Study how real editorial, home fragrance, and botanical skincare brands move from
              initial concept to design, compliance, and launch.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REAL_BRANDS.map((brandItem) => {
              const cardImg = BRAND_CARD_IMAGES[brandItem.id];
              return (
                <div
                  key={brandItem.id}
                  className="bg-white border border-border rounded-2xl overflow-hidden flex flex-col justify-between hover:border-primary/40 transition-colors"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full bg-secondary/30 border-b border-border">
                      {cardImg && (
                        <Image
                          src={cardImg}
                          alt={`${brandItem.name} — ${brandItem.tagline}`}
                          fill
                          className="object-cover"
                        />
                      )}
                    </div>
                    <div className="p-6">
                      <p className="text-xs font-medium text-muted-foreground mb-1">
                        {brandItem.category}
                      </p>
                      <h3 className="font-headline text-2xl font-bold text-foreground">
                        {brandItem.name}
                      </h3>
                      <p className="text-base font-semibold text-primary mt-0.5">
                        {brandItem.tagline}
                      </p>
                      <p className="text-[17px] sm:text-lg text-muted-foreground mt-3 leading-relaxed">
                        {brandItem.summary}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6">
                    <Button asChild variant="outline" className="w-full">
                      <Link href={`/learning-academy/brands/${brandItem.id}`}>
                        Open Case Study
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* PART 3, 4 & 8: EDUCATIONAL STANDARD, PHASES, PIPELINE & MASTER PROMPT STUDIO */}
        <MasterPromptStudio />
      </div>
    </div>
  );
}
