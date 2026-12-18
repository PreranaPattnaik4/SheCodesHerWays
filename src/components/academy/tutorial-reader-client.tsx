'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Department, TutorialItem, getTutorialById } from '@/lib/learning-academy-data';
import { TutorialLessonContent } from '@/lib/learning-academy-lessons';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ClipboardList,
  Compass,
  FileText,
  HelpCircle,
  Layers,
  Lightbulb,
  Printer,
  RotateCcw,
  Sparkles,
  Wrench,
} from 'lucide-react';

const STORAGE_KEY = 'schw_academy_completed_tutorials';

interface TutorialReaderClientProps {
  tutorial: TutorialItem;
  department: Department;
  lesson: TutorialLessonContent;
}

export default function TutorialReaderClient({
  tutorial,
  department,
  lesson,
}: TutorialReaderClientProps) {
  const { toast } = useToast();
  const [isCompleted, setIsCompleted] = useState(false);
  const [checkedCriteria, setCheckedCriteria] = useState<Record<number, boolean>>({});
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [revealedShortAnswers, setRevealedShortAnswers] = useState<Record<number, boolean>>({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          const completed = parsed.includes(tutorial.id);
          setIsCompleted(completed);
          if (completed) {
            const allChecked: Record<number, boolean> = {};
            lesson.completionChecklist.forEach((_, idx) => {
              allChecked[idx] = true;
            });
            setCheckedCriteria(allChecked);
          }
        }
      }
    } catch {
      // ignore storage read errors
    }
  }, [tutorial.id, lesson.completionChecklist]);

  const toggleCompleted = () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      const list: string[] = saved ? (Array.isArray(JSON.parse(saved)) ? JSON.parse(saved) : []) : [];
      let nextList: string[];
      const nextState = !isCompleted;

      if (nextState) {
        nextList = Array.from(new Set([...list, tutorial.id]));
        const allChecked: Record<number, boolean> = {};
        lesson.completionChecklist.forEach((_, idx) => {
          allChecked[idx] = true;
        });
        setCheckedCriteria(allChecked);
      } else {
        nextList = list.filter((id) => id !== tutorial.id);
      }

      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextList));
      setIsCompleted(nextState);
      toast({
        title: nextState ? 'Tutorial marked complete' : 'Tutorial removed from completed list',
        description: nextState
          ? `${tutorial.id}: ${tutorial.title} saved to your Learning Academy progress.`
          : `${tutorial.id} is marked in progress.`,
      });
    } catch {
      setIsCompleted((prev) => !prev);
    }
  };

  const toggleCriterion = (idx: number) => {
    setCheckedCriteria((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  const totalMcqs = lesson.knowledgeCheck.mcqs.length;
  const answeredCount = Object.keys(selectedAnswers).length;

  const quizScore = useMemo(() => {
    return lesson.knowledgeCheck.mcqs.reduce((score, q) => {
      return selectedAnswers[q.id] === q.correctIndex ? score + 1 : score;
    }, 0);
  }, [lesson.knowledgeCheck.mcqs, selectedAnswers]);

  const furtherTutorials = useMemo(() => {
    return lesson.furtherLearningIds
      .map((id) => getTutorialById(id))
      .filter((item): item is NonNullable<ReturnType<typeof getTutorialById>> => item !== null);
  }, [lesson.furtherLearningIds]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-[#FCFAF8] text-foreground pb-20">
      {/* Header Banner */}
      <section className="border-b border-border/70 bg-gradient-to-b from-secondary/50 via-[#FCFAF8] to-[#FCFAF8]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8 print:hidden">
            <Link
              href={`/learning-academy#dept-${department.id}`}
              className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Department {department.number}: {department.shortName}
            </Link>

            <div className="flex flex-wrap items-center gap-2.5">
              <Button
                variant="outline"
                size="sm"
                onClick={handlePrint}
                className="bg-white whitespace-nowrap"
              >
                <Printer className="mr-2 h-4 w-4" />
                Print Study Sheet
              </Button>
              <Button
                size="sm"
                variant={isCompleted ? 'secondary' : 'default'}
                onClick={toggleCompleted}
                className="whitespace-nowrap"
              >
                {isCompleted ? (
                  <>
                    <CheckCircle2 className="mr-2 h-4 w-4 text-primary" />
                    Completed
                  </>
                ) : (
                  <>
                    <Check className="mr-2 h-4 w-4" />
                    Mark Complete
                  </>
                )}
              </Button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-muted-foreground mb-3">
            <span className="font-mono font-bold text-primary">{tutorial.id}</span>
            <span aria-hidden="true">·</span>
            <span>{department.title}</span>
            <span aria-hidden="true">·</span>
            <span>{tutorial.difficulty}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{tutorial.estimatedTime}</span>
            <span aria-hidden="true">·</span>
            <span>{department.phase}</span>
          </div>

          <h1 className="font-headline text-3xl sm:text-5xl font-bold text-foreground leading-tight max-w-4xl">
            {tutorial.title}
          </h1>

          <p className="mt-4 text-lg sm:text-xl text-foreground/80 leading-relaxed max-w-3xl">
            {lesson.overviewSummary}
          </p>

          <p className="mt-4 text-base sm:text-[17px] text-muted-foreground">
            <span className="font-semibold text-foreground">Target audience:</span>{' '}
            {lesson.targetAudience}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pt-10 space-y-10">
        {/* Section 1-3: Prerequisites, Learning Objectives & Introduction */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <section className="bg-white border border-border rounded-2xl p-6 sm:p-7">
            <div className="flex items-center gap-2 text-primary mb-3">
              <Compass className="h-4 w-4" />
              <h2 className="font-headline text-xl font-bold text-foreground">
                1. Prerequisites
              </h2>
            </div>
            <p className="text-base text-muted-foreground mb-3">What you should know before starting</p>
            <ul className="space-y-2.5 text-[17px] text-foreground/85 leading-relaxed">
              {lesson.prerequisites.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary mt-2.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-white border border-border rounded-2xl p-6 sm:p-7">
            <div className="flex items-center gap-2 text-primary mb-3">
              <CheckCircle2 className="h-4 w-4" />
              <h2 className="font-headline text-xl font-bold text-foreground">
                2. Learning Objectives
              </h2>
            </div>
            <p className="text-base text-muted-foreground mb-3">What you will be able to do after this lesson</p>
            <ul className="space-y-2.5 text-[17px] text-foreground/85 leading-relaxed">
              {lesson.learningObjectives.map((obj) => (
                <li key={obj} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Section 3: Introduction */}
        <section className="bg-white border border-border rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-2 text-primary mb-3">
            <BookOpen className="h-5 w-5" />
            <h2 className="font-headline text-2xl font-bold text-foreground">
              3. Introduction & Why This Matters
            </h2>
          </div>
          <div className="space-y-4 text-[17px] sm:text-lg text-foreground/85 leading-relaxed">
            {lesson.introduction.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </section>

        {/* Section 4-6: Concepts, Step-by-Step Modules & Examples */}
        <section className="space-y-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-1">
              Core Curriculum · Sections 4–6
            </p>
            <h2 className="font-headline text-2xl sm:text-3xl font-bold text-foreground">
              Step-by-Step Learning Modules
            </h2>
          </div>

          {lesson.modules.map((mod) => (
            <article
              key={mod.moduleNumber}
              className="bg-white border border-border rounded-2xl p-6 sm:p-8 space-y-5"
            >
              <div className="border-b border-border/60 pb-4">
                <p className="font-mono text-xs font-bold text-primary mb-1">
                  Module {String(mod.moduleNumber).padStart(2, '0')}
                </p>
                <h3 className="font-headline text-xl sm:text-2xl font-bold text-foreground">
                  {mod.title}
                </h3>
              </div>

              <p className="text-[17px] sm:text-lg text-foreground/85 leading-relaxed">{mod.concept}</p>

              {mod.terminology && mod.terminology.length > 0 && (
                <div className="bg-secondary/30 border border-border/70 rounded-xl p-4 sm:p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-foreground mb-3">
                    Key Terms Explained Simply
                  </p>
                  <dl className="space-y-2.5 text-[17px] leading-relaxed">
                    {mod.terminology.map((t) => (
                      <div key={t.term}>
                        <dt className="font-bold text-foreground inline">{t.term}: </dt>
                        <dd className="text-foreground/80 inline">{t.definition}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                  Step-by-Step Instructions
                </p>
                <ol className="space-y-2.5">
                  {mod.steps.map((step, sIdx) => (
                    <li key={sIdx} className="flex items-start gap-3 text-[17px] sm:text-lg leading-relaxed text-foreground/85">
                      <span className="font-mono tabular-nums text-xs font-bold text-primary bg-primary/10 w-6 h-6 rounded-md flex items-center justify-center shrink-0 mt-0.5">
                        {sIdx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {mod.tableData && (
                <div className="overflow-x-auto border border-border rounded-xl">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="bg-muted/40 border-b border-border text-xs uppercase tracking-wider text-muted-foreground">
                        {mod.tableData.headers.map((header) => (
                          <th key={header} className="py-2.5 px-4 font-semibold">
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/70">
                      {mod.tableData.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`py-2.5 px-4 ${
                                cIdx === 0 ? 'font-semibold text-foreground' : 'text-foreground/80'
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {mod.example && (
                <div className="rounded-xl bg-primary/5 border border-primary/20 p-4 text-base leading-relaxed text-foreground/90">
                  <span className="font-semibold text-primary">Practical Example: </span>
                  {mod.example}
                </div>
              )}

              {(mod.commonMistake || mod.tip) && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  {mod.commonMistake && (
                    <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-base">
                      <div className="flex items-center gap-2 font-semibold text-amber-900 mb-1">
                        <AlertTriangle className="h-4 w-4 shrink-0" />
                        <span>Common Mistake to Avoid</span>
                      </div>
                      <p className="text-amber-950/85 leading-relaxed">{mod.commonMistake}</p>
                    </div>
                  )}
                  {mod.tip && (
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 text-base">
                      <div className="flex items-center gap-2 font-semibold text-emerald-900 mb-1">
                        <Lightbulb className="h-4 w-4 shrink-0" />
                        <span>Helpful Tip</span>
                      </div>
                      <p className="text-emerald-950/85 leading-relaxed">{mod.tip}</p>
                    </div>
                  )}
                </div>
              )}
            </article>
          ))}
        </section>

        {/* Practical Demonstration */}
        <section className="bg-white border border-border rounded-2xl p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 text-primary">
            <Wrench className="h-5 w-5" />
            <h2 className="font-headline text-2xl font-bold text-foreground">
              Hands-On Demonstration: {lesson.practicalDemonstration.title}
            </h2>
          </div>

          <div className="text-base text-muted-foreground">
            <span className="font-semibold text-foreground">Tools needed: </span>
            {lesson.practicalDemonstration.toolsRequired.join(' · ')}
          </div>

          <ol className="space-y-2.5 pt-2">
            {lesson.practicalDemonstration.steps.map((step, i) => (
              <li key={i} className="flex items-start gap-3 text-[17px] sm:text-lg leading-relaxed text-foreground/85">
                <span className="font-mono text-xs font-bold text-primary mt-1.5">
                  {String(i + 1).padStart(2, '0')}.
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>

          <div className="mt-4 rounded-xl bg-secondary/40 border border-border p-4 text-base leading-relaxed">
            <span className="font-semibold text-foreground">Expected output: </span>
            <span className="text-foreground/85">{lesson.practicalDemonstration.expectedOutput}</span>
          </div>
        </section>

        {/* Sections 7 & 8: Practical Exercise & Mini Project */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <section className="bg-white border border-border rounded-2xl p-6 sm:p-7 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-primary">
                <ClipboardList className="h-5 w-5" />
                <h2 className="font-headline text-xl font-bold text-foreground">
                  7. Practical Exercise
                </h2>
              </div>
              <h3 className="font-semibold text-lg text-foreground">
                {lesson.practicalExercise.title}
              </h3>
              <ol className="space-y-2 text-base leading-relaxed text-foreground/85 list-decimal list-inside">
                {lesson.practicalExercise.instructions.map((inst, i) => (
                  <li key={i}>{inst}</li>
                ))}
              </ol>
            </div>
            <div className="pt-4 border-t border-border/70">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                Deliverables
              </p>
              <ul className="space-y-1.5 text-base text-foreground/85">
                {lesson.practicalExercise.deliverables.map((deliv) => (
                  <li key={deliv} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                    <span>{deliv}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="bg-white border border-border rounded-2xl p-6 sm:p-7 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-primary">
                <Layers className="h-5 w-5" />
                <h2 className="font-headline text-xl font-bold text-foreground">
                  8. Mini Project
                </h2>
              </div>
              <h3 className="font-semibold text-lg text-foreground">
                {lesson.miniProject.title}
              </h3>
              <p className="text-[17px] text-muted-foreground leading-relaxed">{lesson.miniProject.objective}</p>
              <ol className="space-y-2 text-[17px] leading-relaxed text-foreground/85 list-decimal list-inside">
                {lesson.miniProject.steps.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
            </div>
            <div className="pt-4 border-t border-border/70">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                Project Outputs
              </p>
              <ul className="space-y-1.5 text-[17px] text-foreground/85">
                {lesson.miniProject.deliverables.map((deliv) => (
                  <li key={deliv} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                    <span>{deliv}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>

        {/* Section 9: Interactive Knowledge Check Quiz */}
        <section className="bg-white border border-border rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-4">
            <div>
              <div className="flex items-center gap-2 text-primary mb-1">
                <HelpCircle className="h-5 w-5" />
                <h2 className="font-headline text-2xl font-bold text-foreground">
                  9. Knowledge Check
                </h2>
              </div>
              <p className="text-[17px] text-muted-foreground">
                Test your understanding with instant answer explanations.
              </p>
            </div>
            {quizSubmitted && (
              <div className="rounded-xl bg-primary/10 px-4 py-2 text-sm font-bold text-primary tabular-nums">
                Score: {quizScore} / {totalMcqs}
              </div>
            )}
          </div>

          <div className="space-y-6">
            {lesson.knowledgeCheck.mcqs.map((q, qIdx) => {
              const selected = selectedAnswers[q.id];
              const isCorrect = selected === q.correctIndex;
              return (
                <div key={q.id} className="space-y-3 pb-5 border-b border-border/60 last:border-b-0 last:pb-0">
                  <p className="font-semibold text-base text-foreground">
                    {qIdx + 1}. {q.question}
                  </p>
                  <div className="grid grid-cols-1 gap-2">
                    {q.options.map((opt, oIdx) => {
                      const isPicked = selected === oIdx;
                      const showRight = quizSubmitted && oIdx === q.correctIndex;
                      const showWrong = quizSubmitted && isPicked && oIdx !== q.correctIndex;

                      return (
                        <button
                          key={oIdx}
                          type="button"
                          disabled={quizSubmitted}
                          onClick={() =>
                            setSelectedAnswers((prev) => ({
                              ...prev,
                              [q.id]: oIdx,
                            }))
                          }
                          className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition-colors flex items-center justify-between gap-3 ${
                            showRight
                              ? 'border-emerald-500 bg-emerald-50 text-emerald-950 font-medium'
                              : showWrong
                                ? 'border-rose-400 bg-rose-50 text-rose-950'
                                : isPicked
                                  ? 'border-primary bg-primary/10 text-foreground font-medium'
                                  : 'border-border bg-background hover:bg-muted/40 text-foreground/85'
                          }`}
                        >
                          <span>{opt}</span>
                          {showRight && <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                  {quizSubmitted && (
                    <p
                      className={`text-xs sm:text-sm rounded-lg p-3 ${
                        isCorrect
                          ? 'bg-emerald-50 text-emerald-900'
                          : 'bg-secondary/60 text-foreground/90'
                      }`}
                    >
                      <span className="font-semibold">
                        {isCorrect ? 'Correct: ' : 'Explanation: '}
                      </span>
                      {q.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2 print:hidden">
            {!quizSubmitted ? (
              <Button
                onClick={() => setQuizSubmitted(true)}
                disabled={answeredCount < totalMcqs}
              >
                Check Answers ({answeredCount}/{totalMcqs} answered)
              </Button>
            ) : (
              <Button
                variant="outline"
                onClick={() => {
                  setSelectedAnswers({});
                  setQuizSubmitted(false);
                }}
              >
                <RotateCcw className="mr-2 h-4 w-4" />
                Retake Quiz
              </Button>
            )}
          </div>

          {/* Short-Answer Reflection Questions */}
          {lesson.knowledgeCheck.shortAnswers.length > 0 && (
            <div className="pt-6 border-t border-border space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Short-Answer Reflection Questions
              </p>
              {lesson.knowledgeCheck.shortAnswers.map((sa, idx) => {
                const open = !!revealedShortAnswers[idx];
                return (
                  <div key={idx} className="rounded-xl border border-border bg-muted/20 p-4 space-y-2">
                    <p className="font-medium text-base text-foreground">{sa.question}</p>
                    <button
                      type="button"
                      onClick={() =>
                        setRevealedShortAnswers((prev) => ({ ...prev, [idx]: !prev[idx] }))
                      }
                      className="text-xs font-semibold text-primary hover:underline print:hidden"
                    >
                      {open ? 'Hide Sample Answer' : 'Show Sample Answer'}
                    </button>
                    {(open || false) && (
                      <p className="text-base text-foreground/85 pt-1 border-t border-border/50 leading-relaxed">
                        <span className="font-semibold text-foreground">Sample answer: </span>
                        {sa.sampleAnswer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Sections 10 & 11: Resources & Further Learning */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <section className="bg-white border border-border rounded-2xl p-6 sm:p-7 space-y-4">
            <div className="flex items-center gap-2 text-primary">
              <FileText className="h-5 w-5" />
              <h2 className="font-headline text-xl font-bold text-foreground">
                10. Study Resources & Templates
              </h2>
            </div>
            <div className="space-y-3">
              {lesson.resources.map((res) => (
                <div key={res.title} className="rounded-xl border border-border p-4">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <p className="font-semibold text-base text-foreground">{res.title}</p>
                    <span className="text-xs font-mono text-primary">{res.type}</span>
                  </div>
                  <p className="text-base text-muted-foreground leading-relaxed">{res.description}</p>
                </div>
              ))}
            </div>
            <div className="pt-2 print:hidden">
              <Button asChild variant="outline" size="sm" className="w-full">
                <Link href="/learning-academy#curriculum-standards">
                  <Sparkles className="mr-2 h-4 w-4 text-primary" />
                  Generate Custom Practice Drill in Master Prompt Studio
                </Link>
              </Button>
            </div>
          </section>

          <section className="bg-white border border-border rounded-2xl p-6 sm:p-7 space-y-4">
            <div className="flex items-center gap-2 text-primary">
              <ArrowRight className="h-5 w-5" />
              <h2 className="font-headline text-xl font-bold text-foreground">
                11. Further Learning
              </h2>
            </div>
            <p className="text-base text-muted-foreground">Recommended next tutorials to continue your path</p>
            <div className="divide-y divide-border/70">
              {furtherTutorials.map((next) => (
                <Link
                  key={next.tutorial.id}
                  href={`/learning-academy/tutorial/${next.tutorial.id}`}
                  className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3 group"
                >
                  <div>
                    <p className="font-mono text-xs font-bold text-primary">
                      {next.tutorial.id} · {next.department.shortName}
                    </p>
                    <p className="text-base font-medium text-foreground group-hover:text-primary transition-colors">
                      {next.tutorial.title}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary shrink-0" />
                </Link>
              ))}
            </div>
          </section>
        </div>

        {/* Section 12: Completion Checklist */}
        <section className="bg-white border border-border rounded-2xl p-6 sm:p-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-headline text-2xl font-bold text-foreground">
                12. Completion Criteria & Progress
              </h2>
              <p className="text-base text-muted-foreground mt-1">
                Confirm each milestone below before marking this tutorial complete.
              </p>
            </div>
            <Button
              size="lg"
              variant={isCompleted ? 'secondary' : 'default'}
              onClick={toggleCompleted}
              className="whitespace-nowrap print:hidden"
            >
              {isCompleted ? (
                <>
                  <CheckCircle2 className="mr-2 h-4 w-4 text-primary" />
                  Completed & Saved
                </>
              ) : (
                <>
                  <Check className="mr-2 h-4 w-4" />
                  Mark Tutorial Complete
                </>
              )}
            </Button>
          </div>

          <div className="space-y-2.5">
            {lesson.completionChecklist.map((item, idx) => {
              const checked = !!checkedCriteria[idx];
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
                    onChange={() => toggleCriterion(idx)}
                    className="mt-1 h-4 w-4 accent-[#528F6E] rounded"
                  />
                  <span className="text-base text-foreground/90">{item}</span>
                </label>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
