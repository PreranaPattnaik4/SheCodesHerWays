import React from 'react';
import type { Metadata } from 'next';
import Header from '@/components/header';
import Footer from '@/components/footer';
import LearningAcademyClient from '@/components/academy/learning-academy-client';

export const metadata: Metadata = {
  title: 'Courses & Learning Academy | SheCodesHerWay',
  description:
    'Browse 12 departments and 192 beginner-friendly tutorials across careers, AI, programming, freelancing, entrepreneurship, and real-brand case studies.',
};

export default function CoursesPage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main className="flex-1">
        <LearningAcademyClient />
      </main>
      <Footer />
    </div>
  );
}
