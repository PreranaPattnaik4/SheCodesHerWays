'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import LogoIcon from '@/components/logo-icon';
import {
  Heart,
  Users,
  BookOpen,
  Boxes,
  GraduationCap,
  Briefcase,
  Rocket,
  Award,
  Sparkles,
  Globe,
  CheckCircle2
} from 'lucide-react';

interface MemberHeroProps {
  onJoinClick?: () => void;
  onLearnMoreClick?: () => void;
}

export default function MemberHero({ onJoinClick, onLearnMoreClick }: MemberHeroProps) {
  // Smooth scroll handler if no prop provided
  const handleLearnMore = () => {
    if (onLearnMoreClick) {
      onLearnMoreClick();
    } else {
      const element = document.getElementById('benefits-section');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const heroBackgroundImage = "https://www.dropbox.com/scl/fi/lyq1bb14cbwtxwb44hudj/Untitled-design.png?rlkey=247bib80s8a56k51ao1yuzg4b&st=x89tctxz&raw=1";

  const benefitCards = [
    {
      icon: Users,
      title: "Connect",
      highlightText: "with like-minded women",
      description: "Build lasting friendships and networks with women in tech globally.",
    },
    {
      icon: BookOpen,
      title: "Learn",
      highlightText: "new skills & grow together",
      description: "Master AI literacy, coding, leadership, and entrepreneurship.",
    },
    {
      icon: Boxes,
      title: "Collaborate",
      highlightText: "on projects & share ideas",
      description: "Work on real-world portfolio products and open-source initiatives.",
    },
    {
      icon: GraduationCap,
      title: "Find Mentors",
      highlightText: "get guidance to grow",
      description: "Receive 1-on-1 career advice and resume reviews from industry experts.",
    },
    {
      icon: Briefcase,
      title: "Explore Opportunities",
      highlightText: "internships, jobs, events & more",
      description: "Access curated job boards, hiring partner referrals, and hackathons.",
    },
    {
      icon: Rocket,
      title: "Build Your Future",
      highlightText: "unlock new possibilities",
      description: "Step into leadership, host tech talks, and launch your dream career.",
    },
  ];

  return (
    <section className="relative w-full bg-[#FCFAF8] text-[#1F1F1F] overflow-hidden py-12 sm:py-16 lg:py-[100px] border-b border-[#5C9E7E]/15">
      {/* HERO BACKGROUND IMAGE */}
      <div className="absolute inset-0 z-0">
        <Image
          src={heroBackgroundImage}
          alt="SheCodesHerWays Hero Background"
          fill
          priority
          referrerPolicy="no-referrer"
          className="object-contain object-right opacity-80 sm:opacity-90 transition-opacity duration-300"
        />
        {/* Soft elegant overlay to ensure WCAG contrast and readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#FCFAF8] via-[#FCFAF8]/90 to-[#FCFAF8]/75 sm:via-[#FCFAF8]/85 sm:to-[#FCFAF8]/60 backdrop-blur-[1px]" />
      </div>

      {/* Decorative Blur Orbs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#F7E8EA]/60 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#5C9E7E]/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 pointer-events-none z-0" />

      <div className="relative z-10 mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-12">
        {/* TOP BAR: Header Placeholders for Logo & Badge */}
        <div className="flex items-center justify-between gap-4 mb-10 sm:mb-14 border-b border-[#5C9E7E]/20 pb-6 backdrop-blur-sm">
          {/* Top Left Corner: Logo Placeholder */}
          <div className="flex items-center gap-3">
            <div className="bg-[#5C9E7E] text-white p-2 sm:p-2.5 rounded-xl shadow-sm">
              <LogoIcon className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
            </div>
            <div>
              <span className="font-serif font-extrabold text-lg sm:text-xl text-[#1F1F1F] tracking-tight block leading-none">
                SheCodes<span className="text-[#E88AA5]">HerWays</span>
              </span>
              <span className="text-[10px] sm:text-xs font-semibold text-[#5C9E7E] uppercase tracking-wider block mt-0.5">
                Global Women in Tech Network
              </span>
            </div>
          </div>

          {/* Top Right Corner: Membership Badge Circular Placeholder */}
          <motion.div
            whileHover={{ scale: 1.05, rotate: 2 }}
            className="flex items-center gap-2.5 bg-[#FCFAF8]/90 border-2 border-[#5C9E7E]/30 rounded-full px-3.5 py-1.5 sm:px-4 sm:py-2 shadow-sm"
          >
            <div className="relative flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#5C9E7E] text-white shadow-inner">
              <Award className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </div>
            <div className="hidden xs:block text-left">
              <span className="text-[10px] sm:text-xs font-bold text-[#1F1F1F] block leading-none">
                Official Badge
              </span>
              <span className="text-[9px] sm:text-[10px] text-[#5C9E7E] font-bold block">
                SCHW • 2026 Member
              </span>
            </div>
          </motion.div>
        </div>

        {/* HERO CONTENT AREA (No right image card, clean layout over background image) */}
        <div className="max-w-3xl mx-auto lg:mx-0 py-4 sm:py-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center lg:items-start text-center lg:text-left"
          >
            {/* Top Small Handwritten Heading */}
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="font-serif italic text-xl sm:text-2xl md:text-3xl text-[#E88AA5] font-semibold mb-3 inline-flex items-center gap-2 tracking-wide"
            >
              Become a Member 💜
            </motion.span>

            {/* Large Hero Title */}
            <h1 className="font-serif font-extrabold text-4xl sm:text-5xl lg:text-6xl text-[#1F1F1F] tracking-tight leading-[1.15] mb-4">
              Join <span className="text-[#1F1F1F]">SheCodes</span>
              <span className="text-[#E88AA5]">HerWays</span>
            </h1>

            {/* Thin Divider with Small Heart Icon */}
            <div className="w-full max-w-xs flex items-center gap-3 my-4">
              <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#E88AA5]/60 to-[#E88AA5]/20" />
              <Heart className="h-4 w-4 text-[#E88AA5] fill-[#E88AA5]" aria-hidden="true" />
              <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#E88AA5]/60 to-[#E88AA5]/20" />
            </div>

            {/* Main Description */}
            <p className="text-xl sm:text-2xl font-semibold text-[#1F1F1F] leading-relaxed mb-4">
              Empowering women to learn, build, lead, and thrive through technology, AI, innovation, leadership, and entrepreneurship.
            </p>

            {/* Second Paragraph with Sage Green Highlighted Words */}
            <p className="text-base sm:text-lg text-[#1F1F1F]/85 leading-relaxed mb-8 max-w-2xl">
              Become part of a growing global community where women{" "}
              <span className="text-[#5C9E7E] font-bold">Connect</span>,{" "}
              <span className="text-[#5C9E7E] font-bold">Learn</span> new skills,{" "}
              <span className="text-[#5C9E7E] font-bold">Collaborate</span> on projects, find{" "}
              <span className="text-[#5C9E7E] font-bold">Mentors</span>, share{" "}
              <span className="text-[#5C9E7E] font-bold">Opportunities</span>, and build impactful{" "}
              <span className="text-[#5C9E7E] font-bold">Careers</span> in technology.
            </p>

            {/* Highlights Badge Ribbon */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-8">
              <span className="inline-flex items-center gap-1.5 bg-[#F7E8EA]/90 border border-[#E88AA5]/30 text-[#1F1F1F] text-xs font-semibold px-3 py-1 rounded-full shadow-2xs">
                <Sparkles className="h-3.5 w-3.5 text-[#E88AA5]" /> AI & Tech Literacy
              </span>
              <span className="inline-flex items-center gap-1.5 bg-[#FCFAF8]/90 border border-[#5C9E7E]/30 text-[#1F1F1F] text-xs font-semibold px-3 py-1 rounded-full shadow-2xs">
                <Globe className="h-3.5 w-3.5 text-[#5C9E7E]" /> Global Network
              </span>
              <span className="inline-flex items-center gap-1.5 bg-[#F7E8EA]/90 border border-[#5C9E7E]/30 text-[#1F1F1F] text-xs font-semibold px-3 py-1 rounded-full shadow-2xs">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#5C9E7E]" /> Free Membership
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 w-full sm:w-auto">
              <motion.button
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={onJoinClick}
                aria-label="Join as a Member"
                className="w-full sm:w-auto px-9 py-4 rounded-full bg-[#5C9E7E] hover:bg-[#4d866a] text-white font-bold text-base shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2"
              >
                <span>💚</span> Join as a Member
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleLearnMore}
                aria-label="Learn More"
                className="w-full sm:w-auto px-9 py-4 rounded-full border-2 border-[#5C9E7E] bg-[#FCFAF8]/80 text-[#5C9E7E] hover:bg-[#F7E8EA]/90 font-semibold text-base transition-all duration-300 flex items-center justify-center shadow-xs"
              >
                Learn More
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* BOTTOM BENEFITS SECTION */}
        <div id="benefits-section" className="pt-20 sm:pt-28">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <span className="text-xs font-bold text-[#5C9E7E] uppercase tracking-widest block mb-2">
              Member Experience & Growth
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#1F1F1F] tracking-tight">
              Why Join SheCodesHerWays?
            </h2>
            <p className="text-base sm:text-lg text-[#1F1F1F]/80 mt-3">
              Unlock exclusive opportunities, guidance, and community tracks tailored to support women in technology.
            </p>
          </div>

          {/* 6 Equally Spaced Feature Cards (Grid 2x3 on Mobile/Tablet, 3x2 on Desktop) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {benefitCards.map((card, index) => {
              const IconComponent = card.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="bg-[#FCFAF8]/90 backdrop-blur-sm border border-[#5C9E7E]/25 hover:border-[#5C9E7E]/60 p-6 sm:p-7 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 group flex flex-col justify-between"
                >
                  <div>
                    {/* Minimal Icon in Sage Green */}
                    <div className="bg-[#F7E8EA] group-hover:bg-[#5C9E7E]/15 p-3.5 rounded-2xl w-fit text-[#5C9E7E] transition-all duration-300 group-hover:scale-110 mb-5">
                      <IconComponent className="h-6 w-6 stroke-[2]" aria-hidden="true" />
                    </div>

                    {/* Card Title */}
                    <h3 className="text-xl font-bold text-[#1F1F1F] mb-1 leading-snug">
                      {card.title}
                    </h3>
                    
                    <span className="text-xs font-semibold text-[#5C9E7E] block mb-3">
                      {card.highlightText}
                    </span>

                    {/* Short Description */}
                    <p className="text-sm text-[#1F1F1F]/80 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* BOTTOM TAGLINE */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 sm:mt-24 text-center flex items-center justify-center gap-3 sm:gap-4 border-t border-[#5C9E7E]/20 pt-10"
        >
          <Heart className="h-5 w-5 text-[#E88AA5] fill-[#E88AA5] animate-pulse" aria-hidden="true" />
          <p className="font-serif italic text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#1F1F1F] tracking-tight">
            Empower Her. Empower All.
          </p>
          <Heart className="h-5 w-5 text-[#E88AA5] fill-[#E88AA5] animate-pulse" aria-hidden="true" />
        </motion.div>

      </div>
    </section>
  );
}
