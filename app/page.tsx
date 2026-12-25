"use client";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Moon,
  Sun,
  MapPin,
  ArrowUpRight,
  ArrowDown,
  Download,
  Mail,
  Menu,
  X,
  Plus,
  GraduationCap,
  BookOpen,
  Trophy,
  Medal,
  CodeXml,
  ScanEye,
  Globe,
  Smartphone,
  Database,
  PenTool,
  Droplets,
  ScanLine,
} from "lucide-react";
import {
  bio as b,
  projects,
  skills,
  paper,
  innorbit,
  type Evidence,
  honours,
} from "./content";
const links = [
  "Home",
  "About",
  "Skills",
  "Projects",
  "Research",
  "Honours",
  "Education",
  "Contact",
];
const skillIcons = [CodeXml, ScanEye, Globe, Smartphone, Database];
const projectIcons = [PenTool, ScanLine, Droplets];
const categories = ["All", ...new Set(projects.map((p) => p.category))];
function Header() {
  const [open, setOpen] = useState(false),
    [dark, setDark] = useState(false),
    [active, setActive] = useState("Home");
  useEffect(() => {
    const update = () =>
      setActive(
        window.scrollY + innerHeight >=
          document.documentElement.scrollHeight - 3
          ? "Contact"
          : links
              .filter(
                (id) =>
                  (document.getElementById(id)?.getBoundingClientRect().top ??
                    Infinity) <
                  innerHeight * 0.32,
              )
              .pop() || "Home",
      );
    const theme = localStorage.theme === "dark";
    document.documentElement.classList.toggle("dark", theme);
    requestAnimationFrame(() => {
      setDark(theme);
      update();
    });
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header
      className="glass flex items-center justify-between"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setOpen(false);
          document.getElementById("menu")?.focus();
        }
      }}
    >
      <a
        href="#Home"
        className="logo"
        onClick={() => setOpen(false)}
        aria-label="Home"
      >
        {b.initials}
      </a>
      <nav id="navigation" className={open ? "glass expanded" : ""}>
        {links.map((id) => (
          <a
            key={id}
            href={"#" + id}
            aria-current={active === id ? "location" : undefined}
            onClick={() => setOpen(false)}
          >
            {id}
          </a>
        ))}
      </nav>
      <div className="flex">
        <button
          className="round"
          aria-label={dark ? "Use light theme" : "Use dark theme"}
          onClick={() => {
            localStorage.theme = dark ? "light" : "dark";
            document.documentElement.classList.toggle("dark", !dark);
            setDark(!dark);
          }}
        >
          {dark ? <Sun /> : <Moon />}
        </button>
        <button
          id="menu"
          aria-controls="navigation"
          aria-expanded={open}
          aria-label="Navigation"
          onClick={() => {
            setOpen(!open);
            if (!open)
              requestAnimationFrame(() =>
                document
                  .querySelector<HTMLElement>("nav a")
                  ?.focus({ preventScroll: true }),
              );
          }}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
