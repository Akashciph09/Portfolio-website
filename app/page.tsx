"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  ArrowDownRight,
  Code,
  Briefcase,
  GraduationCap,
  Menu,
  X,
  Trophy,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const sections = [
  "Home",
  "About",
  "Experience",
  "Skills",
  "Projects",
  "Achievements",
  "Profiles",
  "Contact",
];

const Portfolio = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const current = [...sections].reverse().find((section) => {
        const element = document.getElementById(section.toLowerCase());
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current.toLowerCase());
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      element.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
      setMobileMenuOpen(false);
    }
  };

  const experience = [
    {
      company: "Treebo Hospitality Ventures",
      role: "Site Reliability Engineer",
      dates: "Jul 2026 – Present",
      location: "Bangalore, Karnataka",
      highlights: [
        "Led on-call triage and root cause analysis for 100+ production issues across booking and payment services, using application logs, database records, and audit trails.",
        "Fixed Razorpay reconciliation failures involving missing capture callbacks, payment links, and status sync between reservation and property management systems.",
        "Resolved reservation defects causing overbooking, booking failures, rate and inventory sync errors, and incorrect sold-out listings.",
        "Optimized PostgreSQL queries across Metabase dashboards, reducing database load and recurring compute costs.",
      ],
    },
    {
      company: "Treebo Hospitality Ventures",
      role: "Site Reliability Engineer Intern",
      dates: "Jan 2026 – Jun 2026",
      location: "Bangalore, Karnataka",
      highlights: [
        "Automated hotel rate updates to Google Hotel Ads with Python, preventing approximately ₹1 lakh per month in revenue loss from stale prices.",
        "Co-built a hackathon-winning AI search visibility tool with TanStack Start, Supabase, and the Vercel AI SDK. It tracked Treebo mentions in ChatGPT and Gemini and generated SEO briefs and landing pages from verified hotel data.",
      ],
    },
    {
      company: "Zlich",
      role: "Software Development Engineer Intern",
      dates: "Aug 2025 – Dec 2025",
      location: "Jaipur, Rajasthan",
      highlights: [
        "Built a two-stage Amazon SQS pipeline to decouple push notification generation from Firebase Cloud Messaging delivery.",
        "Built TipTop’s Click Push reminders for users inactive for 40 minutes, with purchase suppression, stock checks, and per-user caps. Chained delayed SQS messages and used atomic Redis Lua to prevent duplicate reminder claims.",
        "Integrated Delhivery webhooks to automate settlements and refunds and surface shipment status updates.",
        "Integrated the WhatsApp Business API to automate order confirmations.",
      ],
    },
  ];

  const skills = {
    Languages: ["C/C++", "Java", "Python", "JavaScript", "TypeScript", "HTML/CSS"],
    "Libraries & Frameworks": ["React", "Redux", "Next.js", "Express", "Tailwind CSS", "Zod"],
    Tools: ["Node.js", "MongoDB", "MySQL", "Docker", "Kubernetes", "Grafana", "Metabase", "Git/GitHub", "Linux", "VS Code"],
  };

  const projects = [
    {
      title: "CodeRoom",
      description: "Real-time collaborative coding interviews with isolated grading and private interviewer review tools.",
      tech: ["TypeScript", "React", "Express", "PostgreSQL", "Redis", "Docker"],
      features: [
        "Synchronized a shared Monaco editor across API instances with Yjs, WebSockets, and Redis pub/sub. Each room uses an immutable question version.",
        "Ran tests in isolated Docker containers through BullMQ, recovered missed jobs through a PostgreSQL outbox, and used idempotency keys to prevent duplicate submissions.",
        "Built private interviewer notes, a submission timeline, and AI-drafted summaries linked to interview evidence.",
        "Deployed to a 1 GB Azure VM with Docker Compose and GitHub Actions, tagging all four images with the same commit SHA.",
      ],
      github: "https://github.com/Akashciph09/CodeRoom",
      demo: "https://app.172-128-33-87.sslip.io/login?next=%2F",
    },
    {
      title: "HireBoard",
      description: "A job board where recruiters manage openings and applicants track their applications.",
      tech: ["React", "Node.js", "Express", "MongoDB Atlas", "Vercel"],
      features: [
        "Enabled recruiters to post openings and update application statuses, and applicants to search listings, apply, and track progress.",
        "Implemented JWT authentication and server-side role and ownership checks. Verified the posting-to-status workflow end to end in Chrome.",
      ],
      github: "https://github.com/Akashciph09/Job-Space",
      demo: "https://hireboard-cyan.vercel.app/",
    },
  ];

  const achievements = [
    {
      title: "Problem Solving",
      description: "Solved 400+ data structures and algorithms problems across Codeforces, LeetCode, and GeeksforGeeks.",
      icon: <Code className="w-6 h-6" />,
    },
    {
      title: "JEE Main",
      description: "Scored in the 96.89th percentile.",
      icon: <GraduationCap className="w-6 h-6" />,
    },
  ];

  const codingProfiles = [
    {
      name: "LeetCode",
      url: "https://leetcode.com/u/singh_akash09/",
      color: "from-orange-400 to-yellow-500",
      username: "singh_akash09",
    },
    {
      name: "Codeforces",
      url: "https://codeforces.com/profile/Akashlnm09",
      color: "from-blue-400 to-cyan-500",
      username: "Akashlnm09",
    },
  ];
  return (
    <div className="portfolio min-h-screen bg-[#111110] text-stone-100">
      {/* Navigation */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? "border-b border-white/10 bg-[#111110]/95 backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <button type="button" onClick={() => scrollToSection("home")} className="flex items-center gap-3 font-semibold tracking-tight">
              <span className="grid size-8 place-items-center rounded-md bg-lime-300 font-mono text-xs text-stone-950" aria-hidden="true">AS</span>
              Akash Singh
            </button>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center gap-6 text-sm font-medium">
              {sections.map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`transition-colors duration-300 hover:text-lime-300 ${
                    activeSection === item.toLowerCase()
                      ? "text-lime-300"
                      : "text-stone-300"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="rounded-md border border-white/15 p-2 lg:hidden"
              aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#111110] border-t border-white/10">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {sections.map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="block w-full text-left px-3 py-2 text-stone-300 hover:text-lime-300 hover:bg-white/10 rounded-md"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="portfolio-hero px-5 pb-16 pt-28 sm:pb-24 sm:pt-36 lg:pb-28 lg:pt-40"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[1.35fr_1fr] lg:gap-20">
          <div className="space-y-6">
            <p className="flex items-center gap-2 font-mono text-xs tracking-wide text-stone-300">
              <MapPin className="size-4 text-lime-300" aria-hidden="true" />
              Bangalore, Karnataka
            </p>
            <div className="space-y-4">
              <h1 className="text-[clamp(3rem,8vw,7rem)] font-semibold leading-[0.95] tracking-[-0.07em]">
                Akash Singh
              </h1>
              <h2 className="text-xl font-medium tracking-tight text-lime-300 sm:text-3xl">
                Software Development Engineer
              </h2>
            </div>
            <p className="max-w-lg text-base leading-relaxed text-stone-300 sm:text-lg">
              I build full-stack applications and automate production workflows.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button size="lg" className="bg-lime-300 text-stone-950 hover:bg-lime-200" onClick={() => scrollToSection("projects")}>
                View Projects <ArrowDownRight aria-hidden="true" />
              </Button>
              <Button size="lg" variant="outline" className="border-white/20 bg-transparent text-stone-100 hover:bg-white/10 hover:text-white" onClick={() => scrollToSection("contact")}>
                Get in Touch
              </Button>
            </div>
            <div className="flex flex-wrap gap-5 pt-2">
              <a
                href="https://github.com/Akashciph09"
                target="_blank"
                rel="noopener noreferrer"
                className="text-stone-400 hover:text-lime-300 transition-colors"
                title="GitHub"
              >
                <Github className="w-6 h-6" />
              </a>
              <a
                href="https://www.linkedin.com/in/akash-singh-114536246/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-stone-400 hover:text-lime-300 transition-colors"
                title="LinkedIn"
              >
                <Linkedin className="w-6 h-6" />
              </a>
              <a
                href="https://leetcode.com/u/singh_akash09/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-stone-400 hover:text-orange-400 transition-colors"
                title="LeetCode"
              >
                <Code className="w-6 h-6" />
              </a>
              <a
                href="https://codeforces.com/profile/Akashlnm09"
                target="_blank"
                rel="noopener noreferrer"
                className="text-stone-400 hover:text-cyan-400 transition-colors"
                title="Codeforces"
              >
                <Trophy className="w-6 h-6" />
              </a>
              <a
                href="mailto:akashsingh512367@gmail.com"
                className="text-stone-400 hover:text-lime-300 transition-colors"
                title="Email"
              >
                <Mail className="w-6 h-6" />
              </a>
            </div>
          </div>
          <figure className="w-full max-w-[25rem] justify-self-center overflow-hidden rounded-2xl border border-white/15 bg-[#1b1c18] p-2 md:justify-self-end">
            <Image
              width={640}
              height={640}
              sizes="(max-width: 767px) min(90vw, 400px), 400px"
              priority
              src="/images/profile.jpg"
              alt="Akash Singh"
              className="aspect-square w-full rounded-xl object-cover"
            />
          </figure>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="border-t border-white/10 py-14 sm:py-20 px-5">
        <div className="max-w-6xl mx-auto">
          <h2 className="mb-8 text-3xl font-semibold tracking-tight sm:text-4xl">About Me</h2>
          <Card className="bg-[#1a1b17] border-white/10 text-stone-100">
            <CardContent className="p-5 sm:p-8">
              <div className="grid md:grid-cols-2 gap-5 sm:p-8">
                <div>
                  <h3 className="text-2xl font-semibold mb-4 text-lime-300">
                    Who I Am
                  </h3>
                  <p className="text-stone-300 leading-relaxed">
                    I’m a software development engineer based in Bangalore. I build
                    full-stack applications with TypeScript, React, and Node.js,
                    from the user interface to backend APIs and data models.
                    I built CodeRoom for real-time collaborative coding interviews
                    and HireBoard to help recruiters manage job openings and applicants
                    track their progress.
                  </p>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold mb-4 text-lime-300">
                    Education
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-start gap-3">
                        <GraduationCap className="w-6 h-6 text-lime-300 mt-1" />
                        <div>
                          <h4 className="font-semibold text-lg">
                            B.Tech - Computer and Communication Engineering
                          </h4>
                          <p className="text-stone-400">
                            The LNM Institute of Information Technology
                          </p>
                          <p className="text-sm text-stone-400">2022 – 2026 · Jaipur, Rajasthan</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-8 pt-8 border-t border-white/10">
                <div className="flex flex-wrap gap-6 text-stone-300">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-lime-300" />
                    <span>Bangalore, Karnataka</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-5 h-5 text-lime-300" />
                    <span>+91-8955807612</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-5 h-5 text-lime-300" />
                    <span>akashsingh512367@gmail.com</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section id="experience" className="border-t border-white/10 py-14 sm:py-20 px-5">
        <div className="max-w-6xl mx-auto">
          <h2 className="mb-8 text-3xl font-semibold tracking-tight sm:text-4xl">Professional Experience</h2>
          <div className="grid gap-4 border-l border-lime-300/25 pl-4 sm:pl-6">
            {experience.map(({ company, role, dates, location, highlights }) => (
              <Card key={role} className="bg-[#1a1b17] border-white/10 text-stone-100">
                <CardHeader>
                  <CardTitle className="flex items-start gap-3 text-xl text-lime-300">
                    <Briefcase className="w-5 h-5 shrink-0" />
                    {role}
                  </CardTitle>
                  <CardDescription className="text-stone-300">{company}</CardDescription>
                  <p className="text-sm text-stone-400">{dates} · {location}</p>
                </CardHeader>
                <CardContent>
                  <ul className="list-disc space-y-2 pl-5 text-stone-300">
                    {highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="border-t border-white/10 py-14 sm:py-20 px-5 bg-[#151612]">
        <div className="max-w-6xl mx-auto">
          <h2 className="mb-8 text-3xl font-semibold tracking-tight sm:text-4xl">
            Technical Skills
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {Object.entries(skills).map(([category, items], idx) => (
              <Card
                key={category}
                className="bg-[#1a1b17] border-white/10 text-stone-100 hover:border-lime-300/50 transition-all duration-300 "
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <CardHeader>
                  <CardTitle className="text-lime-300 capitalize">
                    {category}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {items.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-lime-300/10 text-lime-200 rounded-full text-sm border border-lime-300/20"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-8">
            <Card className="bg-[#1a1b17] border-white/10 text-stone-100">
              <CardHeader>
                <CardTitle className="text-lime-300">CS Fundamentals</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Operating Systems",
                    "Computer Networks",
                    "DBMS",
                    "OOP",
                    "Low-Level Design",
                    "Design Patterns",
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-lime-300/10 text-lime-200 rounded-full text-sm border border-lime-300/20"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="border-t border-white/10 py-14 sm:py-20 px-5">
        <div className="max-w-6xl mx-auto">
          <h2 className="mb-8 text-3xl font-semibold tracking-tight sm:text-4xl">
            Featured Projects
          </h2>
          <div className="grid md:grid-cols-2 gap-5 sm:p-8">
            {projects.map((project, idx) => (
              <Card
                key={project.title}
                className="bg-[#1a1b17] border-white/10 text-stone-100 hover:border-lime-300/50 transition-all duration-300 motion-safe:hover:-translate-y-1 flex flex-col"
                style={{ animationDelay: `${idx * 150}ms` }}
              >
                <CardHeader>
                  <CardTitle className="text-xl text-lime-300">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="text-stone-400">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col">
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-stone-300 mb-2">
                      Key Features:
                    </h4>
                    <ul className="space-y-1">
                      {project.features.map((feature, i) => (
                        <li
                          key={i}
                          className="text-sm text-stone-400 flex items-start gap-2"
                        >
                          <span className="text-lime-300 mt-1">•</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-stone-300 mb-2">
                      Tech Stack:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 bg-white/10 text-stone-300 rounded text-xs"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-4 mt-auto pt-4">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-lime-300 hover:text-lime-200 transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      <span>Code</span>
                    </a>
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-lime-300 hover:text-lime-200 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Demo</span>
                    </a>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section id="achievements" className="border-t border-white/10 py-14 sm:py-20 px-5 bg-[#151612]">
        <div className="max-w-6xl mx-auto">
          <h2 className="mb-8 text-3xl font-semibold tracking-tight sm:text-4xl">Achievements</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {achievements.map((achievement, idx) => (
              <Card
                key={achievement.title}
                className="bg-[#1a1b17] border-white/10 text-stone-100 hover:border-lime-300/50 transition-all duration-300 "
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <CardContent className="p-6 text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-lime-300/10 rounded-full mb-4">
                    <div className="text-lime-300">{achievement.icon}</div>
                  </div>
                  <h3 className="font-semibold text-lg mb-2 text-lime-300">
                    {achievement.title}
                  </h3>
                  <p className="text-stone-400 text-sm">
                    {achievement.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Coding Profiles */}
          <div id="profiles" className="mt-16 scroll-mt-20">
            <h3 className="mb-6 text-2xl font-semibold tracking-tight">
              Coding Profiles
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {codingProfiles.map((profile, idx) => (
                <a
                  key={profile.name}
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <Card
                    className="bg-[#1a1b17] border-white/10 text-stone-100 hover:border-lime-300/50 transition-all duration-300  h-full"
                    style={{ animationDelay: `${idx * 100}ms` }}
                  >
                    <CardContent className="p-6 text-center">
                      <div
                        className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${profile.color} rounded-lg mb-4 shadow-lg`}
                      >
                        <Code className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="font-bold text-xl mb-2">{profile.name}</h3>
                      <p className="text-stone-400 text-sm mb-2">
                        @{profile.username}
                      </p>
                      <div className="flex items-center justify-center gap-2 mt-3 text-stone-400 text-sm">
                        <span>View Profile</span>
                        <ExternalLink className="w-4 h-4" />
                      </div>
                    </CardContent>
                  </Card>
                </a>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="border-t border-white/10 py-14 sm:py-20 px-5">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Let&apos;s Connect</h2>
          <p className="text-stone-400 mb-12 text-lg">
            Reach out by email, phone, or LinkedIn.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="bg-[#1a1b17] border-white/10 text-stone-100 hover:border-lime-300/50 transition-all duration-300">
              <CardContent className="p-6 text-center">
                <Mail className="w-8 h-8 text-lime-300 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Email</h3>
                <a
                  href="mailto:akashsingh512367@gmail.com"
                  className="break-words text-stone-400 hover:text-lime-300 transition-colors text-sm"
                >
                  akashsingh512367@gmail.com
                </a>
              </CardContent>
            </Card>
            <Card className="bg-[#1a1b17] border-white/10 text-stone-100 hover:border-lime-300/50 transition-all duration-300">
              <CardContent className="p-6 text-center">
                <Phone className="w-8 h-8 text-lime-300 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Phone</h3>
                <a
                  href="tel:+918955807612"
                  className="break-words text-stone-400 hover:text-lime-300 transition-colors text-sm"
                >
                  +91-8955807612
                </a>
              </CardContent>
            </Card>
            <Card className="bg-[#1a1b17] border-white/10 text-stone-100 hover:border-lime-300/50 transition-all duration-300">
              <CardContent className="p-6 text-center">
                <Linkedin className="w-8 h-8 text-lime-300 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">LinkedIn</h3>
                <a
                  href="https://www.linkedin.com/in/akash-singh-114536246/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-words text-stone-400 hover:text-lime-300 transition-colors text-sm"
                >
                  Connect with me
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#111110] border-t border-white/10 py-8 px-5">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-stone-400">
            © Akash Singh. Built with Next.js, React, and Tailwind CSS.
          </p>
          <div className="flex justify-center gap-6 mt-4">
            <a
              href="https://github.com/Akashciph09"
              target="_blank"
              rel="noopener noreferrer"
              className="text-stone-400 hover:text-lime-300 transition-colors"
              title="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/akash-singh-114536246/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-stone-400 hover:text-lime-300 transition-colors"
              title="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="https://leetcode.com/u/singh_akash09/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-stone-400 hover:text-orange-400 transition-colors"
              title="LeetCode"
            >
              <Code className="w-5 h-5" />
            </a>
            <a
              href="https://codeforces.com/profile/Akashlnm09"
              target="_blank"
              rel="noopener noreferrer"
              className="text-stone-400 hover:text-cyan-400 transition-colors"
              title="Codeforces"
            >
              <Trophy className="w-5 h-5" />
            </a>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default Portfolio;
