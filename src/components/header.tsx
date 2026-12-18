"use client";
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Logo from '@/components/logo';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ChevronDown, Menu, Users } from 'lucide-react';
import React, { useState } from 'react';
import JoinCommunityDialog from './community/join-community-dialog';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/sangini-udaan', label: 'Our Program' },
  { href: '/entrepreneur-path', label: 'Entrepreneur Path' },
  { href: '/learning-academy', label: 'Academy' },
  { href: '/knowledge-hub', label: 'Knowledge Hub' },
  { href: '/ai-coaching', label: 'AI Coaching' },
  { href: '/blog', label: 'Our Blogs' },
];

const aboutLinks = [
  { href: '/about', label: 'About Us' },
  { href: '/impact-ecosystem', label: 'Impact' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [aboutMobileOpen, setAboutMobileOpen] = useState(false);
  const [communityOpen, setCommunityOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
          <Logo />
          <nav className="hidden items-center space-x-3 xl:space-x-5 font-medium lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center gap-2 text-[13px] xl:text-sm text-foreground/80 transition-colors hover:text-primary whitespace-nowrap shrink-0"
              >
                {link.label}
              </Link>
            ))}

            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 text-[13px] xl:text-sm text-foreground/80 transition-colors hover:text-primary whitespace-nowrap shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm py-1">
                <span>About</span>
                <ChevronDown className="h-3.5 w-3.5 opacity-75" />
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                sideOffset={8}
                className="w-44 rounded-xl border border-border/70 bg-white/95 backdrop-blur-md p-1.5 shadow-lg"
              >
                {aboutLinks.map((item) => (
                  <DropdownMenuItem key={item.href} asChild className="cursor-pointer rounded-lg px-3 py-2 text-sm font-medium">
                    <Link href={item.href} className="w-full">
                      {item.label}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>
          <div className="flex items-center gap-3">
            <div className="hidden lg:flex items-center gap-2">
              <Button asChild variant="outline" className="rounded-full font-semibold border-primary/30 hover:bg-primary/10 whitespace-nowrap">
                <Link href="/member">
                  Become a Member
                </Link>
              </Button>
              <Button onClick={() => setCommunityOpen(true)} className="rounded-full shadow-md bg-primary text-primary-foreground hover:bg-primary/90 font-bold whitespace-nowrap">
                <Users className="mr-2 h-4 w-4" />
                Join Community
              </Button>
            </div>
            
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="outline" size="icon">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-full h-full bg-background/60 backdrop-blur overflow-y-auto">
                <div className="flex flex-col items-center justify-center min-h-full gap-8 py-10">
                  <Logo />
                  <nav className="flex flex-col gap-4 text-center items-center">
                    {navLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className="flex items-center gap-2 text-2xl font-medium text-foreground/80 transition-colors hover:text-primary"
                      >
                        {link.label}
                      </Link>
                    ))}
                    <div className="flex flex-col items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setAboutMobileOpen((prev) => !prev)}
                        className="flex items-center gap-1.5 text-2xl font-medium text-foreground/80 transition-colors hover:text-primary"
                      >
                        <span>About</span>
                        <ChevronDown
                          className={`h-5 w-5 transition-transform duration-200 ${
                            aboutMobileOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {aboutMobileOpen && (
                        <div className="flex flex-col items-center gap-2.5 pt-1 pb-2">
                          {aboutLinks.map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              onClick={() => setOpen(false)}
                              className="text-lg font-medium text-foreground/75 transition-colors hover:text-primary"
                            >
                              {item.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  </nav>
                  <div className="flex flex-col gap-3 w-full max-w-xs mt-4">
                    <Button asChild variant="outline" size="lg" className="rounded-full font-semibold border-primary/30 hover:bg-primary/10 w-full" onClick={() => setOpen(false)}>
                      <Link href="/member">
                        Become a Member
                      </Link>
                    </Button>
                    <Button onClick={() => { setOpen(false); setCommunityOpen(true); }} size="lg" className="rounded-full w-full shadow-md bg-primary text-primary-foreground hover:bg-primary/90 font-bold">
                      <Users className="mr-2 h-5 w-5" />
                      Join Community
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
      <JoinCommunityDialog open={communityOpen} onOpenChange={setCommunityOpen} />
    </>
  );
}
