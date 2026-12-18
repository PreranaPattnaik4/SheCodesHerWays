'use client';


import Header from '@/components/header';
import Footer from '@/components/footer';
import Faq from '@/components/faq';

export default function FAQPage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main className="flex-1">
        <section className="bg-secondary py-16 md:py-24">
            <div className="container mx-auto px-4 text-center">
                <h1 className="font-headline text-4xl font-bold md:text-6xl">Frequently Asked Questions</h1>
                <p className="mt-4 max-w-3xl mx-auto text-xl text-foreground/80 leading-relaxed">
                    Find answers to your questions about SheCodesHerWay, our programs, and how to get involved.
                </p>
            </div>
        </section>

        <section className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
            <Faq showAll={true} />
        </section>
      </main>
      <Footer />
    </div>
  );
}
