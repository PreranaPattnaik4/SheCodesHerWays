# SheCodesHerWay Platform 💜

> **Build Your Path. Lead Your Way. Leave Your Mark.**

**SheCodesHerWay** is a women-led global initiative and community web platform dedicated to empowering women through technology, AI literacy, digital innovation, leadership, and entrepreneurship.

---

## 📖 Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
- [Member Portal & Digital Badge](#-member-portal--digital-badge)
- [Flagship Program: Sangini Udaan](#-flagship-program-sangini-udaan--empowerfly)
- [AI Coaching & Tools](#-ai-coaching--tools)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Project Architecture](#-project-architecture)
- [Project Report](#-project-report)

---

## 🌟 Overview

SheCodesHerWay serves as an all-in-one digital hub providing women across all career stages—students, career switchers, founders, researchers, and professionals—access to:
- Free structured learning pathways & technical workshops
- 1-on-1 mentorship & career support
- Hands-on AI & emerging technology bootcamps
- Instant global membership & digital credentialing
- Real-world collaborative project hubs & hackathons

---

## 🚀 Key Features

### 1. 💜 Instant Membership & Digital Card Generator (`/member` / `/join`)
- **One-Click Instant Joining**: Zero friction, no application wait times or approval queues.
- **Personalized Digital Card**: Generates an official membership badge with unique Member ID (`SCHW-2026-XXXX`).
- **Export Options**: Download card as high-resolution PNG image (via `html2canvas`) or export to PDF.
- **Social Sharing**: Pre-configured LinkedIn post generator with one-click copy and direct share actions.

### 2. 🎓 Sangini Udaan : EmpowerFly (`/sangini-udaan`)
- **Multi-Track Empowerment**: Structured tracks spanning Tech & AI, Entrepreneurship, Creative Design, and Leadership.
- **Program Syllabus & Policies**: Detailed week-by-week curriculum breakdowns (`/program-syllabus`) and transparent academic guidelines (`/program-policy`).

### 3. 🤖 AI Coaching & Chatbot (`/ai-coaching`, `/chatbot`)
- **EmpowerFly Assistant**: Real-time AI conversational guide powered by Google's Gemini API (`gemini-2.5-flash`).
- **Executive Summary Generator**: Automated pitch deck summary tool for founders and builders.

### 4. 📚 Knowledge Hub (`/knowledge-hub`)
- **Interview Prep**: Technical and soft-skill interview guides.
- **Templates & Toolkits**: Downloadable code snippets, resume templates, and project roadmaps.
- **Career Development**: Guides for portfolio building and career advancement in tech.

### 5. 🤝 Community, Mentorship & Careers (`/community`, `/mentor`, `/careers`, `/apply`)
- **Mentor Network**: Portal for experienced leaders to apply and guide participants.
- **Internships & Contributor Roles**: Training-based internships and core contributor applications.
- **Impact Ecosystem**: Community recognition and contribution tracking (`/impact-ecosystem`).

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 15+](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) & [Shadcn UI](https://ui.shadcn.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Generative AI**: [@google/genai](https://www.npmjs.com/package/@google/genai) SDK
- **Image Generation / Export**: `html2canvas`
- **Backend & Auth**: [Firebase](https://firebase.google.com/) (Firestore, Firebase Auth)
- **Deployment**: Google Cloud Run / AI Studio

---

## ⚙️ Getting Started

To run the project locally on your machine:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/PreranaPattnaik4/SheCodesHerWay.git
   cd SheCodesHerWay
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Copy `.env.example` to `.env.local` and add your keys:
   ```bash
   cp .env.example .env.local
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Open in browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

---

## 🔑 Environment Variables

Declare the following environment variables in `.env.local`:

```env
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=

# Gemini AI (Server-side key)
GEMINI_API_KEY=
```

---

## 📐 Project Architecture

```
src/
├── app/
│   ├── page.tsx                  # Home Page
│   ├── member/                   # Become a Member & Card Generator
│   ├── join/                     # Alias route for member signup
│   ├── sangini-udaan/            # Flagship Program Overview
│   ├── program-syllabus/         # Detailed Curriculum
│   ├── program-policy/           # Evaluation & Academic Policies
│   ├── ai-coaching/              # AI Tools Suite
│   ├── chatbot/                  # EmpowerFly Assistant Chat Page
│   ├── knowledge-hub/            # Curated Articles & Resources
│   ├── community/                # Community Forum & Groups
│   ├── mentor/                   # Mentor Application & Directory
│   ├── careers/                  # Career Paths
│   ├── internship/               # Training-Based Internships
│   └── api/
│       └── chat/                 # Gemini API Chat Route
├── components/
│   ├── header.tsx                # Site Navigation Header
│   ├── footer.tsx                # Site Footer
│   ├── logo-icon.tsx             # Brand SVG Logo
│   └── ui/                       # Reusable UI Components
├── lib/
│   ├── brand.ts                  # Brand & Identity Config
│   └── faq-data.ts               # FAQ Datasets
└── firebase/                     # Firebase Client & Auth Config
```

---

## 📊 Project Report

For full project history, feature delivery status, and completion report, see [PROJECT_REPORT.md](./PROJECT_REPORT.md).

---

*Built with 💜 for the **SheCodesHerWay** Global Community.*
