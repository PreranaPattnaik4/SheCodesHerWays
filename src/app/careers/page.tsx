'use client';


import Header from '@/components/header';
import Footer from '@/components/footer';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Briefcase, HeartHandshake, Handshake, ArrowRight, ClipboardList, UserCheck, Zap, CheckCircle2, Users, Award, Linkedin, FileText, Heart, BrainCircuit, Info } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';

const opportunities = [
    {
        icon: Briefcase,
        title: "Internship Program",
        description: "Gain real-world skills and hands-on experience by joining our training-based internship. Work on live projects, receive mentorship, and get certified.",
        cta: "Explore Internships",
        href: "/internship"
    },
    {
        icon: HeartHandshake,
        title: "Become a Mentor",
        description: "Are you a student or professional passionate about giving back? Guide and inspire the next generation of women leaders and creators.",
        cta: "Apply to be a Mentor",
        href: "/mentor"
    },
    {
        icon: Handshake,
        title: "Join Our Core Team",
        description: "Are you passionate about our mission? We're looking for dedicated individuals to join our core team and drive our initiatives forward.",
        cta: "Join Our Core Team",
        href: "/partner"
    }
];

const responsibilities = [
    {
        icon: BrainCircuit,
        title: "Early Core Contributor Responsibilities",
        points: [
            "Take full ownership of high-impact modules and features.",
            "Build specialized tools, creative assets, and strategic systems from the ground up.",
            "Work independently to contribute expertise and help scale our mission.",
            "Lead 'zero-to-one' development on key platform components.",
            "Shape the future of the SheCodesHerWay platform through direct contributions.",
        ]
    },
    {
        icon: Zap,
        title: "Core Team Responsibilities",
        points: [
            "Drive strategic initiatives and contribute to program development.",
            "Help manage community engagement, events, and communications.",
            "Collaborate on platform growth, partnerships, and outreach efforts.",
            "Take ownership of key areas and contribute to operational excellence.",
            "Uphold the mission and values of SheCodesHerWay in all activities.",
        ]
    },
    {
        icon: ClipboardList,
        title: "Internship Responsibilities",
        points: [
            "Contribute to live projects in your chosen domain (Tech, Design, Content, etc.).",
            "Collaborate with team members and mentors to achieve project goals.",
            "Participate actively in learning sessions and workshops.",
            "Complete assigned tasks and deliverables within the specified timelines.",
            "Engage with the community and share your learning journey."
        ],
        comingSoon: true,
    },
    {
        icon: UserCheck,
        title: "Mentor Responsibilities",
        points: [
            "Provide one-on-one or group guidance to program participants.",
            "Share industry knowledge, experience, and career advice.",
            "Participate in mentorship circles and Q&A sessions.",
            "Help mentees set and achieve their personal and professional goals.",
            "Offer constructive feedback and encouragement.",
        ],
        comingSoon: true,
    },
]

