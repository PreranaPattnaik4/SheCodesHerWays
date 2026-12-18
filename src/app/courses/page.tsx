import React from 'react';
import type { Metadata } from 'next';
import Header from '@/components/header';
import Footer from '@/components/footer';
import LearningAcademyClient from '@/components/academy/learning-academy-client';

export const metadata: Metadata = {
  title: 'Courses & Learning Academy | SheCodesHerWay',
  description:
    'Browse 10 outcome-aligned departments and 182 hands-on tutorials covering Career Readiness, Entrepreneurship, AI & Vibe Coding, Design & Creative Tools, Freelancing, Branding, Finance, and Leadership.',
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
