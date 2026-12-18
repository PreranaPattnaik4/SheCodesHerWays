'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ACADEMY_PHASES,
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

const BRAND_IMAGES: Record<string, typeof bellaCultImg> = {
  'bella-cult': bellaCultImg,
  carmen: carmenCandleImg,
  essenora: essenoraSkincareImg,
};

const STORAGE_KEY = 'schw_academy_completed_tutorials';

export default function LearningAcademyClient() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedJourney, setSelectedJourney] = useState<'all' | 'career' | 'business' | 'independent'>('all');
  const [selectedDept, setSelectedDept] = useState<string>('all');
  const [selectedPhase, setSelectedPhase] = useState<'all' | AcademyPhase>('all');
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
  }, []);

  const totalTutorials = useMemo(() => getAllTutorials().length, []);
  const priorityTutorials = useMemo(() => getPriorityLaunchTutorials(), []);

  const filteredDepartments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return DEPARTMENTS.filter((dept) => {
      if (selectedDept !== 'all' && dept.id !== selectedDept) return false;
      if (selectedPhase !== 'all' && dept.phase !== selectedPhase) return false;
      if (selectedJourney !== 'all' && !dept.journeyIds.includes(selectedJourney)) return false;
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
            dept.purpose.toLowerCase().includes(q)
          );
        });
        return { ...dept, tutorials: matchingTutorials };
      })
      .filter((dept) => dept.tutorials.length > 0);
  }, [searchQuery, selectedDept, selectedPhase, selectedJourney, selectedDifficulty]);

  const matchingTutorialCount = useMemo(
    () => filteredDepartments.reduce((sum, d) => sum + d.tutorials.length, 0),
    [filteredDepartments]
  );

  const activeJourneyObj = useMemo(
    () => THREE_JOURNEYS.find((j) => j.id === selectedJourney) || null,
    [selectedJourney]
  );

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedJourney('all');
    setSelectedDept('all');
    setSelectedPhase('all');
    setSelectedDifficulty('all');
  };

  return (
    <div className="bg-[#FCFAF8] text-foreground">
      {/* HERO SECTION */}
      <section className="border-b border-border/60 bg-gradient-to-b from-secondary/50 via-[#FCFAF8] to-[#FCFAF8]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
                SheCodesHerWay Learning Academy · Learn. Grow. Build. Lead.
              </p>
              <h1 className="font-headline text-4xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight text-foreground leading-[1.1] max-w-2xl">
                Explore. Learn. Practise. Grow.
              </h1>
              <p className="mt-5 text-lg sm:text-xl text-foreground/80 leading-relaxed max-w-xl">
                A practical learning ecosystem designed to help women develop skills, pursue
                careers, build businesses and become independent—starting from zero prior technical
                knowledge.
              </p>

              {/* Search Bar */}
              <div className="mt-7 max-w-xl">
                <div className="relative">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by skill, topic, tutorial ID (e.g. DL01, Resume, Python, AI)..."
                    aria-label="Search tutorials and courses"
                    className="pl-10 h-12 bg-white border-border text-sm shadow-sm"
                  />
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground tabular-nums">
                  <span>12 Departments</span>
                  <span aria-hidden="true">·</span>
                  <span>{totalTutorials} Structured Tutorials</span>
                  <span aria-hidden="true">·</span>
                  <span>3 Real-Brand Case Studies</span>
                  <span aria-hidden="true">·</span>
                  <span>{completedIds.length} Completed</span>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Button asChild size="lg" className="rounded-full px-7 whitespace-nowrap">
                  <Link href="/learning-academy/tutorial/DL01">
                    Start Course 01: Computer Fundamentals
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="rounded-full px-6 bg-white whitespace-nowrap"
                >
                  <a href="#tutorial-catalogue">Browse Catalogue</a>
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
                    Three Core Pillars
                  </p>
                  <p className="font-headline text-xl sm:text-2xl font-bold">
                    Learn Knowledge · Grow Careers · Build Businesses
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* THREE MAJOR JOURNEYS */}
        <section className="py-16 border-b border-border/60">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">
                Choose Your Learning Path
              </p>
              <h2 className="font-headline text-3xl sm:text-4xl font-bold text-foreground">
                Three Major Journeys
              </h2>
              <p className="text-lg text-muted-foreground mt-2 leading-relaxed">
                Select a journey below to focus the tutorial catalogue on your personal goal.
              </p>
            </div>
            {selectedJourney !== 'all' && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedJourney('all')}
                className="bg-white self-start md:self-auto"
              >
                Show All Journeys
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
                    <p className="text-base font-medium text-primary mb-3 leading-snug">{journey.subtitle}</p>
                    <p className="text-base text-muted-foreground leading-relaxed mb-5">
                      {journey.description}
                    </p>
                    <ul className="space-y-2 mb-6 border-t border-border/60 pt-4">
                      {journey.outcomes.map((outcome) => (
                        <li
                          key={outcome}
                          className="text-sm text-foreground/80 flex items-start gap-2"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center gap-2 pt-2">
                    <Button
                      variant={isSelected ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => {
                        setSelectedJourney(isSelected ? 'all' : journey.id);
                        setSelectedDept('all');
                        document
                          .getElementById('tutorial-catalogue')
                          ?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="w-full"
                    >
                      {isSelected ? 'Filtering Catalogue ✓' : 'Explore This Journey'}
                    </Button>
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

        {/* PART 7: FIRST 10 TUTORIALS TO PUBLISH (LAUNCH COLLECTION) */}
        <section className="py-16 border-b border-border/60">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">
                Priority Launch Collection
              </p>
              <h2 className="font-headline text-3xl sm:text-4xl font-bold text-foreground">
                Start With Our First 10 Essential Tutorials
              </h2>
              <p className="text-lg text-muted-foreground mt-2 leading-relaxed">
                A balanced foundation across digital literacy, AI prompting, career readiness,
                confidence, entrepreneurship, and prototype building.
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

        {/* PART 1: COMPLETE TUTORIAL CATALOGUE (12 DEPARTMENTS) */}
        <section id="tutorial-catalogue" className="py-16 border-b border-border/60">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">
                Complete Tutorial Catalogue
              </p>
              <h2 className="font-headline text-3xl sm:text-4xl font-bold text-foreground">
                Browse All 12 Learning Departments
              </h2>
              <p className="text-lg text-muted-foreground mt-2 leading-relaxed">
                Showing <span className="font-semibold text-foreground tabular-nums">{matchingTutorialCount}</span>{' '}
                tutorials across{' '}
                <span className="font-semibold text-foreground tabular-nums">
                  {filteredDepartments.length}
                </span>{' '}
                departments. Core educational tutorials remain free and beginner-accessible.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select
                value={selectedPhase}
                onChange={(e) => setSelectedPhase(e.target.value as 'all' | AcademyPhase)}
                aria-label="Filter by learning phase"
                className="h-9 px-3 rounded-md border border-border bg-white text-xs font-medium text-foreground"
              >
                <option value="all">All Phases</option>
                {ACADEMY_PHASES.map((p) => (
                  <option key={p.phase} value={p.phase}>
                    {p.phase}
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

              {(searchQuery ||
                selectedDept !== 'all' ||
                selectedPhase !== 'all' ||
                selectedJourney !== 'all' ||
                selectedDifficulty !== 'all') && (
                <Button variant="ghost" size="sm" onClick={resetFilters} className="text-xs">
                  Reset Filters
                </Button>
              )}
            </div>
          </div>

          {/* Interactive Department Navigation Filter Strip */}
          <div className="flex flex-wrap gap-1.5 p-2 bg-muted/50 border border-border rounded-xl mb-10">
            <button
              type="button"
              onClick={() => setSelectedDept('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                selectedDept === 'all'
                  ? 'bg-white text-foreground shadow-sm border border-border/60'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              All Departments (12)
            </button>
            {DEPARTMENTS.map((dept) => (
              <button
                key={dept.id}
                type="button"
                onClick={() => setSelectedDept(selectedDept === dept.id ? 'all' : dept.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                  selectedDept === dept.id
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground hover:bg-white/60'
                }`}
              >
                {dept.number}. {dept.shortName}
              </button>
            ))}
          </div>

          {/* Department Sections */}
          {filteredDepartments.length > 0 ? (
            <div className="space-y-10">
              {filteredDepartments.map((dept) => (
                <div
                  key={dept.id}
                  id={`dept-${dept.id}`}
                  className="bg-white border border-border rounded-2xl overflow-hidden"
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
                        <p className="text-base sm:text-lg text-muted-foreground mt-2 max-w-3xl leading-relaxed">
                          <span className="font-semibold text-foreground">Purpose:</span>{' '}
                          {dept.purpose}
                        </p>
                      </div>
                    </div>
                    <p className="mt-4 pt-4 border-t border-border/60 text-sm sm:text-base text-foreground/80 leading-relaxed">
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
        </section>

        {/* PART 2: LEARN THROUGH REAL BRANDS */}
        <section id="real-brands" className="py-16">
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">
              Special Department · Real-Brand Learning Tutorials
            </p>
            <h2 className="font-headline text-3xl sm:text-4xl font-bold text-foreground">
              Learn Through Real Brands
            </h2>
            <p className="text-lg text-muted-foreground mt-2 leading-relaxed">
              Real business journeys. Practical lessons. Downloadable resources. Instead of learning
              only from theory, study how actual brands are planned, tested, designed, and brought
              to market.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {REAL_BRANDS.map((brandItem) => {
              const img = BRAND_IMAGES[brandItem.id];
              return (
                <article
                  key={brandItem.id}
                  className="bg-white border border-border rounded-2xl overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[4/3] w-full bg-secondary/30 border-b border-border">
                      {img && (
                        <Image
                          src={img}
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
                      <p className="text-base font-semibold text-primary mt-0.5 mb-3">
                        {brandItem.tagline}
                      </p>
                      <p className="text-base text-muted-foreground leading-relaxed mb-5">
                        {brandItem.summary}
                      </p>

                      <div className="border-t border-border/70 pt-4">
                        <p className="text-xs font-semibold uppercase tracking-wider text-foreground mb-2.5">
                          Core Lessons Covered
                        </p>
                        <ul className="space-y-1.5 text-sm text-foreground/85">
                          {brandItem.focusAreas.map((area) => (
                            <li key={area} className="flex items-center gap-2">
                              <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                              <span>{area}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-2">
                    <Button asChild className="w-full" variant="outline">
                      <Link href={`/learning-academy/brands/${brandItem.id}`}>
                        Study {brandItem.name} Case Study
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* 7 Real-Brand Deliverables Note */}
          <div className="mt-8 bg-white border border-border rounded-2xl p-6 sm:p-8">
            <h3 className="font-headline text-xl font-bold text-foreground mb-3">
              What Every Real-Brand Module Publishes
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm text-foreground/85">
              {REAL_BRANDS[0].deliverables.map((item, idx) => (
                <div key={item} className="flex items-start gap-2.5">
                  <span className="font-mono text-xs font-bold text-primary mt-0.5">
                    0{idx + 1}.
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PART 3, 4 & 8: EDUCATIONAL STANDARD, PHASES, PIPELINE & MASTER PROMPT STUDIO */}
        <MasterPromptStudio />
      </div>
    </div>
  );
}
