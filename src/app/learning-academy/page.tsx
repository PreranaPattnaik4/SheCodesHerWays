import React from 'react';
import type { Metadata } from 'next';
import Header from '@/components/header';
import Footer from '@/components/footer';
import LearningAcademyClient from '@/components/academy/learning-academy-client';

export const metadata: Metadata = {
  title: 'Learning Academy | SheCodesHerWay',
  description:
    'Explore 12 structured learning departments, 192 beginner-friendly tutorials, real-brand case studies (Bella Cult, Carmen, Essénora), and career-ready projects.',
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
