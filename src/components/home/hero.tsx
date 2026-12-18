"use client";

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Link from 'next/link';
import { brand } from '@/lib/brand';
import { ArrowRight, Users, Heart } from 'lucide-react';
import JoinCommunityDialog from '@/components/community/join-community-dialog';

export default function Hero() {
  const [communityOpen, setCommunityOpen] = useState(false);
  const heroImage = PlaceHolderImages.find((p) => p.id === 'hero-background');

  return (
    <>
      <section className="relative min-h-[calc(100vh-4rem)] w-full flex items-center py-16 sm:py-20">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        <div className="relative z-10 container mx-auto px-4 text-center text-foreground">
          <h1 className="font-headline text-5xl font-extrabold tracking-tight drop-shadow-md sm:text-6xl md:text-7xl lg:text-8xl">
            {brand.name}
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-xl font-medium leading-relaxed drop-shadow-sm md:text-2xl">
            {brand.mission}
          </p>
          
          <div className="mt-10 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 max-w-3xl mx-auto">
            <Button asChild size="lg" className="rounded-full shadow-md font-bold px-7">
              <Link href="/sangini-udaan">
                Explore {brand.programName}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>

            <Button asChild size="lg" variant="outline" className="rounded-full font-bold px-7 border-primary/40 bg-background/80 hover:bg-primary/10 shadow-sm">
              <Link href="/member" className="flex items-center gap-2">
                <Heart className="h-4 w-4 text-[#E88AA5] fill-[#E88AA5]" />
                Become a Member
              </Link>
            </Button>

            <Button 
              size="lg" 
              onClick={() => setCommunityOpen(true)}
              className="rounded-full shadow-md bg-primary text-primary-foreground hover:bg-primary/90 font-bold px-7"
            >
              <Users className="mr-2 h-5 w-5" />
              Join Community
            </Button>
          </div>
        </div>
      </section>

      <JoinCommunityDialog open={communityOpen} onOpenChange={setCommunityOpen} />
    </>
  );
}
