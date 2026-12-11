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
      element.scrollIntoView({ behavior: "smooth" });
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
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      {/* Navigation */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-gray-900/95 backdrop-blur-sm shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              AS
            </div>

            {/* Desktop Menu */}
            <div className="hidden lg:flex space-x-6">
              {sections.map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`transition-colors duration-300 hover:text-blue-400 ${
                    activeSection === item.toLowerCase()
                      ? "text-blue-400"
                      : "text-gray-300"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden"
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
          <div className="lg:hidden bg-gray-900 border-t border-gray-800">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {sections.map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="block w-full text-left px-3 py-2 text-gray-300 hover:text-blue-400 hover:bg-gray-800 rounded-md"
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
        className="min-h-screen flex items-center justify-center px-4 pt-16"
      >
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold">
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                Akash Singh
              </span>
            </h1>
            <h2 className="text-2xl md:text-3xl text-gray-300">
              Site Reliability Engineer
            </h2>
            <p className="text-gray-400 text-lg">
              Production reliability, automation, and full-stack engineering
            </p>
            <div className="flex gap-4 pt-4">
              <Button
                className="bg-blue-500 hover:bg-blue-600 text-white"
                onClick={() => scrollToSection("contact")}
              >
                Get in Touch
              </Button>
              <Button
                variant="outline"
                className="border-blue-500 text-blue-400 hover:bg-blue-500/10"
                onClick={() => scrollToSection("projects")}
              >
                View Projects
              </Button>
            </div>
            <div className="flex gap-4 pt-4">
              <a
                href="https://github.com/Akashciph09"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-blue-400 transition-colors"
                title="GitHub"
              >
                <Github className="w-6 h-6" />
              </a>
              <a
                href="https://www.linkedin.com/in/akash-singh-114536246/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-blue-400 transition-colors"
                title="LinkedIn"
              >
                <Linkedin className="w-6 h-6" />
              </a>
              <a
                href="https://leetcode.com/u/singh_akash09/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-orange-400 transition-colors"
                title="LeetCode"
              >
                <Code className="w-6 h-6" />
              </a>
              <a
                href="https://codeforces.com/profile/Akashlnm09"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-cyan-400 transition-colors"
                title="Codeforces"
              >
                <Trophy className="w-6 h-6" />
              </a>
              <a
                href="mailto:akashsingh512367@gmail.com"
                className="text-gray-400 hover:text-blue-400 transition-colors"
                title="Email"
              >
                <Mail className="w-6 h-6" />
              </a>
            </div>
          </div>
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-3xl opacity-30 animate-pulse"></div>
              <Image
                width={320}
                height={320}
                src="/images/profile.jpg"
                alt="Akash Singh"
                className="relative rounded-full w-64 h-64 md:w-80 md:h-80 object-cover border-4 border-blue-500/50 shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">About Me</h2>
          <Card className="bg-gray-800/50 border-gray-700 backdrop-blur-sm">
            <CardContent className="p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-2xl font-semibold mb-4 text-blue-400">
                    Who I Am
                  </h3>
                  <p className="text-gray-300 leading-relaxed">
                    I’m a Site Reliability Engineer at Treebo Hospitality Ventures
                    in Bangalore. I troubleshoot production issues across booking
                    and payment services, automate operational workflows, and
                    optimize PostgreSQL queries. I also build full-stack products
                    such as CodeRoom, a collaborative coding interview platform.
                  </p>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold mb-4 text-blue-400">
                    Education
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-start gap-3">
                        <GraduationCap className="w-6 h-6 text-blue-400 mt-1" />
                        <div>
                          <h4 className="font-semibold text-lg">
                            B.Tech - Computer and Communication Engineering
                          </h4>
                          <p className="text-gray-400">
                            The LNM Institute of Information Technology
                          </p>
                          <p className="text-sm text-gray-500">2022 – 2026 · Jaipur, Rajasthan</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-8 pt-8 border-t border-gray-700">
                <div className="flex flex-wrap gap-6 text-gray-300">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-blue-400" />
                    <span>Bangalore, Karnataka</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-5 h-5 text-blue-400" />
                    <span>+91-8955807612</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-5 h-5 text-blue-400" />
                    <span>akashsingh512367@gmail.com</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section id="experience" className="scroll-mt-16 py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Professional Experience</h2>
          <div className="grid gap-6">
            {experience.map(({ company, role, dates, location, highlights }) => (
              <Card key={role} className="bg-gray-800/50 border-gray-700 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-start gap-3 text-xl text-blue-400">
                    <Briefcase className="w-5 h-5 shrink-0" />
                    {role}
                  </CardTitle>
                  <CardDescription className="text-gray-300">{company}</CardDescription>
                  <p className="text-sm text-gray-400">{dates} · {location}</p>
                </CardHeader>
                <CardContent>
                  <ul className="list-disc space-y-2 pl-5 text-gray-300">
                    {highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 bg-gray-900/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">
            Technical Skills
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {Object.entries(skills).map(([category, items], idx) => (
              <Card
                key={category}
                className="bg-gray-800/50 border-gray-700 backdrop-blur-sm hover:border-blue-500/50 transition-all duration-300 hover:transform hover:scale-105"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <CardHeader>
                  <CardTitle className="text-blue-400 capitalize">
                    {category}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {items.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-blue-500/10 text-blue-300 rounded-full text-sm border border-blue-500/30"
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
            <Card className="bg-gray-800/50 border-gray-700 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-blue-400">CS Fundamentals</CardTitle>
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
                      className="px-3 py-1 bg-purple-500/10 text-purple-300 rounded-full text-sm border border-purple-500/30"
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
      <section id="projects" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">
            Featured Projects
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, idx) => (
              <Card
                key={project.title}
                className="bg-gray-800/50 border-gray-700 backdrop-blur-sm hover:border-blue-500/50 transition-all duration-300 hover:transform hover:-translate-y-2 flex flex-col"
                style={{ animationDelay: `${idx * 150}ms` }}
              >
                <CardHeader>
                  <CardTitle className="text-xl text-blue-400">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="text-gray-400">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col">
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-300 mb-2">
                      Key Features:
                    </h4>
                    <ul className="space-y-1">
                      {project.features.map((feature, i) => (
                        <li
                          key={i}
                          className="text-sm text-gray-400 flex items-start gap-2"
                        >
                          <span className="text-blue-400 mt-1">•</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-300 mb-2">
                      Tech Stack:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 bg-gray-700 text-gray-300 rounded text-xs"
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
                      className="flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      <span>Code</span>
                    </a>
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition-colors"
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
      <section id="achievements" className="py-20 px-4 bg-gray-900/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Achievements</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {achievements.map((achievement, idx) => (
              <Card
                key={achievement.title}
                className="bg-gray-800/50 border-gray-700 backdrop-blur-sm hover:border-purple-500/50 transition-all duration-300 hover:transform hover:scale-105"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <CardContent className="p-6 text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-purple-500/10 rounded-full mb-4">
                    <div className="text-purple-400">{achievement.icon}</div>
                  </div>
                  <h3 className="font-semibold text-lg mb-2 text-purple-400">
                    {achievement.title}
                  </h3>
                  <p className="text-gray-400 text-sm">
                    {achievement.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Coding Profiles */}
          <div id="profiles" className="mt-16 scroll-mt-20">
            <h3 className="text-3xl font-bold mb-8 text-center">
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
                    className="bg-gray-800/50 border-gray-700 backdrop-blur-sm hover:border-blue-500/50 transition-all duration-300 hover:transform hover:scale-105 h-full"
                    style={{ animationDelay: `${idx * 100}ms` }}
                  >
                    <CardContent className="p-6 text-center">
                      <div
                        className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${profile.color} rounded-lg mb-4 shadow-lg`}
                      >
                        <Code className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="font-bold text-xl mb-2">{profile.name}</h3>
                      <p className="text-gray-400 text-sm mb-2">
                        @{profile.username}
                      </p>
                      <div className="flex items-center justify-center gap-2 mt-3 text-gray-400 text-sm">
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
      <section id="contact" className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Let&apos;s Connect</h2>
          <p className="text-gray-400 mb-12 text-lg">
            Reach out by email, phone, or LinkedIn.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="bg-gray-800/50 border-gray-700 backdrop-blur-sm hover:border-blue-500/50 transition-all duration-300">
              <CardContent className="p-6 text-center">
                <Mail className="w-8 h-8 text-blue-400 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Email</h3>
                <a
                  href="mailto:akashsingh512367@gmail.com"
                  className="text-gray-400 hover:text-blue-400 transition-colors text-sm"
                >
                  akashsingh512367@gmail.com
                </a>
              </CardContent>
            </Card>
            <Card className="bg-gray-800/50 border-gray-700 backdrop-blur-sm hover:border-blue-500/50 transition-all duration-300">
              <CardContent className="p-6 text-center">
                <Phone className="w-8 h-8 text-blue-400 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Phone</h3>
                <a
                  href="tel:+918955807612"
                  className="text-gray-400 hover:text-blue-400 transition-colors text-sm"
                >
                  +91-8955807612
                </a>
              </CardContent>
            </Card>
            <Card className="bg-gray-800/50 border-gray-700 backdrop-blur-sm hover:border-blue-500/50 transition-all duration-300">
              <CardContent className="p-6 text-center">
                <Linkedin className="w-8 h-8 text-blue-400 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">LinkedIn</h3>
                <a
                  href="https://www.linkedin.com/in/akash-singh-114536246/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-blue-400 transition-colors text-sm"
                >
                  Connect with me
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-800 py-8 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400">
            © Akash Singh. Built with Next.js, React, and Tailwind CSS.
          </p>
          <div className="flex justify-center gap-6 mt-4">
            <a
              href="https://github.com/Akashciph09"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-blue-400 transition-colors"
              title="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/akash-singh-114536246/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-blue-400 transition-colors"
              title="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="https://leetcode.com/u/singh_akash09/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-orange-400 transition-colors"
              title="LeetCode"
            >
              <Code className="w-5 h-5" />
            </a>
            <a
              href="https://codeforces.com/profile/Akashlnm09"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-cyan-400 transition-colors"
              title="Codeforces"
            >
              <Trophy className="w-5 h-5" />
            </a>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
      `}</style>
    </div>
  );
};

export default Portfolio;
