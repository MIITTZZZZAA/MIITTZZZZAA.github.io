import { useState, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  Sun,
  Moon,
  ArrowDown,
  ArrowUpRight,
  ArrowUp,
  ArrowLeft,
  ArrowRight,
  Menu,
  X,
} from "lucide-react";
import "@fontsource-variable/manrope";
import "@fontsource/ibm-plex-mono/500.css";
import { projects, github, linkedin } from "./projects";
import { Artwork } from "./Artwork";
import { Watch } from "./Watch";
import "./style.css";

const email = "nicolaemihai199@yahoo.com";
function Socials() {
  return (
    <div className="socials">
      <a href={github}>
        GitHub <ArrowUpRight />
      </a>
      <a href={linkedin}>
        LinkedIn <ArrowUpRight />
      </a>
    </div>
  );
}
function Projects({ live = false }: { live?: boolean }) {
  const list = projects.filter((p) => Boolean(p.live) === live);
  const [page, setPage] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const size = 6,
    count = Math.ceil(list.length / size);
  function go(to: number) {
    setPage(to);
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView();
  }
  return (
    <section id={live ? "projects" : "github-projects"}>
      <div className="heading">
        <h2 ref={heading} tabIndex={-1}>
          {live ? "Live projects" : "GitHub projects"}
          <span>.</span>
        </h2>
        {!live && (
          <a href={github}>
            View GitHub <ArrowUpRight />
          </a>
        )}
      </div>
      <div className={list.length === 1 ? "grid featured" : "grid"}>
        {list.slice(page * size, (page + 1) * size).map((p) => (
          <a className="project" key={p.url} href={p.url}>
            <div className="frame">
              <Artwork {...p} />
            </div>
            <h3>
              {p.name}
              <ArrowUpRight />
            </h3>
            <p>{p.description}</p>
            <div className="tags">
              {p.tags.map((t) => (
                <small key={t}>{t}</small>
              ))}
            </div>
            <b>
              {p.live ? "Visit site" : "View code"} <ArrowRight />
            </b>
          </a>
        ))}
      </div>
      {count > 1 && (
        <div className="pager">
          <button
            disabled={!page}
            onClick={() => go(page - 1)}
            aria-label="Previous projects"
          >
            <ArrowLeft />
          </button>
          <small aria-live="polite">
            Page {page + 1} of {count}
          </small>
          <button
            disabled={page === count - 1}
            onClick={() => go(page + 1)}
            aria-label="Next projects"
          >
            <ArrowRight />
          </button>
        </div>
      )}
    </section>
  );
}
function App() {
  const [dark, setDark] = useState(
    document.documentElement.dataset.theme === "dark",
  );
  const [open, setOpen] = useState(false);
  function toggle() {
    const theme = dark ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    setDark(!dark);
    try {
      localStorage.theme = theme;
    } catch {}
  }
  return (
    <>
      <header
        id="top"
        onKeyDown={(e) => {
          if (e.key === "Escape") setOpen(false);
        }}
      >
        <a href="#top" className="logo" aria-label="Vlad-Mihai Nicolae, home">
          VMN<span>.</span>
        </a>
        <nav className={open ? "open" : ""} onClick={() => setOpen(false)}>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
        <button
          onClick={toggle}
          aria-label={"Switch to " + (dark ? "light" : "dark") + " mode"}
        >
          {dark ? <Sun /> : <Moon />}
        </button>
        <button
          className="mobile"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </header>
      <main>
        <div className="hero">
          <div>
            <small className="role">Software Engineer</small>
            <h1>
              Vlad-Mihai
              <br />
              Nicolae<span>.</span>
            </h1>
            <p>
              I build web applications with React and Angular at Deutsche Bank
              in Bucharest. I design frontend architecture, modernize legacy
              apps and mentor developers.
            </p>
            <div className="actions">
              <a className="primary" href="#projects">
                View projects <ArrowDown />
              </a>
              <Socials />
            </div>
          </div>
          <Watch />
        </div>
        <Projects live />
        <Projects />
        <section id="experience">
          <h2>
            Experience<span>.</span>
          </h2>
          <article>
            <div>
              <h3>Deutsche Bank</h3>
              <small>Apr 2025 — Present</small>
            </div>
            <div>
              <h3>Associate Software Engineer</h3>
              <p>
                I led an AngularJS-to-React migration, designed the frontend
                architecture and wrote most of the new application. I also built
                a GraphQL mock server so the team could develop and test
                features independently of backend releases.
              </p>
              <p>
                One of my favorite parts of the job has been mentoring three
                developers through their first frontend projects.
              </p>
            </div>
          </article>
          <article>
            <div>
              <h3>Deutsche Bank</h3>
              <small>Jul 2022 — Mar 2025</small>
            </div>
            <div>
              <h3>Analyst Software Engineer</h3>
              <p>
                I built reusable Angular components during a large application
                migration, brought unit test coverage above 80% and coordinated
                production releases. A six-month rotation also gave me hands-on
                experience with SQL, Spring Boot and test automation.
              </p>
            </div>
          </article>
        </section>
        <section id="contact">
          <small className="role">Contact</small>
          <h2>
            Let’s talk<span>.</span>
          </h2>
          <a href={"mailto:" + email}>
            {email} <ArrowUpRight />
          </a>
        </section>
      </main>
      <footer>
        <small>© {new Date().getFullYear()} Vlad-Mihai Nicolae</small>
        <Socials />
        <a href="#top">
          Back to top <ArrowUp />
        </a>
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
