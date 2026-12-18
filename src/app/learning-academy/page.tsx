import React from 'react';
import type { Metadata } from 'next';
import Header from '@/components/header';
import Footer from '@/components/footer';
import LearningAcademyClient from '@/components/academy/learning-academy-client';

export const metadata: Metadata = {
  title: 'Learning Academy | SheCodesHerWay',
  description:
    'Explore 10 outcome-aligned departments and 182 hands-on tutorials across Career Development, Entrepreneurship, AI & Emerging Tech, Design & Creative Tools, Freelancing, Branding, Prototype Building, Finance, and Leadership.',
};

export default function LearningAcademyPage() {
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
