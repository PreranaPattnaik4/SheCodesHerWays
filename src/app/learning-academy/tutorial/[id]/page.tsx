import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Header from '@/components/header';
import Footer from '@/components/footer';
import TutorialReaderClient from '@/components/academy/tutorial-reader-client';
import { getAllTutorials, getTutorialById } from '@/lib/learning-academy-data';
import { getLessonContent } from '@/lib/learning-academy-lessons';

export function generateStaticParams() {
  return getAllTutorials().map((t) => ({ id: t.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const found = getTutorialById(id);
  if (!found) {
    return {
      title: 'Tutorial Not Found | SheCodesHerWay Learning Academy',
    };
  }
  return {
    title: `${found.tutorial.id}: ${found.tutorial.title} | SheCodesHerWay Learning Academy`,
    description: `${found.department.title} — ${found.tutorial.difficulty} (${found.tutorial.estimatedTime}).`,
  };
}

export default async function TutorialDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const found = getTutorialById(id);

  if (!found) {
    notFound();
  }

  const lesson = getLessonContent(found.tutorial, found.department);

  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main className="flex-1">
        <TutorialReaderClient
          tutorial={found.tutorial}
          department={found.department}
          lesson={lesson}
        />
      </main>
      <Footer />
    </div>
  );
}