function SocialLinks() {
  return (
    <div className="social">
      <a href={b.GitHub} aria-label="GitHub">
        <FaGithub />
      </a>
      <a href={b.LinkedIn} aria-label="LinkedIn">
        <FaLinkedin />
      </a>
    </div>
  );
}
function Portrait() {
  return b.portrait ? (
    <Image
      className="photo"
      unoptimized
      preload
      src={b.portrait}
      alt={b.name}
      width={340}
      height={340}
    />
  ) : (
    <div className="portrait glass" aria-hidden>
      {b.initials}
    </div>
  );
}
function Gallery({ items }: { items: Evidence[] }) {
  if (!items.length) return null;
  return (
    <details className="evidence">
      <summary>
        Supporting material <Plus />
      </summary>
      <div className="grid gap-4 sm:grid-cols-2">
        {items.map(({ src, label }) => (
          <a href={src} key={src}>
            {!src.toLowerCase().endsWith(".pdf") && (
              <Image
                src={src}
                width={900}
                height={600}
                className="rounded-xl w-full h-auto mb-2"
                alt=""
              />
            )}
            {label} <ArrowUpRight className="inline" />
          </a>
        ))}
      </div>
    </details>
  );
}
function Showcase({
  filter,
  select,
}: {
  filter: string;
  select: (category: string) => void;
}) {
  return (
    <section id="Projects">
      <h2>Featured projects</h2>
      <div className="flex flex-wrap gap-2 mb-6">
        {categories.map((c) => (
          <button key={c} aria-pressed={filter === c} onClick={() => select(c)}>
            {c}
          </button>
        ))}
      </div>
      <div className="grid md:grid-cols-2 gap-5 items-start">
        {projects.map((p, i) => {
          if (filter !== "All" && filter !== p.category) return null;
          const Icon = projectIcons[i] || CodeXml;
          return (
            <article
              key={p.title}
              className={
                "glass project " + (p.stages ? "featured md:col-span-2" : "")
              }
            >
              <div className="flex gap-3 items-center mb-4">
                <Icon />
                <small>{p.stages ? "Featured project" : p.category}</small>
              </div>
              <div
                className={
                  p.stages
                    ? "grid lg:grid-cols-[1.35fr_1fr] gap-6 items-center"
                    : ""
                }
              >
                <div>
                  <h3>{p.title}</h3>
                  {p.subtitle && <h4>{p.subtitle}</h4>}
                  <p>{p.description}</p>
                  {p.stages && (
                    <ol className="flex flex-wrap gap-2 mt-5">
                      {p.stages.map((stage, j) => (
                        <li key={stage}>
                          <span>0{j + 1}</span> {stage}
                        </li>
                      ))}
                    </ol>
                  )}
                </div>
                {p.stages && (
                  <aside className="glass">
                    <a href="#Research">
                      <BookOpen />
                      {paper.conference} · {paper.role}
                    </a>
                    <p>{paper.title}</p>
                    <a href="#Honours">
                      <Trophy />
                      {innorbit.event} · {innorbit.role}
                    </a>
                  </aside>
                )}
              </div>
              {p.image && (
                <Image
                  src={p.image}
                  width={1100}
                  height={700}
                  className="w-full h-auto rounded-xl mt-5"
                  alt={p.title + " screenshot"}
                />
              )}
              <details>
                <summary>
                  Technologies <Plus />
                </summary>
                <p>{p.stack.join(" · ")}</p>
              </details>
            </article>
          );
        })}
      </div>
    </section>
  );
}
export default function Page() {
  const [filter, select] = useState("All");
  const projectLink = (
    <a className="related" href="#Projects" onClick={() => select("All")}>
      {paper.project}
      <ArrowUpRight />
    </a>
  );
  const reduce = useReducedMotion();
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <div id="Home">
          <div className="ribbons" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <div className="wrap hero">
            <motion.div
              initial={false}
              animate={reduce ? {} : { y: [12, 0] }}
              transition={{ duration: 0.7 }}
            >
              <div className="place flex items-center gap-2">
                <MapPin />
                {b.location}
              </div>
              <h1>
                {b.name.split(" ")[0]}{" "}
                <em>{b.name.split(" ").slice(1).join(" ")}</em>
              </h1>
              <h3>{b.role}</h3>
              <p>
                {b.intro
                  .split(
                    /(Artificial Intelligence|Computer Vision|Image Processing)/,
                  )
                  .map((part, i) =>
                    i % 2 ? <strong key={part}>{part}</strong> : part,
                  )}
              </p>
              <div className="actions flex flex-wrap gap-3">
                <a className="primary" href="#Projects">
                  View Projects <ArrowUpRight />
                </a>
                <a className="glass" href={b.cv} download>
                  Download CV <Download />
                </a>
                <a className="glass" href="#Contact">
                  Contact <Mail />
                </a>
              </div>
              <SocialLinks />
            </motion.div>
            <div className="frame">
              <Portrait />
            </div>
          </div>
          <a className="down" aria-label="Scroll to About" href="#About">
            <ArrowDown />
          </a>
        </div>
        <div className="wrap">
          <section id="About" className="flex items-center gap-12">
            <div>
              <h2>About me</h2>
              <p>{b.about}</p>
            </div>
          </section>
          <section id="Skills">
            <h2>Technical skills</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {skills.map(([title, ...items], i) => {
                const Icon = skillIcons[i] || CodeXml;
                return (
                  <article key={title} className="glass">
                    <Icon />
                    <h3>{title}</h3>
                    <p>{items.join(" · ")}</p>
                  </article>
                );
              })}
            </div>
          </section>
          <Showcase filter={filter} select={select} />
          <section id="Research">
            <h2>Research</h2>
            <article className="glass featured study">
              <div className="study-grid">
                <div>
                  <small>
                    <BookOpen />
                    {paper.conference}
                  </small>
                  <h3>{paper.title}</h3>
                </div>
                <dl>
                  <dt>Role</dt>
                  <dd>{paper.role}</dd>
                  <dt>Associated project</dt>
                  <dd>{projectLink}</dd>
                </dl>
              </div>
              <Gallery items={paper.evidence} />
            </article>
          </section>
          <section id="Honours">
            <h2>Honours &amp; Achievements</h2>
            <div className="grid md:grid-cols-2 gap-5">
              {honours.map((h) => (
                <article key={h.event} className="glass achievement">
                  <div className="result">
                    <span className="glass emblem">
                      {h === innorbit ? <Trophy /> : <Medal />}
                    </span>
                    <div>
                      <h3>{h.event}</h3>
                      <div className="placement">{h.role}</div>
                    </div>
                    {h.project && projectLink}
                  </div>
                  <Gallery items={h.evidence} />
                </article>
              ))}
            </div>
          </section>
          <section id="Education">
            <h2>Education</h2>
            <article className="glass academic">
              <div className="flex items-center justify-between gap-3">
                <span className="glass emblem">
                  <GraduationCap />
                </span>
                <span className="cohort">Batch {b.batch}</span>
              </div>
              <h3>{b.university}</h3>
              <p>
                {b.faculty} <span>·</span> {b.department}
              </p>
              <div className="subject">{b.subject}</div>
            </article>
          </section>
        </div>
        <section id="Contact" className="text-center">
          <div className="flex items-center justify-center gap-2 place mb-5">
            <MapPin />
            {b.location}
          </div>
          <h2>Get in touch</h2>
          <a className="primary" href={"mailto:" + b.email}>
            <Mail />
            {b.email}
          </a>
          <div className="flex justify-center gap-6 mt-7">
            <a href={b.LinkedIn}>
              <FaLinkedin />
              LinkedIn
              <ArrowUpRight />
            </a>
            <a href={b.GitHub}>
              <FaGithub />
              GitHub
              <ArrowUpRight />
            </a>
          </div>
        </section>
      </main>
    </>
  );
}
