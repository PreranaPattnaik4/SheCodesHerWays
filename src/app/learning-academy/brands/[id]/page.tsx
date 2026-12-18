import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Header from '@/components/header';
import Footer from '@/components/footer';
import BrandCaseStudyClient from '@/components/academy/brand-case-study-client';
import { REAL_BRANDS } from '@/lib/learning-academy-data';

export function generateStaticParams() {
  return REAL_BRANDS.map((b) => ({ id: b.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const brandItem = REAL_BRANDS.find((b) => b.id === id);
  if (!brandItem) {
    return { title: 'Brand Case Study Not Found | SheCodesHerWay' };
  }
  return {
    title: `${brandItem.name} Case Study | SheCodesHerWay Learning Academy`,
    description: brandItem.summary,
  };
}

export default async function BrandCaseStudyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const brandItem = REAL_BRANDS.find((b) => b.id === id);

  if (!brandItem) {
    notFound();
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main className="flex-1">
        <BrandCaseStudyClient brandItem={brandItem} />
      </main>
      <Footer />
    </div>
  );
}
