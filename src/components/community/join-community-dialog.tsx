'use client';

import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import Logo from '../logo';
import { Github, Linkedin, Twitter, MessageCircle, ArrowRight, Heart } from 'lucide-react';
import Link from 'next/link';

interface JoinCommunityDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function JoinCommunityDialog({ open, onOpenChange }: JoinCommunityDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[94vw] max-w-[700px] sm:max-w-[700px] bg-[rgba(255,248,250,0.82)] dark:bg-[rgba(24,19,21,0.88)] backdrop-blur-[20px] backdrop-saturate-150 border border-white/80 dark:border-white/15 shadow-2xl shadow-pink-950/10 rounded-[24px] p-5 sm:p-6 sm:px-7 gap-3.5">
        <DialogHeader className="items-center text-center space-y-1 sm:space-y-1.5">
          <div className="scale-95 origin-center">
            <Logo />
          </div>
          <DialogTitle className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">Welcome to our Sangini Circle!</DialogTitle>
          <DialogDescription className="text-balance text-sm sm:text-base text-foreground/80 max-w-lg mx-auto leading-relaxed">
            Join a supportive community of women building their paths, leading their way, and leaving their marks.
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 my-1">
          {/* WhatsApp Card */}
          <div className="bg-primary/10 hover:bg-primary/15 transition-colors p-4 rounded-2xl border border-primary/20 text-center flex flex-col justify-between space-y-2.5">
            <div className="space-y-1.5">
              <div className="bg-primary text-primary-foreground w-10 h-10 rounded-full flex items-center justify-center mx-auto shadow-xs">
                <MessageCircle className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-base text-foreground">WhatsApp Community</h3>
              <p className="text-sm text-foreground/80 leading-relaxed">
                Get real-time updates, participate in discussions, and connect with peers directly.
              </p>
            </div>
            <Button asChild className="w-full font-bold shadow-xs mt-1" size="default">
              <Link href="https://chat.whatsapp.com/Fy0Zj24Z1vMJTIocK6DbUs" target="_blank" rel="noopener noreferrer">
                Join WhatsApp Group <ArrowRight className="ml-1.5 h-4 w-4" />
              </Link>
            </Button>
          </div>

          {/* Membership Card */}
          <div className="bg-accent/40 hover:bg-accent/60 transition-colors p-4 rounded-2xl border border-primary/20 text-center flex flex-col justify-between space-y-2.5">
            <div className="space-y-1.5">
              <div className="bg-[#E88AA5]/20 text-[#E88AA5] w-10 h-10 rounded-full flex items-center justify-center mx-auto shadow-xs">
                <Heart className="h-5 w-5 fill-[#E88AA5]" />
              </div>
              <h3 className="font-bold text-base text-foreground flex items-center justify-center gap-1">
                Official Membership
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Unlock exclusive mentorship, growth tracks, startup incubation & global network access.
              </p>
            </div>
            <Button asChild variant="outline" className="w-full font-semibold border-primary/40 hover:bg-primary/10 bg-background/50 backdrop-blur-xs mt-1" onClick={() => onOpenChange(false)}>
              <Link href="/member">
                Become a Member 💜
              </Link>
            </Button>
          </div>
        </div>

        {/* Follow Social Links */}
        <div className="space-y-1.5 text-center pt-0.5">
          <h4 className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/90">Follow our journey</h4>
          <div className="flex justify-center gap-3">
            <Button asChild variant="outline" size="icon" className="h-8 w-8 rounded-full border-primary/20 hover:text-primary hover:border-primary hover:bg-primary/10 transition-all">
              <Link href="https://www.linkedin.com/company/shecodesherway/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="icon" className="h-8 w-8 rounded-full border-primary/20 hover:text-primary hover:border-primary hover:bg-primary/10 transition-all">
              <Link href="https://x.com/preranakailash4" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                <Twitter className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="icon" className="h-8 w-8 rounded-full border-primary/20 hover:text-primary hover:border-primary hover:bg-primary/10 transition-all">
              <Link href="https://github.com/PreranaPattnaik4/SheCodesHerWay" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Github className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="text-center text-[10px] text-muted-foreground border-t border-border/40 pt-2">
          By joining, you agree to our community guidelines and values.
        </div>
      </DialogContent>
    </Dialog>
  );
}