export default function CareersPage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main className="flex-1">
        <section className="bg-secondary py-16 md:py-24">
            <div className="container mx-auto px-4 text-center">
                <h1 className="font-headline text-4xl font-bold md:text-6xl">Grow With SheCodesHerWay</h1>
                <p className="mt-4 max-w-3xl mx-auto text-xl text-foreground/80 leading-relaxed">
                    Join our mission to build a world where every woman has the opportunity to soar. Explore how you can contribute. Where Passion Meets Purpose to Build Something Meaningful Together
                </p>
            </div>
        </section>

        <section className="bg-muted/50 py-20">
             <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <Card className="max-w-4xl mx-auto shadow-2xl bg-gradient-to-br from-background via-accent/10 to-background">
                    <CardHeader className="text-center p-8 md:p-12">
                        <CardTitle className="font-headline text-3xl md:text-4xl">
                          Early Core Contributor Application | SheCodesHerWay
                        </CardTitle>
                        <CardDescription className="text-lg md:text-xl pt-4 text-foreground/80 leading-relaxed">
                           Join the founding circle of SheCodesHerWay. We are looking for passionate individuals—including students, freshers, and working professionals—to join us as Early Core Contributors on a part-time basis.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="px-8 md:px-12 pb-12">
                        <div className="prose dark:prose-invert max-w-none text-foreground/90">
                            <p>
                                In this role, you will take full ownership of high-impact modules, building specialized tools, creative assets, and strategic systems from the ground up. As a Core Contributor, you will work independently in a dedicated local environment, contributing your expertise to help scale our mission.
                            </p>
                            <p className="font-semibold text-primary">
                                This is a unique opportunity to lead "zero-to-one" development and shape the future of our platform.
                            </p>
                            <p className="mt-4"><span className="font-bold">⚖️ Important:</span> This is voluntary, unpaid, and non-employment collaboration, designed for impact, learning, and skill-building.</p>
                        </div>
                        <div className="mt-8 flex flex-wrap justify-center items-center gap-4">
                            <Button asChild size="lg">
                                <Link href="/collaboration-policy">
                                    <FileText className="mr-2 h-5 w-5" />
                                    Learn More & Apply
                                    <ArrowRight className="ml-2 h-5 w-5" />
                                </Link>
                            </Button>
                            <Button asChild variant="outline">
                                <Link href="/team-culture">
                                    <Info className="mr-2 h-5 w-5" />
                                    Team Culture
                                </Link>
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </section>

        <section className="container mx-auto px-4 py-20 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {opportunities.map((opp) => (
                    <Card key={opp.title} className="flex flex-col shadow-lg transform transition-transform hover:-translate-y-2 duration-300">
                        <CardHeader className="items-center text-center">
                            <div className="bg-primary/10 text-primary p-4 rounded-full">
                                <opp.icon className="h-8 w-8" />
                            </div>
                            <CardTitle className="pt-4">{opp.title}</CardTitle>
                        </CardHeader>
                        <CardContent className="flex-grow text-center">
                            <p className="text-foreground/80">{opp.description}</p>
                        </CardContent>
                        <div className="p-6 pt-0 text-center">
                             <Button asChild>
                                <Link href={opp.href}>
                                    {opp.cta}
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </Link>
                            </Button>
                        </div>
                    </Card>
                ))}
            </div>
        </section>

        <Separator />

        <section className="bg-white py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                 <div className="text-center mb-12">
                    <h2 className="font-headline text-3xl font-bold">Roles &amp; Responsibilities</h2>
                    <p className="mt-4 max-w-3xl mx-auto text-xl text-foreground/80 leading-relaxed">
                        Understand the key responsibilities for each role and how you can make an impact.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {responsibilities.map((role) => (
                         <Card key={role.title} className="flex flex-col shadow-lg bg-muted/40">
                            <CardHeader>
                                <div className="flex items-center gap-4">
                                    <div className="bg-primary/10 text-primary p-3 rounded-full">
                                        <role.icon className="h-6 w-6" />
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <CardTitle>{role.title}</CardTitle>
                                        {role.comingSoon && <Badge variant="outline">Coming Soon</Badge>}
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="flex-grow">
                               <ul className="space-y-3">
                                 {role.points.map((point, index) => (
                                    <li key={index} className="flex items-start gap-3">
                                        <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                                        <span className="text-base text-foreground/80 leading-relaxed">{point}</span>
                                    </li>
                                 ))}
                               </ul>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>

        <section className="container mx-auto px-4 pb-20 sm:px-6 lg:px-8 text-center">
            <h2 className="font-headline text-3xl font-bold">Don't see a fit?</h2>
            <p className="mt-4 max-w-2xl mx-auto text-xl text-foreground/80 leading-relaxed">
                We're always open to new ideas and collaborations. If you have a different way you'd like to contribute, we'd love to hear from you.
            </p>
            <Button asChild className="mt-8">
                <Link href="/contact">Get in Touch</Link>
            </Button>
        </section>
      </main>
      <Footer />
    </div>
  );
}
