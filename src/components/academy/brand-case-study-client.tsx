'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { RealBrandItem, REAL_BRANDS, getTutorialById } from '@/lib/learning-academy-data';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, CheckCircle2, ClipboardList, Layers, Printer } from 'lucide-react';

import bellaCultImg from '@/assets/images/brand_bella_cult_1797581215054.jpg';
import carmenCandleImg from '@/assets/images/brand_carmen_candle_1797581214233.jpg';
import essenoraSkincareImg from '@/assets/images/brand_essenora_skincare_1797581213512.jpg';

const BRAND_IMAGES: Record<string, typeof bellaCultImg> = {
  'bella-cult': bellaCultImg,
  carmen: carmenCandleImg,
  essenora: essenoraSkincareImg,
};

const RELATED_TUTORIAL_IDS: Record<string, string[]> = {
  'bella-cult': ['CREATIVE02', 'CREATIVE09', 'BRAND02', 'BRAND10'],
  carmen: ['START04', 'BRAND07', 'FIN11', 'BRAND18'],
  essenora: ['START04', 'BRAND04', 'BRAND07', 'FIN11'],
};

export default function BrandCaseStudyClient({ brandItem }: { brandItem: RealBrandItem }) {
  const [checkedSteps, setCheckedSteps] = useState<Record<number, boolean>>({});
  const heroImg = BRAND_IMAGES[brandItem.id];
  const otherBrands = REAL_BRANDS.filter((b) => b.id !== brandItem.id);
  const relatedTutorials = (RELATED_TUTORIAL_IDS[brandItem.id] || ['START01', 'BRAND02', 'CREATIVE02', 'FIN11'])
    .map((tid) => getTutorialById(tid))
    .filter((entry): entry is NonNullable<ReturnType<typeof getTutorialById>> => entry !== null);

  const toggleStep = (idx: number) => {
    setCheckedSteps((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <div className="bg-[#FCFAF8] text-foreground pb-20">
      {/* Hero Banner */}
      <section className="border-b border-border/70 bg-gradient-to-b from-secondary/50 via-[#FCFAF8] to-[#FCFAF8]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8 print:hidden">
            <Link
              href="/learning-academy#real-brands"
              className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Learn Through Real Brands
            </Link>
            <Button variant="outline" size="sm" onClick={() => window.print()} className="bg-white">
              <Printer className="mr-2 h-4 w-4" />
              Print Case Study
            </Button>
          </div>

          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                Real-Brand Case Study · {brandItem.category}
              </p>
              <h1 className="font-headline text-4xl sm:text-5xl font-bold text-foreground">
                {brandItem.name}
              </h1>
              <p className="text-lg font-semibold text-primary">{brandItem.tagline}</p>
              <p className="text-lg text-foreground/80 leading-relaxed">{brandItem.summary}</p>
              <p className="text-sm sm:text-base text-muted-foreground pt-2">
                <span className="font-semibold text-foreground">Current study focus:</span>{' '}
                {brandItem.developmentStage}
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-border bg-secondary/30 shadow-sm">
                {heroImg && (
                  <Image
                    src={heroImg}
                    alt={`${brandItem.name} — ${brandItem.tagline}`}
                    fill
                    priority
                    className="object-cover"
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-12 space-y-12">
        {/* 4 Development Stage Case-Study Highlights */}
        <section>
          <div className="max-w-2xl mb-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-1">
              Brand Development Journey
            </p>
            <h2 className="font-headline text-2xl sm:text-3xl font-bold text-foreground">
              Four Stages From Concept to Launch
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {brandItem.caseStudyHighlights.map((stage) => (
              <article
                key={stage.stage}
                className="bg-white border border-border rounded-2xl p-6 sm:p-7 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2.5">
                  <h3 className="font-headline text-xl font-bold text-foreground">{stage.stage}</h3>
                  <p className="text-base sm:text-[17px] text-foreground/85 leading-relaxed">
                    {stage.lesson}
                  </p>
                </div>
                <div className="pt-4 border-t border-border/70 text-base">
                  <span className="font-semibold text-primary">Key Takeaway: </span>
                  <span className="text-muted-foreground">{stage.takeaway}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Practical Assignment & Deliverables */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <section className="lg:col-span-7 bg-white border border-border rounded-2xl p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-2 text-primary">
              <ClipboardList className="h-5 w-5" />
              <h2 className="font-headline text-2xl font-bold text-foreground">
                Practical Assignment: {brandItem.practicalAssignment.title}
              </h2>
            </div>
            <p className="text-base text-muted-foreground leading-relaxed">
              Check off each step below as you build your own real-world brand draft.
            </p>

            <div className="space-y-2.5">
              {brandItem.practicalAssignment.instructions.map((step, idx) => {
                const checked = !!checkedSteps[idx];
                return (
                  <label
                    key={idx}
                    className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                      checked
                        ? 'border-primary/40 bg-primary/5'
                        : 'border-border hover:bg-muted/20'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleStep(idx)}
                      className="mt-1 h-4 w-4 accent-[#528F6E] rounded"
                    />
                    <span className="text-base text-foreground/90 leading-relaxed">
                      <span className="font-semibold">Step {idx + 1}: </span>
                      {step}
                    </span>
                  </label>
                );
              })}
            </div>

            <div className="pt-4 border-t border-border/70">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2.5">
                Assignment Deliverables
              </p>
              <ul className="space-y-1.5 text-base text-foreground/85">
                {brandItem.practicalAssignment.deliverables.map((deliv) => (
                  <li key={deliv} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                    <span>{deliv}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="lg:col-span-5 bg-white border border-border rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-primary">
                <Layers className="h-5 w-5" />
                <h2 className="font-headline text-2xl font-bold text-foreground">
                  Brand Module Deliverables
                </h2>
              </div>
              <p className="text-base text-muted-foreground leading-relaxed">
                Every real-brand track documents seven structured resources for aspiring founders:
              </p>
              <ul className="space-y-2.5 text-base text-foreground/85">
                {brandItem.deliverables.map((item, idx) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="font-mono text-xs font-bold text-primary mt-0.5">
                      0{idx + 1}.
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-border/70 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Pair With Core Tutorials
              </p>
              <div className="space-y-2">
                {relatedTutorials.map((item) => (
                  <Link
                    key={item.tutorial.id}
                    href={`/learning-academy/tutorial/${item.tutorial.id}`}
                    className="flex items-center justify-between text-sm font-medium text-foreground hover:text-primary transition-colors py-1"
                  >
                    <span>
                      <span className="font-mono text-xs text-primary mr-2">{item.tutorial.id}</span>
                      {item.tutorial.title}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* Explore Other Real Brands */}
        <section className="border-t border-border/70 pt-10 print:hidden">
          <h2 className="font-headline text-2xl font-bold text-foreground mb-5">
            Explore Other Real-Brand Case Studies
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {otherBrands.map((b) => (
              <Link
                key={b.id}
                href={`/learning-academy/brands/${b.id}`}
                className="bg-white border border-border rounded-2xl p-6 hover:border-primary/50 transition-colors flex items-center justify-between gap-4 group"
              >
                <div>
                  <p className="text-xs font-medium text-muted-foreground">{b.category}</p>
                  <p className="font-headline text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {b.name}
                  </p>
                  <p className="text-sm text-primary font-medium">{b.tagline}</p>
                </div>
                <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary shrink-0" />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
