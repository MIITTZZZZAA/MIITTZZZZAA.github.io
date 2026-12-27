import { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Sun,
  Moon,
  ArrowDown,
  ArrowUpRight,
  ArrowUp,
  Menu,
  X,
} from "lucide-react";
import "@fontsource-variable/manrope";
import "@fontsource/ibm-plex-mono/500.css";
import { github, linkedin } from "./projects";
import { Projects } from "./Showcase";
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
                I was one of three engineers who started working on a large-scale
                React monorepo built with Nx. As the project evolved and the team
                grew, I took ownership of key frontend technical decisions,
                defining architectural patterns, development standards and
                implementation strategies.
              </p>
              <p>
                I led the migration of a legacy AngularJS application to React,
                from understanding and documenting complex business logic to
                designing the frontend architecture and implementing most of the
                application.
              </p>
              <p>
                Beyond feature development, I worked on improving code quality,
                maintaining shared libraries and resolving integration issues
                across the monorepo. I also mentored junior developers with no
                previous frontend experience, helping them become independent
                contributors.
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
                I played a key role in migrating a large-scale legacy application
                to Angular, contributing to architectural decisions and
                establishing reusable components and development patterns across
                the application.
              </p>
              <p>
                I worked closely with business stakeholders to translate complex
                requirements into frontend solutions, while independently
                maintaining and enhancing multiple applications and modules.
              </p>
              <p>
                Alongside development, I took responsibility for improving test
                coverage, reducing technical debt and coordinating production
                releases as Release Master. A cross-functional rotation also gave
                me hands-on experience with backend development, databases and
                test automation.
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
