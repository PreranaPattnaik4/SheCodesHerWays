import React from 'react';
import type { Metadata } from 'next';
import Header from '@/components/header';
import Footer from '@/components/footer';
import EntrepreneurPathClient from '@/components/academy/entrepreneur-path-client';

export const metadata: Metadata = {
  title: 'Entrepreneur Path – From Idea to Impact | SheCodesHerWay',
  description:
    'Turn Your Ideas Into Opportunities. Build, Launch and Grow Your Business. A practical 6-stage learning journey for women entrepreneurs covering business validation, planning, finance, branding, marketing, and AI.',
};

export default function EntrepreneurPathPage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main className="flex-1">
        <EntrepreneurPathClient />
      </main>
      <Footer />
    </div>
  );
}
