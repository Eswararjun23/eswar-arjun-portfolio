import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  FolderGit2,
  Home,
  Layers,
  Mail,
  Send,
  Sparkles,
  Star,
  User,
} from "lucide-react";
import { motion } from "motion/react";
import {
  BackgroundBeams,
  CardSpotlight,
  FloatingDock,
  Spotlight,
} from "./components/aceternity/AceternityComponents";
import {
  BlurFade,
  BorderBeam,
  ShimmerButton,
  SparklesText,
} from "./components/magic/MagicComponents";
import { Badge, Button, Card, Input, Textarea } from "./components/ui/shadcn";
import { FALLBACK_PORTFOLIO } from "./data/fallbackPortfolio";
import type { ContactResponse, PortfolioData } from "./types/portfolio";

const API_BASE = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, "") ?? "";

function apiUrl(path: string): string {
  return API_BASE ? `${API_BASE}${path}` : path;
}

function GithubIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
    </svg>
  );
}

function LinkedinIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065Zm1.782 13.019H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
    </svg>
  );
}

export function App() {
  const [portfolio, setPortfolio] = useState<PortfolioData>(FALLBACK_PORTFOLIO);
  const [apiStatus, setApiStatus] = useState<"connecting" | "online" | "fallback">("connecting");
  const [skillFilter, setSkillFilter] = useState<string>("All");
  const [projectFilter, setProjectFilter] = useState<string>("All");

  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function loadPortfolio() {
      try {
        const res = await fetch(apiUrl("/api/portfolio"));
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = (await res.json()) as PortfolioData;
        if (!cancelled) {
          setPortfolio(data);
          setApiStatus("online");
        }
      } catch {
        if (!cancelled) {
          setApiStatus("fallback");
        }
      }
    }
    loadPortfolio();
    return () => {
      cancelled = true;
    };
  }, []);

  const skillCategories = useMemo(
    () => ["All", ...Array.from(new Set(portfolio.skills.map((s) => s.category)))],
    [portfolio.skills]
  );

  const filteredSkills = useMemo(
    () =>
      skillFilter === "All"
        ? portfolio.skills
        : portfolio.skills.filter((s) => s.category === skillFilter),
    [portfolio.skills, skillFilter]
  );

  const projectCategories = useMemo(() => ["All", "Featured", "Live Demos"], []);

  const filteredProjects = useMemo(() => {
    if (projectFilter === "Featured") {
      return portfolio.projects.filter((p) => p.featured);
    }
    if (projectFilter === "Live Demos") {
      return portfolio.projects.filter((p) => Boolean(p.live_url));
    }
    return portfolio.projects;
  }, [portfolio.projects, projectFilter]);

  async function handleContactSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setSubmitResult(null);
    try {
      const res = await fetch(apiUrl("/api/contact"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });
      const data = await res.json();
      if (!res.ok) {
        const detail =
          Array.isArray(data?.detail) && data.detail[0]?.msg
            ? data.detail[0].msg
            : "Please check your inputs and try again.";
        throw new Error(detail);
      }
      const typed = data as ContactResponse;
      setSubmitResult({ type: "success", text: typed.message });
      setFormState({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      setSubmitResult({
        type: "error",
        text: err instanceof Error ? err.message : "Could not send message right now.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  const dockItems = [
    { title: "Home", href: "#home", icon: <Home className="h-4 w-4" /> },
    { title: "About", href: "#about", icon: <User className="h-4 w-4" /> },
    { title: "Skills", href: "#skills", icon: <Layers className="h-4 w-4" /> },
    { title: "Projects", href: "#projects", icon: <FolderGit2 className="h-4 w-4" /> },
    { title: "Contact", href: "#contact", icon: <Mail className="h-4 w-4" /> },
    {
      title: "GitHub",
      href: portfolio.profile.social.github,
      icon: <GithubIcon className="h-4 w-4" />,
      external: true,
    },
  ];

  return (
    <div className="relative min-h-screen bg-zinc-950 text-zinc-50">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-zinc-800/70 bg-zinc-950/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <a href="#home" className="flex items-center gap-3">
            <img
              src={portfolio.profile.logo_url}
              alt="Eswar Arjun logo"
              className="h-9 w-9 rounded-xl border border-zinc-800 object-cover"
            />
            <div>
              <span className="font-display text-base font-semibold tracking-tight text-zinc-100">
                {portfolio.profile.name}
              </span>
              <span className="block font-mono text-[11px] text-zinc-400">
                {portfolio.profile.handle}
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-6 text-sm text-zinc-400 md:flex">
            <a href="#about" className="transition-colors hover:text-zinc-100">
              About
            </a>
            <a href="#skills" className="transition-colors hover:text-zinc-100">
              Skills
            </a>
            <a href="#projects" className="transition-colors hover:text-zinc-100">
              Projects
            </a>
            <a href="#contact" className="transition-colors hover:text-zinc-100">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <Badge
              variant={apiStatus === "online" ? "emerald" : "default"}
              className="hidden sm:inline-flex"
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  apiStatus === "online"
                    ? "bg-emerald-400 animate-pulse"
                    : apiStatus === "connecting"
                    ? "bg-amber-400 animate-pulse"
                    : "bg-zinc-400"
                }`}
              />
              {apiStatus === "online"
                ? portfolio.github_synced
                  ? "FastAPI + GitHub Live"
                  : "FastAPI Online"
                : apiStatus === "connecting"
                ? "Syncing API..."
                : "Static Cache"}
            </Badge>
            <a
              href={portfolio.profile.social.github}
              target="_blank"
              rel="noreferrer"
            >
              <Button variant="outline" size="sm">
                <GithubIcon className="h-4 w-4" />
                <span className="hidden sm:inline">GitHub</span>
              </Button>
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="relative overflow-hidden border-b border-zinc-900 pt-14 pb-20 sm:pt-20 sm:pb-28"
      >
        <Spotlight className="-top-40 left-0 md:-top-20 md:left-48" />
        <BackgroundBeams />

        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <BlurFade delay={0.05}>
              <Badge variant="accent" className="mb-5 px-3 py-1 text-xs">
                <Sparkles className="h-3.5 w-3.5" />
                Available for Frontend & Full-Stack Roles
              </Badge>
            </BlurFade>

            <BlurFade delay={0.12}>
              <h1 className="font-display text-4xl font-bold tracking-tight text-zinc-50 sm:text-6xl">
                Hi, I&apos;m{" "}
                <SparklesText className="bg-gradient-to-r from-cyan-300 via-sky-400 to-indigo-400 bg-clip-text text-transparent">
                  {portfolio.profile.name}
                </SparklesText>
              </h1>
            </BlurFade>

            <BlurFade delay={0.2}>
              <p className="mt-4 font-display text-xl font-medium text-zinc-300 sm:text-2xl">
                {portfolio.profile.role}
              </p>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
                {portfolio.profile.tagline} {portfolio.profile.bio}
              </p>
            </BlurFade>

            <BlurFade delay={0.28}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a href="#projects">
                  <ShimmerButton>
                    Explore Projects
                    <ArrowUpRight className="h-4 w-4" />
                  </ShimmerButton>
                </a>
                <a href="#contact">
                  <Button variant="outline" size="lg">
                    Contact Me
                  </Button>
                </a>
                <a
                  href={portfolio.profile.social.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Button variant="ghost" size="lg">
                    <LinkedinIcon className="h-4 w-4 text-cyan-400" />
                    LinkedIn
                  </Button>
                </a>
              </div>
            </BlurFade>
          </div>

          <div className="lg:col-span-5">
            <BlurFade delay={0.22}>
              <Card className="relative overflow-hidden p-6 shadow-2xl shadow-cyan-950/20">
                <BorderBeam duration={8} />
                <div className="flex flex-col items-center text-center">
                  <div className="relative mb-5">
                    <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-cyan-500 to-indigo-500 opacity-60 blur-md" />
                    <img
                      src={portfolio.profile.avatar_url}
                      alt={portfolio.profile.name}
                      className="relative h-36 w-36 rounded-full border-2 border-zinc-800 object-cover"
                    />
                  </div>
                  <h2 className="font-display text-xl font-semibold text-zinc-100">
                    {portfolio.profile.name}
                  </h2>
                  <p className="mt-1 text-sm text-cyan-300">
                    {portfolio.profile.role}
                  </p>
                  <div className="mt-6 grid w-full grid-cols-3 gap-3 border-t border-zinc-800/80 pt-5">
                    <div>
                      <p className="font-display text-2xl font-bold text-zinc-100">
                        {portfolio.projects.length}
                      </p>
                      <p className="text-xs text-zinc-400">Projects</p>
                    </div>
                    <div>
                      <p className="font-display text-2xl font-bold text-zinc-100">
                        {portfolio.skills.length}
                      </p>
                      <p className="text-xs text-zinc-400">Core Skills</p>
                    </div>
                    <div>
                      <p className="font-display text-2xl font-bold text-zinc-100">
                        4+
                      </p>
                      <p className="text-xs text-zinc-400">Live Apps</p>
                    </div>
                  </div>
                </div>
              </Card>
            </BlurFade>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <BlurFade>
          <p className="font-mono text-xs uppercase tracking-widest text-cyan-400">
            01 / About Me
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Crafting simple, useful digital products.
          </h2>
        </BlurFade>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <BlurFade delay={0.08} className="md:col-span-2">
            <CardSpotlight className="h-full">
              <h3 className="font-display text-lg font-semibold text-zinc-100">
                Design-First Engineering
              </h3>
              <p className="mt-3 leading-relaxed text-zinc-400">
                I focus on bridging clean UI/UX design with practical engineering. Whether
                it&apos;s building <strong className="text-zinc-200">ShopNote</strong> — a
                voice-first digital khata in English, Hindi, and Telugu — or launching
                zero-friction tools like <strong className="text-zinc-200">Cricket Scorer</strong>{" "}
                and <strong className="text-zinc-200">QR Code Maker</strong>, my goal is
                making software intuitive for everyone.
              </p>
            </CardSpotlight>
          </BlurFade>
          <BlurFade delay={0.14}>
            <CardSpotlight className="h-full">
              <Code2 className="h-6 w-6 text-cyan-400" />
              <h3 className="mt-4 font-display text-lg font-semibold text-zinc-100">
                Full-Stack Ready
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Powered by React, TypeScript, Tailwind CSS, shadcn/ui on the frontend and
                Python / FastAPI REST APIs on the backend.
              </p>
            </CardSpotlight>
          </BlurFade>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <BlurFade>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-cyan-400">
                02 / Tech Stack
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Tools & Technologies
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {skillCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSkillFilter(cat)}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    skillFilter === cat
                      ? "bg-cyan-500 text-zinc-950"
                      : "border border-zinc-800 bg-zinc-900/70 text-zinc-300 hover:border-zinc-700"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </BlurFade>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filteredSkills.map((skill, idx) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.25, delay: idx * 0.03 }}
              className="flex items-center justify-between rounded-xl border border-zinc-800/80 bg-zinc-900/50 px-4 py-3.5 transition-colors hover:border-cyan-500/40"
            >
              <div>
                <p className="font-medium text-zinc-100">{skill.name}</p>
                <p className="text-xs text-zinc-500">{skill.category}</p>
              </div>
              <Badge variant={skill.level === "Core" ? "accent" : "default"}>
                {skill.level}
              </Badge>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <BlurFade>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-cyan-400">
                03 / Selected Work
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                GitHub & Live Projects
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {projectCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setProjectFilter(cat)}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    projectFilter === cat
                      ? "bg-cyan-500 text-zinc-950"
                      : "border border-zinc-800 bg-zinc-900/70 text-zinc-300 hover:border-zinc-700"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </BlurFade>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <BlurFade key={project.id} delay={index * 0.05}>
              <CardSpotlight className="flex h-full flex-col justify-between">
                {index === 0 && <BorderBeam duration={9} />}
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="accent">{project.category}</Badge>
                    <div className="flex items-center gap-2 text-xs text-zinc-400">
                      {project.language && (
                        <span className="font-mono">{project.language}</span>
                      )}
                      {project.stars > 0 && (
                        <span className="inline-flex items-center gap-1 text-amber-300">
                          <Star className="h-3.5 w-3.5 fill-amber-300" />
                          {project.stars}
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-semibold text-zinc-100">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {project.description}
                  </p>

                  {project.highlights.length > 0 && (
                    <ul className="mt-4 space-y-1.5 text-xs text-zinc-300">
                      {project.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="mt-6">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <Badge key={tag} className="text-[11px]">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center gap-3 border-t border-zinc-800/80 pt-4">
                    {project.live_url && (
                      <a
                        href={project.live_url}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1"
                      >
                        <Button variant="accent" size="sm" className="w-full">
                          Live Demo
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Button>
                      </a>
                    )}
                    {project.github_url && (
                      <a
                        href={project.github_url}
                        target="_blank"
                        rel="noreferrer"
                        className={project.live_url ? "" : "flex-1"}
                      >
                        <Button
                          variant="outline"
                          size="sm"
                          className={project.live_url ? "" : "w-full"}
                        >
                          <GithubIcon className="h-3.5 w-3.5" />
                          Source
                        </Button>
                      </a>
                    )}
                  </div>
                </div>
              </CardSpotlight>
            </BlurFade>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="mx-auto max-w-6xl px-4 py-16 pb-28 sm:px-6 sm:py-20 sm:pb-32">
        <BlurFade>
          <p className="font-mono text-xs uppercase tracking-widest text-cyan-400">
            04 / Get In Touch
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Let&apos;s build something together.
          </h2>
        </BlurFade>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <BlurFade delay={0.08} className="lg:col-span-5">
            <Card className="h-full p-6">
              <h3 className="font-display text-lg font-semibold text-zinc-100">
                Direct Channels
              </h3>
              <p className="mt-2 text-sm text-zinc-400">
                Have an idea, freelance project, or frontend role in mind? Reach out
                directly or send a message using the form.
              </p>

              <div className="mt-6 space-y-3">
                <a
                  href={`mailto:${portfolio.profile.social.email}`}
                  className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-950/60 p-3.5 transition-colors hover:border-cyan-500/40"
                >
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-cyan-400" />
                    <div>
                      <p className="text-xs text-zinc-400">Email</p>
                      <p className="text-sm font-medium text-zinc-100">
                        {portfolio.profile.social.email}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-zinc-500" />
                </a>

                <a
                  href={portfolio.profile.social.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-950/60 p-3.5 transition-colors hover:border-cyan-500/40"
                >
                  <div className="flex items-center gap-3">
                    <LinkedinIcon className="h-4 w-4 text-cyan-400" />
                    <div>
                      <p className="text-xs text-zinc-400">LinkedIn</p>
                      <p className="text-sm font-medium text-zinc-100">
                        Eswar Arjun Matta
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-zinc-500" />
                </a>

                <a
                  href={portfolio.profile.social.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-950/60 p-3.5 transition-colors hover:border-cyan-500/40"
                >
                  <div className="flex items-center gap-3">
                    <GithubIcon className="h-4 w-4 text-cyan-400" />
                    <div>
                      <p className="text-xs text-zinc-400">GitHub</p>
                      <p className="text-sm font-medium text-zinc-100">
                        @Eswararjun23
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-zinc-500" />
                </a>
              </div>
            </Card>
          </BlurFade>

          <BlurFade delay={0.14} className="lg:col-span-7">
            <Card className="relative overflow-hidden p-6">
              <BorderBeam duration={10} />
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-medium text-zinc-300"
                    >
                      Your Name
                    </label>
                    <Input
                      id="contact-name"
                      required
                      minLength={2}
                      placeholder="Eswar Arjun"
                      value={formState.name}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, name: e.target.value }))
                      }
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-medium text-zinc-300"
                    >
                      Email Address
                    </label>
                    <Input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={formState.email}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, email: e.target.value }))
                      }
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block text-xs font-medium text-zinc-300"
                  >
                    Subject
                  </label>
                  <Input
                    id="contact-subject"
                    required
                    minLength={2}
                    placeholder="Project collaboration or opportunity"
                    value={formState.subject}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, subject: e.target.value }))
                    }
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-medium text-zinc-300"
                  >
                    Message
                  </label>
                  <Textarea
                    id="contact-message"
                    required
                    minLength={10}
                    placeholder="Tell me about your idea or role..."
                    value={formState.message}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, message: e.target.value }))
                    }
                  />
                </div>

                {submitResult && (
                  <div
                    role="status"
                    className={`flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-sm ${
                      submitResult.type === "success"
                        ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                        : "border-rose-500/30 bg-rose-500/10 text-rose-300"
                    }`}
                  >
                    {submitResult.type === "success" && (
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                    )}
                    <span>{submitResult.text}</span>
                  </div>
                )}

                <Button
                  type="submit"
                  variant="accent"
                  size="lg"
                  disabled={submitting}
                  className="w-full sm:w-auto"
                >
                  <Send className="h-4 w-4" />
                  {submitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </Card>
          </BlurFade>
        </div>
      </section>

      <footer className="border-t border-zinc-900 py-8 pb-24 text-center text-xs text-zinc-500">
        <p>© 2026 Eswar Arjun · Built with React, Vite, shadcn/ui, Magic UI & FastAPI</p>
      </footer>

      <FloatingDock items={dockItems} />
    </div>
  );
}

export default App;
