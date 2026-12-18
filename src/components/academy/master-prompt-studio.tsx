'use client';

import React, { useMemo, useState } from 'react';
import {
  DEPARTMENTS,
  MASTER_PROMPT_TEMPLATE,
  PRODUCTION_PIPELINE,
  ACADEMY_PHASES,
  TUTORIAL_STANDARD_SECTIONS,
} from '@/lib/learning-academy-data';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Check, Copy, FileCode2, Layers, ListChecks } from 'lucide-react';

export default function MasterPromptStudio() {
  const { toast } = useToast();
  const [selectedDeptId, setSelectedDeptId] = useState(DEPARTMENTS[0].id);
  const [customTopic, setCustomTopic] = useState(
    DEPARTMENTS[0]?.tutorials[0]?.title ||
      'Vibe Coding Fundamentals: Building Software With Natural Language'
  );
  const [audience, setAudience] = useState<'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED'>('BEGINNER');
  const [copied, setCopied] = useState(false);

  const selectedDept = useMemo(
    () => DEPARTMENTS.find((d) => d.id === selectedDeptId) || DEPARTMENTS[0],
    [selectedDeptId]
  );

  const populatedPrompt = useMemo(() => {
    return MASTER_PROMPT_TEMPLATE.replace(
      '[INSERT TOPIC]',
      customTopic || 'Vibe Coding Fundamentals: Building Software With Natural Language'
    )
      .replace('[INSERT DEPARTMENT]', selectedDept.title)
      .replace('[BEGINNER / INTERMEDIATE / ADVANCED]', audience)
      .replace('[LEVEL]', audience.charAt(0) + audience.slice(1).toLowerCase());
  }, [customTopic, selectedDept, audience]);

  const handleSelectTutorial = (tutorialId: string) => {
    const tut = selectedDept.tutorials.find((t) => t.id === tutorialId);
    if (tut) {
      setCustomTopic(tut.title);
      setAudience(tut.difficulty.toUpperCase() as 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED');
    }
  };

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(populatedPrompt);
      setCopied(true);
      toast({
        title: 'Master Prompt Copied',
        description: `Ready to generate "${customTopic}" for ${selectedDept.shortName}.`,
      });
      setTimeout(() => setCopied(false), 2500);
    } catch {
      toast({
        title: 'Copy unavailable',
        description: 'Select the prompt text directly to copy.',
        variant: 'destructive',
      });
    }
  };

  return (
    <section id="curriculum-standards" className="py-16 border-t border-border/60">
      <div className="max-w-3xl mb-12">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">
          Practical Builder Architecture & Prompt System
        </p>
        <h2 className="font-headline text-3xl sm:text-4xl font-bold text-foreground mb-3">
          Consistent Standards, Three Phases & Master Prompt
        </h2>
        <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
          Every module prioritizes practical execution and real deliverables—moving learners cleanly
          across tech, AI, design, freelancing, communication, startups, finance, and leadership.
        </p>
      </div>

      {/* 12-Section Educational Standard */}
      <div className="mb-14">
        <div className="flex items-center gap-2 mb-5">
          <ListChecks className="h-5 w-5 text-primary" />
          <h3 className="font-headline text-2xl font-bold text-foreground">
            What Every Tutorial Contains (12-Section Standard)
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border rounded-xl overflow-hidden">
          {TUTORIAL_STANDARD_SECTIONS.map((sec) => (
            <div key={sec.num} className="bg-white p-5 flex flex-col justify-between">
              <span className="text-xs font-mono tabular-nums text-primary font-semibold mb-2">
                {String(sec.num).padStart(2, '0')}
              </span>
              <div>
                <h4 className="font-bold text-[17px] text-foreground">{sec.title}</h4>
                <p className="text-base text-muted-foreground mt-1 leading-relaxed">{sec.content}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3 Phases & 7-Step Production Pipeline */}
      <div className="grid lg:grid-cols-2 gap-10 mb-14">
        <div className="bg-white border border-border rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-2 mb-5">
            <Layers className="h-5 w-5 text-primary" />
            <h3 className="font-headline text-xl font-bold text-foreground">
              Four-Phase Academy Architecture
            </h3>
          </div>
          <div className="divide-y divide-border">
            {ACADEMY_PHASES.map((p) => (
              <div key={p.phase} className="py-4 first:pt-0 last:pb-0">
                <h4 className="font-bold text-[17px] text-foreground">
                  {p.phase} · <span className="font-medium text-primary">{p.subtitle}</span>
                </h4>
                <p className="text-[17px] text-muted-foreground mt-1 leading-relaxed">{p.focus}</p>
                <p className="text-base text-primary/90 mt-2 font-medium">
                  {p.departments.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-border rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-2 mb-5">
            <FileCode2 className="h-5 w-5 text-primary" />
            <h3 className="font-headline text-xl font-bold text-foreground">
              7-Step Tutorial Creation Pipeline
            </h3>
          </div>
          <ol className="space-y-3.5">
            {PRODUCTION_PIPELINE.map((item) => (
              <li key={item.step} className="flex items-start gap-3.5">
                <span className="font-mono tabular-nums text-xs font-bold text-primary bg-primary/10 w-6 h-6 rounded-md flex items-center justify-center shrink-0 mt-0.5">
                  {item.step}
                </span>
                <div>
                  <span className="font-semibold text-[17px] text-foreground">{item.title}</span>
                  <span className="text-[17px] text-muted-foreground leading-relaxed"> — {item.desc}</span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Interactive Master Prompt Studio */}
      <div className="bg-white border border-border rounded-2xl p-6 sm:p-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-border">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-1">
              Curriculum Builder Tool
            </p>
            <h3 className="font-headline text-2xl font-bold text-foreground">
              Master Prompt Generator
            </h3>
            <p className="text-[17px] text-muted-foreground mt-1 leading-relaxed">
              Select any department and tutorial topic to configure and copy the official
              SheCodesHerWay Master Prompt.
            </p>
          </div>
          <Button onClick={handleCopyPrompt} className="shrink-0 whitespace-nowrap">
            {copied ? <Check className="mr-2 h-4 w-4" /> : <Copy className="mr-2 h-4 w-4" />}
            {copied ? 'Prompt Copied' : 'Copy Master Prompt'}
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
          <div>
            <label className="block text-xs font-semibold text-foreground mb-1.5">
              Department
            </label>
            <select
              value={selectedDeptId}
              onChange={(e) => {
                const nextDept = DEPARTMENTS.find((d) => d.id === e.target.value);
                setSelectedDeptId(e.target.value);
                if (nextDept && nextDept.tutorials[0]) {
                  setCustomTopic(nextDept.tutorials[0].title);
                  setAudience(
                    nextDept.tutorials[0].difficulty.toUpperCase() as
                      | 'BEGINNER'
                      | 'INTERMEDIATE'
                      | 'ADVANCED'
                  );
                }
              }}
              className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm text-foreground"
            >
              {DEPARTMENTS.map((dept) => (
                <option key={dept.id} value={dept.id}>
                  {dept.number}. {dept.shortName}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-foreground mb-1.5">
              Quick-Pick Catalogue Topic
            </label>
            <select
              onChange={(e) => handleSelectTutorial(e.target.value)}
              value={selectedDept.tutorials.find((t) => t.title === customTopic)?.id || ''}
              className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm text-foreground"
            >
              <option value="">Custom topic below...</option>
              {selectedDept.tutorials.map((tut) => (
                <option key={tut.id} value={tut.id}>
                  {tut.id} · {tut.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-foreground mb-1.5">
              Target Level
            </label>
            <div className="grid grid-cols-3 gap-1 p-1 bg-muted rounded-md">
              {(['BEGINNER', 'INTERMEDIATE', 'ADVANCED'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setAudience(lvl)}
                  className={`py-1.5 text-xs font-medium rounded transition-colors ${
                    audience === lvl
                      ? 'bg-white text-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {lvl.charAt(0) + lvl.slice(1).toLowerCase()}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mb-4">
          <label className="block text-xs font-semibold text-foreground mb-1.5">
            Tutorial Topic Title
          </label>
          <Input
            value={customTopic}
            onChange={(e) => setCustomTopic(e.target.value)}
            placeholder="Enter tutorial topic..."
            className="bg-background"
          />
        </div>

        <pre className="max-h-72 overflow-y-auto whitespace-pre-wrap font-mono text-xs leading-relaxed bg-muted/40 border border-border rounded-xl p-4 text-foreground/85">
          {populatedPrompt}
        </pre>
      </div>
    </section>
  );
}
