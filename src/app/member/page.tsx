'use client';

import React, { useState, useRef } from 'react';
import Header from '@/components/header';
import Footer from '@/components/footer';
import LogoIcon from '@/components/logo-icon';
import { brand } from '@/lib/brand';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import html2canvas from 'html2canvas';
import Link from 'next/link';
import {
  Sparkles,
  Users,
  Bot,
  Laptop,
  Rocket,
  GraduationCap,
  Network,
  Mic,
  Trophy,
  Briefcase,
  Sprout,
  BookOpen,
  Megaphone,
  CreditCard,
  FileText,
  Globe,
  CheckCircle2,
  Download,
  Share2,
  Linkedin,
  Copy,
  Heart,
  Check,
  Calendar,
  UserCheck,
  Award,
  ArrowRight
} from 'lucide-react';

export default function BecomeAMemberPage() {
  const { toast } = useToast();
  const [memberName, setMemberName] = useState('YOUR NAME');
  const [welcomeModalOpen, setWelcomeModalOpen] = useState(false);
  const [copiedPost, setCopiedPost] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const cardSectionRef = useRef<HTMLDivElement>(null);

  // Unique Member ID
  const [memberId] = useState(() => `SCHW-2026-${Math.floor(1000 + Math.random() * 9000)}`);

  const benefits = [
    { emoji: "💜", title: "Join a global women-in-tech community", desc: "Connect with peers, leaders, and allies worldwide in an inclusive, supportive environment." },
    { emoji: "🤖", title: "Learn Artificial Intelligence & Emerging Technologies", desc: "Master Generative AI, machine learning, prompt engineering, and cutting-edge digital skills." },
    { emoji: "💻", title: "Participate in hands-on workshops and bootcamps", desc: "Attend live bootcamps, technical masterclasses, and interactive coding labs." },
    { emoji: "🚀", title: "Build real-world projects with the community", desc: "Collaborate on portfolio-worthy open-source products and community tools." },
    { emoji: "👩‍🏫", title: "Connect with mentors and industry experts", desc: "Get 1-on-1 career guidance, resume reviews, and advice from experienced leaders." },
    { emoji: "🤝", title: "Network with professionals and peers", desc: "Expand your professional network through special interest circles and global chapters." },
    { emoji: "🎤", title: "Access speaking and leadership opportunities", desc: "Present at tech panels, host workshops, and step into community leadership roles." },
    { emoji: "🏆", title: "Participate in hackathons and innovation challenges", desc: "Solve real-world challenges, build innovative solutions, and win exciting recognition." },
    { emoji: "💼", title: "Discover internships, jobs, and career opportunities", desc: "Access our exclusive job board, referral networks, and hiring partner events." },
    { emoji: "🌱", title: "Join startup and entrepreneurship programs", desc: "Turn your tech ideas into scalable startups with founder guidance and incubation support." },
    { emoji: "📚", title: "Access exclusive learning resources", desc: "Download curated tech roadmaps, interview prep toolkits, and code templates." },
    { emoji: "📢", title: "Volunteer and contribute to community initiatives", desc: "Give back, mentor newcomers, and lead community tracks that make a lasting impact." },
    { emoji: "🎖️", title: "Receive an Official Digital Membership Card", desc: "Get a personalized digital badge to display on your portfolio and social media." },
    { emoji: "📄", title: "Download your Membership Certificate (Coming Soon)", desc: "Verifiable official membership certificate of active participation.", badge: "Coming Soon" },
    { emoji: "🌍", title: "Become part of the SheCodesHerWays mission to empower women through technology.", desc: "Help break barriers and empower the next generation of women in technology." }
  ];

  const suggestedPost = `Proud to be an official member of SheCodesHerWays! 💜

I'm excited to join a community dedicated to empowering women through technology, AI, innovation, leadership, and entrepreneurship.

Looking forward to learning, building impactful projects, collaborating with inspiring people, and supporting more women in technology.

Join the community and grow with us!

#SheCodesHerWays #WomenInTech #WomenInAI #AI #Innovation #Leadership #Community #TechForGood`;

  const handleJoinClick = () => {
    setWelcomeModalOpen(true);
  };

  const handleCreateCardClick = () => {
    setWelcomeModalOpen(false);
    if (cardSectionRef.current) {
      cardSectionRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const downloadPNG = async () => {
    if (!cardRef.current) return;
    try {
      setIsGenerating(true);
      const canvas = await html2canvas(cardRef.current, {
        scale: 3,
        useCORS: true,
        backgroundColor: null,
      });
      const image = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = image;
      link.download = `${(memberName || 'Member').replace(/\s+/g, '_')}_SheCodesHerWays_MemberCard.png`;
      link.click();
      toast({
        title: "Download Started! 💜",
        description: "Your Official Membership Card PNG has been saved.",
      });
    } catch (err) {
      console.error(err);
      toast({
        title: "Error Generating Image",
        description: "Could not generate card image. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadPDF = () => {
    window.print();
  };

  const copyPostText = () => {
    navigator.clipboard.writeText(suggestedPost);
    setCopiedPost(true);
    toast({
      title: "Post Copied to Clipboard! 📋",
      description: "Ready to paste into LinkedIn or social media.",
    });
    setTimeout(() => setCopiedPost(false), 3000);
  };

  const shareLinkedIn = () => {
    navigator.clipboard.writeText(suggestedPost);
    const url = `https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(suggestedPost)}`;
    window.open(url, '_blank');
  };

  const shareSocial = () => {
    if (navigator.share) {
      navigator.share({
        title: 'SheCodesHerWays Membership',
        text: suggestedPost,
        url: 'https://www.shecodesherways.com',
      }).catch(() => {});
    } else {
      copyPostText();
    }
  };

  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <Header />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-gradient-to-b from-primary/10 via-secondary/40 to-background border-b border-primary/10 py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/15 via-transparent to-transparent -z-10"></div>
          
          <div className="container mx-auto max-w-5xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 border border-primary/20 px-4 py-1.5 text-sm font-semibold text-primary mb-6 backdrop-blur-sm">
              <Sparkles className="h-4 w-4 text-primary" /> Official SheCodesHerWays Membership
            </div>
            
            <h1 className="font-headline text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-foreground mb-3">
              Become a Member
            </h1>
            <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-6">
              Join SheCodesHerWays
            </h2>

            <p className="text-xl sm:text-2xl font-semibold text-foreground/90 max-w-3xl mx-auto mb-6 leading-relaxed">
              Empowering women to learn, build, lead, and thrive through technology, AI, innovation, and entrepreneurship.
            </p>

            <p className="text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-6">
              Become part of a growing global community where women connect, learn new skills, collaborate on projects, find mentors, share opportunities, and build impactful careers in technology.
            </p>

            <p className="text-base sm:text-lg font-medium text-primary/90 max-w-3xl mx-auto leading-relaxed mb-10 italic">
              Whether you&apos;re a student, beginner, professional, researcher, founder, or simply passionate about technology—you belong here.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                onClick={handleJoinClick}
                size="lg"
                className="w-full sm:w-auto text-lg px-8 py-6 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold shadow-lg hover:shadow-xl transition-all duration-200"
              >
                💜 Join as a Member
              </Button>
            </div>
          </div>
        </section>

        {/* MAIN CONTAINER WITH MATCHED CARD DESIGN */}
        <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8 max-w-7xl">
          {/* WHY JOIN SHECODESHERWAYS? */}
          <section className="py-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="font-headline text-3xl sm:text-4xl font-bold text-foreground mb-4">
                Why Join SheCodesHerWays?
              </h2>
              <p className="text-lg text-muted-foreground">
                As a member, you&apos;ll gain access to a supportive community designed to help women grow personally and professionally.
              </p>
            </div>

            <div className="mb-12">
              <h3 className="text-2xl font-bold text-primary mb-8 text-center font-headline">
                Member Benefits
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {benefits.map((benefit, index) => (
                  <Card key={index} className="border-primary/20 bg-card hover:border-primary/50 transition-all duration-200 hover:shadow-md flex flex-col justify-between">
                    <CardHeader className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="text-2xl p-2.5 rounded-xl bg-primary/10 text-primary border border-primary/20 flex-shrink-0">
                          {benefit.emoji}
                        </div>
                        <div className="flex-1 space-y-1">
                          <CardTitle className="text-base font-bold text-foreground leading-snug">
                            {benefit.title}
                          </CardTitle>
                          {benefit.desc && (
                            <p className="text-xs text-muted-foreground leading-relaxed pt-1">
                              {benefit.desc}
                            </p>
                          )}
                          {benefit.badge && (
                            <Badge variant="outline" className="mt-2 text-xs bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950 dark:text-amber-300">
                              {benefit.badge}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </div>
          </section>

          <Separator className="my-12" />

          {/* JOIN IN ONE CLICK */}
          <section className="py-8">
            <Card className="border-primary/30 bg-gradient-to-br from-primary/10 via-secondary/30 to-accent/20 p-8 sm:p-12 text-center rounded-2xl shadow-lg relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent pointer-events-none"></div>
              
              <div className="relative z-10 max-w-3xl mx-auto">
                <h2 className="font-headline text-3xl sm:text-4xl font-extrabold text-foreground mb-4">
                  Join in One Click
                </h2>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 my-8 text-base sm:text-lg text-foreground font-semibold">
                  <div className="flex items-center gap-2 bg-background/80 border border-primary/20 px-5 py-2.5 rounded-full shadow-sm">
                    <CheckCircle2 className="h-5 w-5 text-primary" /> No application.
                  </div>
                  <div className="flex items-center gap-2 bg-background/80 border border-primary/20 px-5 py-2.5 rounded-full shadow-sm">
                    <CheckCircle2 className="h-5 w-5 text-primary" /> No approval process.
                  </div>
                  <div className="flex items-center gap-2 bg-background/80 border border-primary/20 px-5 py-2.5 rounded-full shadow-sm">
                    <CheckCircle2 className="h-5 w-5 text-primary" /> No waiting.
                  </div>
                </div>

                <p className="text-lg sm:text-xl text-muted-foreground mb-8">
                  Simply click below to become a member.
                </p>

                <Button
                  onClick={handleJoinClick}
                  size="lg"
                  className="text-lg px-10 py-7 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold shadow-xl hover:scale-105 transition-all duration-200"
                >
                  💜 Join as a Member
                </Button>
              </div>
            </Card>
          </section>

          <Separator className="my-12" />

          {/* CREATE YOUR MEMBERSHIP CARD */}
          <section ref={cardSectionRef} className="py-8">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <Badge variant="outline" className="mb-3 border-primary/30 text-primary bg-primary/10 px-4 py-1 text-sm">
                Digital Membership Badge
              </Badge>
              <h2 className="font-headline text-3xl sm:text-4xl font-bold text-foreground mb-3">
                Create Your Membership Card
              </h2>
            </div>

            <Card className="border-primary/20 bg-card shadow-xl max-w-3xl mx-auto p-6 sm:p-10 rounded-2xl">
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-foreground mb-2">
                    Enter Your Name
                  </label>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Input
                      type="text"
                      value={memberName}
                      onChange={(e) => setMemberName(e.target.value)}
                      placeholder="YOUR NAME"
                      className="text-lg py-6 rounded-xl border-primary/30 focus-visible:ring-primary font-medium bg-background"
                    />
                    <Button
                      onClick={() => {
                        toast({
                          title: "Membership Card Updated! ✨",
                          description: `Name set to "${memberName || 'YOUR NAME'}"`,
                        });
                      }}
                      className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl py-6 px-6 font-semibold"
                    >
                      💜 Generate Membership Card
                    </Button>
                  </div>
                </div>
              </div>

              {/* OFFICIAL MEMBERSHIP CARD DISPLAY */}
              <div className="mt-10 pt-6 border-t border-border">
                <h3 className="text-center font-bold text-muted-foreground uppercase tracking-wider text-xs mb-6">
                  Official Membership Card
                </h3>

                <div className="flex justify-center">
                  {/* CARD CONTAINER FOR PNG EXPORT */}
                  <div
                    ref={cardRef}
                    id="official-membership-card"
                    className="w-full max-w-md aspect-[1.586/1] rounded-2xl bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-950 text-white p-6 sm:p-7 shadow-2xl relative overflow-hidden border border-emerald-500/40 flex flex-col justify-between"
                    style={{ printColorAdjust: 'exact' }}
                  >
                    <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-emerald-500/20 rounded-full blur-2xl pointer-events-none"></div>
                    <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-teal-500/20 rounded-full blur-2xl pointer-events-none"></div>
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none"></div>

                    {/* Header Row */}
                    <div className="relative z-10 flex items-center justify-between border-b border-emerald-500/30 pb-3">
                      <div className="flex items-center gap-2">
                        <div className="bg-emerald-500/20 p-2 rounded-xl border border-emerald-400/30">
                          <LogoIcon className="h-6 w-6 text-emerald-300" />
                        </div>
                        <div>
                          <h4 className="font-headline font-extrabold text-xl tracking-tight text-white leading-none">
                            SheCodesHerWays
                          </h4>
                          <span className="text-[10px] text-emerald-300 tracking-wider font-semibold uppercase">
                            Women in Tech Global Network
                          </span>
                        </div>
                      </div>
                      <Badge className="bg-emerald-500/30 text-emerald-200 border border-emerald-400/40 text-[10px] font-bold tracking-wider px-2.5 py-0.5 rounded-full uppercase">
                        OFFICIAL MEMBER
                      </Badge>
                    </div>

                    {/* Center Name Row */}
                    <div className="relative z-10 py-2">
                      <span className="text-[10px] text-emerald-300 uppercase tracking-widest font-semibold block mb-0.5">
                        Member Name
                      </span>
                      <h3 className="font-headline font-bold text-2xl sm:text-3xl text-white tracking-wide truncate drop-shadow-md">
                        {memberName || 'YOUR NAME'}
                      </h3>
                      <p className="text-[10px] sm:text-[11px] text-emerald-200/90 mt-1 font-medium leading-snug">
                        Empowering Women Through
                        <br />
                        Technology • AI • Innovation
                        <br />
                        Leadership • Entrepreneurship
                      </p>
                    </div>

                    {/* Footer Row */}
                    <div className="relative z-10 border-t border-emerald-500/30 pt-3 flex items-end justify-between text-[11px]">
                      <div>
                        <span className="text-emerald-400 text-[9px] uppercase font-semibold block">Member Since</span>
                        <span className="font-bold text-white text-sm">2026</span>
                      </div>
                      <div className="text-center">
                        <span className="text-emerald-400 text-[9px] uppercase font-semibold block">Member ID</span>
                        <span className="font-mono text-emerald-200 text-xs font-semibold">{memberId}</span>
                      </div>
                      <div className="text-right">
                        <span className="font-bold text-emerald-300 text-xs">www.shecodesherways.com</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-8">
                  <h4 className="text-sm font-bold text-foreground mb-4 text-center uppercase tracking-wide">
                    Actions
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <Button
                      onClick={downloadPNG}
                      disabled={isGenerating}
                      className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl py-5 text-sm font-semibold flex items-center justify-center gap-2"
                    >
                      <Download className="h-4 w-4" /> 💜 Download PNG
                    </Button>

                    <Button
                      onClick={downloadPDF}
                      variant="outline"
                      className="border-primary/30 rounded-xl py-5 text-sm font-semibold flex items-center justify-center gap-2"
                    >
                      <FileText className="h-4 w-4" /> 📄 Download PDF
                    </Button>

                    <Button
                      onClick={shareLinkedIn}
                      variant="outline"
                      className="border-primary/30 hover:border-primary rounded-xl py-5 text-sm font-semibold flex items-center justify-center gap-2"
                    >
                      <Linkedin className="h-4 w-4 text-sky-600" /> 🔗 Share on LinkedIn
                    </Button>

                    <Button
                      onClick={shareSocial}
                      variant="outline"
                      className="border-primary/30 hover:border-primary rounded-xl py-5 text-sm font-semibold flex items-center justify-center gap-2"
                    >
                      <Share2 className="h-4 w-4 text-primary" /> 📱 Share on Social Media
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </section>

          <Separator className="my-12" />

          {/* SHARE YOUR ACHIEVEMENT */}
          <section className="py-8">
            <div className="text-center max-w-3xl mx-auto mb-8">
              <h2 className="font-headline text-2xl sm:text-3xl font-bold text-foreground mb-2">
                Share Your Achievement
              </h2>
            </div>

            <Card className="border-primary/20 bg-card shadow-md max-w-4xl mx-auto">
              <CardHeader className="flex flex-row items-center justify-between pb-2 border-b border-border">
                <CardTitle className="text-base font-bold flex items-center gap-2 text-primary">
                  <Linkedin className="h-5 w-5 text-sky-600" /> Suggested LinkedIn Post
                </CardTitle>
                <Button
                  onClick={copyPostText}
                  variant="ghost"
                  size="sm"
                  className="text-primary hover:bg-primary/10"
                >
                  {copiedPost ? <Check className="h-4 w-4 text-emerald-600 mr-1" /> : <Copy className="h-4 w-4 mr-1" />}
                  {copiedPost ? 'Copied!' : 'Copy Post Text'}
                </Button>
              </CardHeader>
              <CardContent className="pt-4">
                <pre className="whitespace-pre-wrap font-sans text-sm text-foreground bg-muted/30 p-4 rounded-xl border border-border leading-relaxed">
                  {suggestedPost}
                </pre>
              </CardContent>
            </Card>
          </section>

          <Separator className="my-12" />

          {/* WHAT'S NEXT? */}
          <section className="py-8">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <h2 className="font-headline text-3xl sm:text-4xl font-bold text-foreground mb-3">
                What&apos;s Next?
              </h2>
              <p className="text-muted-foreground text-base sm:text-lg">
                After becoming a member, you can:
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {[
                { label: "Explore Community", icon: <Users className="h-5 w-5" />, href: "/community" },
                { label: "Join Events", icon: <Calendar className="h-5 w-5" />, href: "/sangini-udaan" },
                { label: "Start Learning", icon: <BookOpen className="h-5 w-5" />, href: "/knowledge-hub" },
                { label: "Meet Mentors", icon: <UserCheck className="h-5 w-5" />, href: "/mentor" },
                { label: "Build AI Projects", icon: <Bot className="h-5 w-5" />, href: "/ai-coaching" },
                { label: "Volunteer", icon: <Heart className="h-5 w-5" />, href: "/apply" },
                { label: "Join Hackathons", icon: <Trophy className="h-5 w-5" />, href: "/sangini-udaan" },
                { label: "Earn Community Recognition", icon: <Award className="h-5 w-5" />, href: "/impact-ecosystem" },
                { label: "Become a Mentor", icon: <GraduationCap className="h-5 w-5" />, href: "/mentor" },
                { label: "Become a Speaker", icon: <Mic className="h-5 w-5" />, href: "/contact" },
                { label: "Grow Your Career", icon: <Briefcase className="h-5 w-5" />, href: "/careers" },
              ].map((item, idx) => (
                <Link key={idx} href={item.href}>
                  <Card className="h-full border-primary/20 hover:border-primary hover:bg-primary/5 transition-all duration-200 group cursor-pointer p-4 text-center flex flex-col items-center justify-center gap-3 bg-card">
                    <div className="p-3 rounded-full bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                      {item.icon}
                    </div>
                    <span className="font-bold text-sm text-foreground group-hover:text-primary">
                      {item.label}
                    </span>
                  </Card>
                </Link>
              ))}
            </div>
          </section>

          <Separator className="my-12" />

          {/* OUR MISSION */}
          <section className="py-8">
            <Card className="border-primary/30 bg-gradient-to-br from-primary/10 via-card to-accent/10 p-8 sm:p-12 text-center rounded-2xl shadow-md">
              <div className="max-w-4xl mx-auto">
                <h2 className="font-headline text-3xl sm:text-4xl font-extrabold text-foreground mb-6">
                  Our Mission
                </h2>

                <p className="text-xl sm:text-2xl text-foreground leading-relaxed font-semibold mb-6">
                  At <strong className="text-primary font-bold">SheCodesHerWays</strong>, we believe every woman deserves the opportunity to learn, innovate, lead, and succeed in technology.
                </p>

                <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-3xl mx-auto mb-8">
                  Together, we&apos;re building a supportive ecosystem where women can confidently shape the future of AI, technology, and entrepreneurship.
                </p>

                <div className="inline-block bg-primary text-primary-foreground px-8 py-4 rounded-full text-xl sm:text-2xl font-bold shadow-lg">
                  💜 Welcome to the SheCodesHerWays Family.
                </div>
              </div>
            </Card>
          </section>
        </div>
      </main>

      {/* WELCOME POPUP MODAL */}
      <Dialog open={welcomeModalOpen} onOpenChange={setWelcomeModalOpen}>
        <DialogContent className="sm:max-w-xl bg-card border-primary/30 p-8">
          <DialogHeader className="text-center items-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center mb-4 shadow-md text-3xl">
              🎉
            </div>
            <DialogTitle className="font-headline text-2xl sm:text-3xl font-extrabold text-foreground">
              Welcome to SheCodesHerWays!
            </DialogTitle>
            <DialogDescription className="text-base font-bold text-primary mt-2">
              Congratulations!
            </DialogDescription>
          </DialogHeader>

          <div className="py-2 text-center text-muted-foreground text-base leading-relaxed space-y-3">
            <p className="font-medium text-foreground">
              You are now an official member of the SheCodesHerWays community.
            </p>
            <p>
              We&apos;re excited to have you join our mission of empowering women through technology, AI, innovation, leadership, and entrepreneurship.
            </p>
            <p>
              Explore events, learning opportunities, mentorship, projects, and connect with an amazing community.
            </p>
            <div className="font-bold text-primary text-lg pt-2">
              Welcome aboard! 🚀💜
            </div>
          </div>

          <div className="space-y-3 pt-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground text-center">
              Continue
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Button asChild variant="outline" className="justify-start gap-2 border-primary/30 py-5 font-semibold">
                <Link href="/community">
                  <Users className="h-4 w-4 text-primary" /> Explore Community
                </Link>
              </Button>

              <Button asChild variant="outline" className="justify-start gap-2 border-primary/30 py-5 font-semibold">
                <Link href="/sangini-udaan">
                  <Calendar className="h-4 w-4 text-primary" /> Explore Events
                </Link>
              </Button>

              <Button asChild variant="outline" className="justify-start gap-2 border-primary/30 py-5 font-semibold">
                <Link href="/knowledge-hub">
                  <BookOpen className="h-4 w-4 text-primary" /> Start Learning
                </Link>
              </Button>

              <Button onClick={handleCreateCardClick} className="bg-primary hover:bg-primary/90 text-primary-foreground justify-start gap-2 py-5 font-bold">
                <CreditCard className="h-4 w-4" /> Create Membership Card
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
}
