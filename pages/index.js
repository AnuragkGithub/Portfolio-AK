// Consolidated portfolio page generated from Portfolio-AK project.
// Place this file at pages/index.js. Keep package.json and Next.js configuration.
// Required packages from the existing project: react, gsap, lenis, next.

import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import Link from "next/link";
// ================= CustomCursor.js =================
function CustomCursor() {
  const cursorRef = useRef();

  useEffect(() => {
    const moveCursor = (e) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`;
        cursorRef.current.style.top = `${e.clientY}px`;
      }
    };

    window.addEventListener("mousemove", moveCursor);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
    };
  }, []);

  return (
    <>
      <div ref={cursorRef} className="cursor" />

      <style jsx>{`
        .cursor {
          width: 24px;
          height: 24px;
          border: 1px solid rgba(255,255,255,0.5);
          border-radius: 50%;
          position: fixed;
          pointer-events: none;
          transform: translate(-50%, -50%);
          z-index: 9999;
          backdrop-filter: blur(4px);
          transition: transform 0.08s linear;
          box-shadow: 0 6px 18px rgba(0,0,0,0.25);
          background: transparent;
        }
      `}</style>
    </>
  );
}


// ================= About.js =================
function About() {
  const technicalAreas = [
    {
      title: "FULL STACK",
      items: "Next.js, React, Node.js, FastAPI, Django REST, PostgreSQL, MongoDB",
    },
    {
      title: "AI / ML",
      items: "Machine Learning, Computer Vision, AI integrations, LLM workflows, Gemini API",
    },
    {
      title: "ENGINEERING PRACTICE",
      items: "Automated testing, REST API integration, CI/CD, maintainable application architecture",
    },
  ];

  return (
    <>
      <section id="about" className="about section-padding">
        <div className="aboutContainer">
          <header className="aboutHeader">
            <span className="aboutTag">ABOUT ME</span>
            <h2>Building across technology, systems, and leadership.</h2>
            <p>
              Software Engineer focused on full-stack engineering, applied AI/ML,
              enterprise applications, and secure system development.
            </p>
          </header>

          <div className="educationGrid">
            <article className="aboutCard educationCard interactive-card">
              <span className="cardLabel">EDUCATION • M.E.</span>
              <h3>Master of Engineering in Computer Science</h3>
              <p className="institution">
                Thapar Institute of Engineering and Technology, Patiala
              </p>
              <div className="cardMeta">
                <span>Aug 2024 – Aug 2026</span>
                <span className="highlight">CGPA 8.73 / 10</span>
              </div>
            </article>

            <article className="aboutCard educationCard interactive-card">
              <span className="cardLabel">EDUCATION • B.TECH</span>
              <h3>B.Tech Information Technology — Honors (Cyber Security)</h3>
              <p className="institution">
                CHRIST (Deemed to be University), Bangalore
              </p>
              <div className="cardMeta">
                <span>Jun 2019 – Jun 2023</span>
                <span className="highlight">CGPA 8.94 / 10</span>
              </div>
              <div className="rankBadge">🏅 Rank Holder — 2023 Batch</div>
            </article>
          </div>

          <section className="aboutCard technicalCard">
            <div className="sectionEyebrow">CORE TECHNICAL KNOWLEDGE</div>
            <h3 className="sectionTitle">
              Full-Stack Engineering, Applied AI / ML &amp; Secure Systems
            </h3>

            <div className="technicalGrid">
              {technicalAreas.map((area) => (
                <article className="technicalItem" key={area.title}>
                  <span className="technicalLabel">{area.title}</span>
                  <p>{area.items}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="aboutCard leadershipCard interactive-card">
            <div>
              <div className="sectionEyebrow">LEADERSHIP &amp; COMMUNITY</div>
              <h3 className="sectionTitle">Treasurer — Computer Society of India (CSI)</h3>
              <p>
                Served as Treasurer of the Computer Society of India during my
                undergraduate journey, taking responsibility for student-community
                coordination, organizational activities, and leadership responsibilities
                at the B.Tech level.
              </p>
            </div>
            <div className="leadershipMeta">
              <span>Undergraduate Leadership</span>
              <span>1 Year Experience</span>
            </div>
          </section>
        </div>
      </section>

      <style jsx>{`
        .about {
          min-height: 100vh;
          background: transparent;
          color: var(--text);
        }

        .aboutContainer {
          width: min(1180px, 92vw);
          margin: 0 auto;
        }

        .aboutHeader {
          max-width: 900px;
          margin: 0 auto 58px;
          text-align: center;
        }

        .aboutTag,
        .sectionEyebrow,
        .cardLabel {
          display: inline-block;
          color: var(--text-muted);
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 2.4px;
          text-transform: uppercase;
        }

        .aboutTag {
          padding: 7px 14px;
          margin-bottom: 22px;
          border: 1px solid var(--border);
          border-radius: 999px;
          background: var(--panel);
        }

        .aboutHeader h2 {
          margin: 0;
          font-size: clamp(2.7rem, 5.2vw, 5.1rem);
          line-height: 1.02;
          letter-spacing: -0.055em;
          font-weight: 900;
        }

        .aboutHeader p {
          max-width: 720px;
          margin: 22px auto 0;
          color: var(--text-muted);
          font-size: 1rem;
          line-height: 1.8;
        }

        .educationGrid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 20px;
          margin-bottom: 20px;
        }

        .aboutCard {
          position: relative;
          overflow: hidden;
          padding: 30px;
          border: 1px solid var(--border);
          border-radius: 26px;
          background: var(--panel);
          backdrop-filter: blur(18px);
          box-shadow: var(--shadow-soft);
        }

        .interactive-card {
          transition:
            transform 0.35s ease,
            border-color 0.35s ease,
            box-shadow 0.35s ease;
        }

        .interactive-card:hover {
          transform: translateY(-7px);
          border-color: var(--accent);
          box-shadow:
            0 22px 60px rgba(0, 0, 0, 0.22),
            0 0 0 1px rgba(56, 189, 248, 0.12);
        }

        .cardLabel {
          margin-bottom: 16px;
        }

        .educationCard h3 {
          margin: 0;
          max-width: 520px;
          font-size: clamp(1.35rem, 2vw, 1.8rem);
          line-height: 1.18;
          letter-spacing: -0.025em;
        }

        .institution {
          margin: 16px 0 24px;
          color: var(--text-muted);
          font-size: 0.96rem;
          line-height: 1.65;
        }

        .cardMeta,
        .leadershipMeta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
          flex-wrap: wrap;
          color: var(--text-muted);
          font-size: 0.84rem;
        }

        .highlight,
        .rankBadge {
          display: inline-flex;
          align-items: center;
          width: fit-content;
          padding: 6px 10px;
          border: 1px solid var(--border);
          border-radius: 9px;
          background: var(--tag-bg);
          color: var(--text);
          font-weight: 700;
        }

        .rankBadge {
          margin-top: 15px;
          color: var(--accent);
          font-size: 0.78rem;
        }

        .technicalCard {
          margin-bottom: 20px;
        }

        .sectionTitle {
          margin: 10px 0 24px;
          font-size: clamp(1.45rem, 2.4vw, 2.15rem);
          line-height: 1.18;
          letter-spacing: -0.03em;
        }

        .technicalGrid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 14px;
        }

        .technicalItem {
          min-height: 150px;
          padding: 22px;
          border: 1px solid var(--border);
          border-radius: 20px;
          background: var(--surface-soft);
          transition:
            transform 0.3s cubic-bezier(0.16, 1, 0.3, 1),
            background 0.3s ease,
            border-color 0.3s ease,
            box-shadow 0.3s ease;
          cursor: default;
        }

        .technicalLabel {
          display: block;
          color: var(--accent);
          font-size: 10px;
          font-weight: 900;
          letter-spacing: 1.5px;
          margin-bottom: 10px;
        }

        .technicalItem p {
          margin: 0;
          color: var(--text-muted);
          font-size: 0.9rem;
          line-height: 1.65;
          transition: font-size 0.3s ease, color 0.3s ease;
        }

        .hoverHint {
          display: block;
          margin-top: 14px;
          color: var(--text-muted);
          opacity: 0.45;
          font-size: 9px;
          letter-spacing: 1.2px;
          text-transform: uppercase;
          transition: opacity 0.3s ease;
        }

        .technicalItem:hover {
          transform: translateY(-8px) scale(1.025);
          background: var(--panel-strong);
          border-color: var(--accent);
          box-shadow: 0 20px 55px rgba(0, 0, 0, 0.2);
        }

        .technicalItem:hover p {
          font-size: 1rem;
          color: var(--text);
        }

        .technicalItem:hover .hoverHint {
          opacity: 0;
        }

        .leadershipCard {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 30px;
        }

        .leadershipCard p {
          max-width: 850px;
          margin: 0;
          color: var(--text-muted);
          font-size: 0.95rem;
          line-height: 1.75;
        }

        .leadershipMeta {
          flex: 0 0 auto;
          align-self: flex-end;
          justify-content: flex-end;
          text-align: right;
        }

        @media (max-width: 900px) {
          .aboutContainer {
            width: min(94vw, 760px);
          }

          .educationGrid,
          .technicalGrid {
            grid-template-columns: 1fr;
          }

          .leadershipCard {
            display: block;
          }

          .leadershipMeta {
            margin-top: 22px;
            justify-content: flex-start;
            text-align: left;
          }
        }

        @media (max-width: 560px) {
          .about {
            padding-top: 76px;
            padding-bottom: 76px;
          }

          .aboutHeader {
            margin-bottom: 38px;
          }

          .aboutHeader h2 {
            font-size: clamp(2.35rem, 11vw, 3.5rem);
          }

          .aboutCard {
            padding: 22px;
            border-radius: 20px;
          }

          .technicalItem:hover {
            transform: translateY(-5px);
          }

          .technicalItem:hover p {
            font-size: 0.96rem;
          }
        }
      `}</style>
    </>
  );
}


// ================= Navbar.js =================
function Navbar({ mode, setMode }) {
  const navigateTo = (id) => {
    const target = document.getElementById(id);
    if (!target) return;

    window.history.pushState(null, "", `#${id}`);

    if (window.__lenis) {
      window.__lenis.scrollTo(target, {
        offset: -95,
        duration: 1.1,
      });
    } else {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const nextMode = () => {
    if (mode === "cyber") setMode("dark");
    else if (mode === "dark") setMode("light");
    else setMode("cyber");
  };

  const modeText =
    mode === "cyber"
      ? "Studio"
      : mode === "dark"
      ? "Night"
      : "Paper";

  return (
    <nav className="navbar">
      <a className="brandMark" href="#home" aria-label="Anurag Karmakar, home">
        AK <span>ENGINEERING</span>
      </a>

      

<div className="links">
  <button type="button" onClick={() => navigateTo("home")}>Home</button>
  <button type="button" onClick={() => navigateTo("projects")}>Projects</button>

  <Link href="/hackathons">
    Hackathons
  </Link>

  <button type="button" onClick={() => navigateTo("tech")}>Tech</button>
  <button type="button" onClick={() => navigateTo("contact")}>Contact</button>
</div>

      <button type="button" className="modeButton" onClick={nextMode} aria-label={`Current theme ${modeText}. Switch theme`}>
        {modeText}
      </button>

      <style jsx>{`
        .navbar {
          position: fixed;
          top: 20px;
          left: 50%;
          transform: translateX(-50%);
          width: min(92%, 1100px);
          z-index: 999;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 14px;
          padding: 10px 14px;
          border-radius: 28px;
          background: var(--panel);
          border: 1px solid var(--border);
          box-shadow: var(--shadow-soft);
          backdrop-filter: blur(20px);
        }

        .clockWrap {
          position: relative;
          flex: 0 0 auto;
        }

        .clockButton {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          min-height: 38px;
          padding: 7px 10px;
          border-radius: 13px;
          border: 1px solid var(--border);
          background: var(--panel);
          color: var(--text);
          cursor: default;
        }

        .clockDot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #22c55e;
          box-shadow: 0 0 10px rgba(34, 197, 94, 0.8);
        }

        .clockButton strong {
          color: var(--accent);
          font-size: 1rem;
          letter-spacing: 1px;
          font-variant-numeric: tabular-nums;
        }

        .zoneName {
          color: var(--text-muted);
          font-size: 0.67rem;
          white-space: nowrap;
        }

        .clockChevron {
          color: var(--text-muted);
          font-size: 14px;
          line-height: 1;
        }

        .timezoneMenu {
          position: absolute;
          top: calc(100% + 10px);
          left: 0;
          width: 230px;
          padding: 10px;
          border: 1px solid var(--border);
          border-radius: 16px;
          background: var(--panel-strong);
          box-shadow: 0 20px 55px rgba(0, 0, 0, 0.38);
          backdrop-filter: blur(20px);
          opacity: 0;
          visibility: hidden;
          transform: translateY(-6px);
          pointer-events: none;
          transition: opacity 0.2s ease, transform 0.2s ease, visibility 0.2s ease;
        }

        .clockWrap:hover .timezoneMenu,
        .clockWrap:focus-within .timezoneMenu {
          opacity: 1;
          visibility: visible;
          transform: translateY(0);
          pointer-events: auto;
        }

        .timezoneTitle {
          padding: 6px 9px 8px;
          color: var(--text-muted);
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1.5px;
        }

        .timezoneOption {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 9px 10px;
          border: 0;
          border-radius: 10px;
          background: transparent;
          color: var(--text);
          cursor: pointer;
          text-align: left;
          font-size: 0.82rem;
        }

        .timezoneOption:hover,
        .timezoneOption.selected {
          background: var(--panel-strong);
          color: var(--accent);
        }

        .timezoneOption small {
          color: var(--text-muted);
          font-size: 0.67rem;
        }

        .links {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 24px;
        }

        .links button,
.links a {
  border: 0;
  background: transparent;
  color: var(--text);
  padding: 6px 0;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  opacity: 0.86;
  text-decoration: none;
  transition: color 0.25s ease, opacity 0.25s ease, transform 0.25s ease;
}

.links button:hover,
.links a:hover {
  opacity: 1;
  color: var(--accent);
  transform: translateY(-1px);
}

        .modeButton {
          padding: 9px 17px;
          border-radius: 999px;
          border: 1px solid var(--border);
          background: var(--panel);
          color: var(--text);
          cursor: pointer;
          white-space: nowrap;
          transition: transform 0.25s ease, background 0.25s ease, border-color 0.25s ease;
        }

        .modeButton:hover {
          transform: translateY(-1px);
          background: var(--panel-strong);
          border-color: var(--accent);
        }

        @media (max-width: 850px) {
          .navbar {
            width: calc(100% - 24px);
          }

          .zoneName {
            display: none;
          }

          .links {
            gap: 15px;
          }

          .links button {
            font-size: 0.84rem;
          }
        }

        @media (max-width: 650px) {
          .navbar {
            top: 10px;
            display: grid;
            grid-template-columns: 1fr auto;
            gap: 8px;
            padding: 9px 10px;
            border-radius: 18px;
          }

          .links {
            grid-column: 1 / -1;
            justify-content: space-between;
            gap: 8px;
          }

          .links button {
            font-size: 0.78rem;
          }

          .clockButton {
            min-height: 34px;
            padding: 6px 8px;
          }

          .clockButton strong {
            font-size: 0.88rem;
          }

          .modeButton {
            padding: 8px 11px;
            font-size: 0.72rem;
          }

          .timezoneMenu {
            width: 210px;
          }
        }
      `}</style>
    </nav>
  );
}


// ================= Experience.js =================
gsap.registerPlugin(ScrollTrigger);

function Experience() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const cards = gsap.utils.toArray(".expCard");

    cards.forEach((card) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 70, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 88%",
            end: "top 55%",
            scrub: 1,
          },
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <>
      <section id="experience" className="experience" ref={sectionRef}>
        {/* Centered experience introduction — kept separate from the job cards */}
        <header className="experienceHeader">
          <p className="tag">EXPERIENCE</p>
          <h2>Enterprise Systems. Real Production Impact.</h2>
          <p className="desc">
            Building scalable workflows, ServiceNow automation, CI/CD operations,
            and enterprise platforms through hands-on software engineering,
            security research, and application development experience.
          </p>
        </header>

        {/* Experience cards remain in their own full-width area */}
        <div className="rightPanel">
          <div className="expCard">
            <div className="jobMeta">
              <span className="company">STMicroelectronics</span>
              <span className="period">July 2025 – Present</span>
            </div>
            <h3>Project Trainee (Software Engineer Intern)</h3>
            <p className="location">Greater Noida, India</p>
            <div className="line" />
            <ul>
              <li>
                Built and maintained <strong>enterprise-scale internal web applications</strong> using
                <strong> TypeScript, Vue.js, and Java (Spring Boot)</strong> with focus on clean architecture
                and maintainability.
              </li>
              <li>
                Designed and implemented <strong>TypeScript-based automation tests</strong> to validate
                <strong> end-to-end application workflows and edge cases</strong>, reducing manual regression effort.
              </li>
              <li>
                Authored <strong>functional, edge-case, and regression</strong> scenarios alongside development
                to ensure business logics.
              </li>
              <li>
                Integrated front-end components with <strong>REST APIs and databases</strong>, contributing to
                performance and reliability improvements.
              </li>
              <li>
                Worked extensively on <strong>ServiceNow Strategic Portfolio Management (SPM)</strong> including
                Resource Assignment, Project Workspace, and Resource Workspace configurations.
              </li>
              <li>
                Actively contributing to the development of a new <strong>ServiceNow Workspace</strong>,
                collaborating with <strong>stakeholders and senior developers</strong>.
              </li>
            </ul>
          </div>

          <div className="expCard">
            <div className="jobMeta">
              <span className="company">Tata Elxsi</span>
              <span className="period">August 2022 – November 2022</span>
            </div>
            <h3>Cyber Security Developer and Researcher</h3>
            <p className="location">Bengaluru, India</p>
            <div className="line" />
            <ul>
              <li>
                Developed a <strong>fuzzing framework</strong> to check for <strong>malicious codes</strong> to
                provide service to around <strong>100+ viewers</strong>.
              </li>
              <li>
                Worked with the team, obtained <strong>security updates</strong> and <strong>vulnerabilities</strong>
                using <strong>Hack The Box software</strong>.
              </li>
              <li>
                Addressed the <strong>security issues</strong> that have affected Netflix over the past three years.
              </li>
            </ul>
          </div>

          <div className="expCard">
            <div className="jobMeta">
              <span className="company">Infelearn</span>
              <span className="period">May 2021 – June 2021</span>
            </div>
            <h3>Software Developer</h3>
            <p className="location">Bengaluru, India</p>
            <div className="line" />
            <ul>
              <li>
                Established a <strong>Web chatbot</strong> using <strong>Jquery</strong> and <strong>Rivescript</strong>
                to <strong>manipulate the conversation</strong> responsibly.
              </li>
              <li>
                Refined and performed a <strong>Donation portal</strong> to help the <strong>20 new users</strong>
                to make the <strong>payments more reliable</strong>.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <style jsx>{`
        .experience {
          min-height: 100vh;
          background: transparent;
          color: var(--text);
          padding: 140px 7%;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        /* The section title now behaves like the redesigned About Me header:
           one centered heading, with no artificial left/right split. */
        .experienceHeader {
          width: min(100%, 1050px);
          margin: 0 auto 70px;
          text-align: center;
        }

        .tag {
          display: inline-block;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 3px;
          opacity: 0.62;
          margin: 0 0 22px;
          padding: 7px 14px;
          border: 1px solid var(--border);
          border-radius: 999px;
          background: var(--panel);
        }

        .experienceHeader h2 {
          width: 100%;
          max-width: 1050px;
          margin: 0 auto;
          text-align: center;
          font-size: clamp(3rem, 6vw, 6.2rem);
          line-height: 1.02;
          font-weight: 850;
          letter-spacing: -0.055em;
        }

        .desc {
          max-width: 820px;
          margin: 24px auto 0;
          font-size: 1rem;
          line-height: 1.85;
          color: var(--text-muted);
        }

        /* Cards are now below the centered heading, so changing the heading
           alignment does not squeeze or disturb the experience content. */
        .rightPanel {
          width: min(100%, 1080px);
          display: flex;
          flex-direction: column;
          gap: 24px;
          margin: 0 auto;
        }

        .expCard {
          border-radius: 28px;
          padding: 36px;
          background: var(--panel);
          border: 1px solid var(--border);
          backdrop-filter: blur(18px);
          box-shadow: var(--shadow-soft);
          transition: transform 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease;
        }

        .expCard:hover {
          transform: translateY(-6px);
          border-color: rgba(44, 180, 255, 0.38);
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.25);
        }

        .jobMeta {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          gap: 20px;
          flex-wrap: wrap;
          margin-bottom: 14px;
        }

        .company {
          font-size: 12px;
          letter-spacing: 3px;
          text-transform: uppercase;
          opacity: 0.65;
          font-weight: 700;
        }

        .period {
          font-size: 0.95rem;
          opacity: 0.72;
          white-space: nowrap;
        }

        .expCard h3 {
          font-size: clamp(1.45rem, 2.2vw, 2rem);
          line-height: 1.2;
          font-weight: 800;
          margin: 0 0 8px;
        }

        .location {
          opacity: 0.72;
          margin: 0 0 24px;
        }

        .line {
          height: 1px;
          background: var(--border);
          margin-bottom: 22px;
        }

        .expCard ul {
          padding-left: 20px;
          margin: 0;
          line-height: 1.8;
          opacity: 0.88;
        }

        .expCard li {
          margin-bottom: 12px;
        }

        .expCard li:last-child {
          margin-bottom: 0;
        }

        .expCard strong {
          color: var(--text);
          font-weight: 700;
        }

        @media (max-width: 1000px) {
          .experience {
            padding: 100px 6%;
          }

          .experienceHeader {
            margin-bottom: 55px;
          }
        }

        @media (max-width: 600px) {
          .experience {
            min-height: auto;
            padding: 76px 16px;
          }

          .experienceHeader {
            margin-bottom: 42px;
          }

          .experienceHeader h2 {
            max-width: 100%;
            font-size: clamp(2.5rem, 12vw, 4.1rem);
            line-height: 1.03;
            letter-spacing: -0.045em;
          }

          .desc {
            font-size: 0.94rem;
            line-height: 1.75;
          }

          .expCard {
            padding: 24px;
            border-radius: 20px;
          }

          .jobMeta {
            display: block;
          }

          .period {
            display: block;
            margin-top: 7px;
            white-space: normal;
          }

          .expCard h3 {
            font-size: 1.45rem;
          }

          .expCard ul {
            line-height: 1.7;
          }
        }
      `}</style>
    </>
  );
}


// ================= FeaturedCaseStudy.js =================
// components/FeaturedCaseStudy.js
function FeaturedCaseStudy() {
  // FLAGSHIP PROJECT removed per request — component retained as a no-op placeholder
  return null;
}


// ================= Contact.js =================
function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="contactCard">
        <div className="label">Contact</div>

        <h2>
          Let's build the next high-impact system together.
        </h2>

        <p>
          Enterprise automation, AI-enabled workflows, and product-ready
          platforms delivered with reliability, speed, and strategic clarity.
        </p>

        <div className="contactList">
          <a href="tel:+918073497325" aria-label="Call +91 80734 97325">Phone</a>
          <a href="mailto:anuragkar2503@gmail.com" aria-label="Email anuragkar2503@gmail.com">Email</a>
          <a href="https://www.linkedin.com/in/anurag-karmakar-a23b8918a/" target="_blank" rel="noreferrer" aria-label="Open LinkedIn profile">
            LinkedIn
          </a>
          <a href="https://github.com/AnuragkGithub" target="_blank" rel="noreferrer" aria-label="Open GitHub profile">
            GitHub
          </a>
        </div>
      </div>

      <style jsx>{`
        .contact {
          min-height: 100vh;
          background: transparent;
          padding: 120px 80px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text);
        }

        .contactCard {
          max-width: 760px;
          width: 100%;
          padding: clamp(22px, 6vw, 60px);
          border-radius: 32px;
          background: var(--panel);
          border: 1px solid var(--border);
          backdrop-filter: blur(22px);
          box-shadow: var(--shadow-soft);
        }

        .label {
          font-size: 0.9rem;
          text-transform: uppercase;
          letter-spacing: 3px;
          opacity: 0.72;
          margin-bottom: 24px;
          color: var(--text-muted);
        }

        h2 {
          font-size: clamp(3rem, 6vw, 5rem);
          line-height: 1.02;
          margin-bottom: 28px;
          letter-spacing: -1px;
          color: var(--text);
        }

        p {
          font-size: 1.05rem;
          line-height: 1.8;
          opacity: 0.85;
          max-width: 620px;
          margin-bottom: 42px;
          color: var(--text-muted);
        }

        .contactList {
          display: grid;
          gap: 18px;
        }

        .contactList a {
          display: inline-flex;
          align-items: center;
          padding: 16px 20px;
          border-radius: 18px;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid var(--border);
          color: var(--text);
          transition: transform 0.3s ease, background 0.3s ease;
        }

        .contactList a:hover {
          transform: translateY(-2px);
          background: rgba(56, 189, 248, 0.14);
        }

        @media (max-width: 900px) {
          .contact {
            min-height: auto;
            padding: 80px clamp(20px, 5vw, 40px);
          }
        }

        @media (max-width: 560px) {
          .contact {
            padding: 76px 16px;
          }

          h2 {
            font-size: clamp(2rem, 9vw, 3.2rem);
            line-height: 1.1;
          }

          p {
            margin-bottom: 30px;
            font-size: 0.98rem;
          }

          .contactList {
            gap: 12px;
          }

          .contactList a {
            min-height: 48px;
            padding: 13px 16px;
          }
        }
      `}</style>
    </section>
  );
}



// ================= Hero.js (custom split-screen landing) =================
function Hero() {
  const name = "ANURAG KARMAKAR";
  const [activeFocus, setActiveFocus] = useState(0);
  const focusAreas = [
    {
      label: "Enterprise",
      title: "Systems built for real workflows.",
      description: "Enterprise applications, ServiceNow workspaces, and end-to-end automation.",
      tools: ["TypeScript", "Vue.js", "Spring Boot", "ServiceNow"],
    },
    {
      label: "AI + data",
      title: "Useful intelligence, connected to data.",
      description: "Full-stack products, analytics, and applied AI/ML workflows.",
      tools: ["Python", "FastAPI", "PostgreSQL", "LLM workflows"],
    },
    {
      label: "Security",
      title: "Engineering with risk in view.",
      description: "Security research, fuzzing, and vulnerability-focused development.",
      tools: ["Fuzzing", "Hack The Box", "Cybersecurity", "Testing"],
    },
  ];
  const selectedFocus = focusAreas[activeFocus];

  return (
    <>
      <section
        id="home"
        className="heroSplitStage"
      >
        <div className="heroSplitPin">
          <div className="heroGridTexture" aria-hidden="true" />


          <div className="heroSplitLayout">
            <div className="heroSplitCopy">
              <div className="heroSplitInner">
                <div className="badge">
                  <span className="badge-dot" />
                  SOFTWARE ENGINEER • SERVICENOW • FULL STACK
                </div>

                <h1 className="name-container" aria-label={name}>
                  <span className="name-word">ANURAG</span>
                  <span className="name-word name-surname">KARMAKAR</span>
                </h1>

                <div className="heroAbout">
                  <h2>Software engineer. Systems thinker.</h2>
                  <p>
                    I build enterprise applications, intelligent workflows, and
                    full-stack products, connecting thoughtful engineering to
                    problems people actually need solved.
                  </p>
                </div>

                <div className="buttons heroSplitButtons">
                  <button type="button" className="primary-btn" onClick={() => {
                    const target = document.getElementById("projects");
                    if (target) {
                      window.history.pushState(null, "", "#projects");
                      if (window.__lenis) {
                        window.__lenis.scrollTo(target, { offset: -95, duration: 1.1 });
                      } else {
                        target.scrollIntoView({ behavior: "smooth", block: "start" });
                      }
                    }
                  }}>See My Work</button>
                  <button type="button" className="secondary-btn" onClick={() => {
                    const target = document.getElementById("contact");
                    if (target) {
                      window.history.pushState(null, "", "#contact");
                      if (window.__lenis) {
                        window.__lenis.scrollTo(target, { offset: -95, duration: 1.1 });
                      } else {
                        target.scrollIntoView({ behavior: "smooth", block: "start" });
                      }
                    }
                  }}>Contact Me</button>
                </div>
              </div>
            </div>

            <aside
              className="heroPhotoGallery"
              aria-label="Engineering focus explorer"
            >
              <div className="focusPanel">
                <div className="focusPanelHeader">
                  <span>ENGINEERING FOCUS</span>
                  <span>0{activeFocus + 1} / 0{focusAreas.length}</span>
                </div>
                <div className="focusTabs" role="group" aria-label="Choose an engineering focus">
                  {focusAreas.map((area, index) => (
                    <button
                      key={area.label}
                      type="button"
                      aria-pressed={index === activeFocus}
                      className={index === activeFocus ? "focusTab active" : "focusTab"}
                      onClick={() => setActiveFocus(index)}
                    >
                      {area.label}
                    </button>
                  ))}
                </div>
                <div className="focusReadout" role="tabpanel" aria-live="polite" key={selectedFocus.label}>
                  <span className="focusIndex">FOCUS / 0{activeFocus + 1}</span>
                  <h2>{selectedFocus.title}</h2>
                  <p>{selectedFocus.description}</p>
                  <div className="focusTools" aria-label="Relevant technologies">
                    {selectedFocus.tools.map((tool) => <span key={tool}>{tool}</span>)}
                  </div>
                </div>
                <div className="focusPanelFooter">
                  <span className="focusSignal" />
                  <span>BUILD · TEST · ITERATE</span>
                  <span>IND / 2026</span>
                </div>
              </div>
            </aside>
          </div>

          <div className="heroScrollCue">
            <span className="scrollCueLine" />
            <span>SCROLL TO EXPLORE</span>
          </div>
        </div>
      </section>

      <style jsx>{`
        .heroSplitStage {
          position: relative;
          width: 100%;
          overflow: clip;
          height: 155vh;
          background: transparent;
          color: var(--text);
          isolation: isolate;
        }

        .heroSplitPin {
          position: sticky;
          top: 0;
          height: 100svh;
          min-height: 680px;
          display: flex;
          align-items: center;
          overflow: hidden;
          padding: 115px 5vw 70px;
          box-sizing: border-box;
          background: transparent;
        }

        .heroGridTexture {
          position: absolute;
          inset: 0;
          z-index: 0;
          pointer-events: none;
          opacity: 0.22;
          background-image:
            linear-gradient(var(--border) 1px, transparent 1px),
            linear-gradient(90deg, var(--border) 1px, transparent 1px);
          background-size: 64px 64px;
          mask-image: linear-gradient(to right, #000, transparent 82%);
        }

        .heroSplitLayout {
          width: 100%;
          max-width: 1600px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 3vw;
          position: relative;
          z-index: 2;
        }

        /* Centered end-state: all hero content moves and resizes as one unit. */
        .heroSplitStage.is-centered .heroSplitLayout {
          justify-content: center;
          gap: 0;
        }

        .heroSplitStage.is-centered .heroSplitCopy {
          flex-basis: 100% !important;
          width: 100%;
          transform: translateX(0) !important;
        }

        .heroSplitStage.is-centered .heroSplitInner {
          max-width: 1220px;
          width: min(100%, 1220px);
          align-items: center;
          text-align: center;
        }

        .heroSplitStage.is-centered .badge {
          margin-left: auto;
          margin-right: auto;
        }

        .heroSplitStage.is-centered .name-container {
          justify-content: center;
          text-align: center;
          width: 100%;
          max-width: 100%;
          font-size: clamp(2.25rem, 4.8vw, 5.1rem);
          line-height: 1.05;
          letter-spacing: -0.055em;
          white-space: nowrap;
          flex-wrap: nowrap;
          gap: 0.16em;
          margin-bottom: 28px;
        }

        .heroSplitStage.is-centered .heroAbout,
        .heroSplitStage.is-centered .heroSplitButtons {
          width: 100%;
          justify-content: center;
          gap: 18px;
        }

        .heroSplitStage.is-centered .heroSplitButtons button {
          min-width: 160px;
          min-height: 52px;
          padding: 15px 30px;
          font-size: 15px;
        }

        .heroSplitStage.is-centered .heroPhotoGallery {
          flex-basis: 0 !important;
          width: 0;
          opacity: 0;
          pointer-events: none;
          overflow: hidden;
        }

        .heroSplitCopy {
          min-width: 0;
          flex-shrink: 0;
          transition: flex-basis 700ms cubic-bezier(0.22, 1, 0.36, 1),
            transform 700ms cubic-bezier(0.22, 1, 0.36, 1);
          will-change: flex-basis, transform;
        }

        .heroSplitInner {
          width: 100%;
          max-width: 790px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 9px 15px;
          border: 1px solid var(--border);
          border-radius: 999px;
          background: var(--panel);
          color: var(--text);
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.5px;
          margin-bottom: 22px;
          backdrop-filter: blur(14px);
        }

        .badge-dot {
          width: 7px;
          height: 7px;
          flex: 0 0 7px;
          border-radius: 50%;
          background: var(--accent);
          box-shadow: 0 0 12px var(--accent);
        }

        .name-container {
          display: flex;
          flex-wrap: wrap;
          gap: 0.15em;
          align-items: center;
          justify-content: flex-start;
          width: 100%;
          margin: 0 0 25px;
          font-family: var(--font-sans);
          font-size: clamp(2.5rem, 4.4vw, 5.4rem);
          line-height: 1.02;
          font-weight: 900;
          letter-spacing: 0;
          color: var(--text);
        }

        .name-word {
          display: inline-flex;
          white-space: nowrap;
        }

        .name-letter {
          display: inline-block;
          transform-origin: center bottom;
          transition: color 0.25s ease, text-shadow 0.25s ease;
        }

        .name-surname { color: var(--accent); }

        .name-letter:hover {
          animation: heroLetterJump 0.55s ease;
          color: var(--accent);
          text-shadow: 0 0 18px var(--accent);
        }

        @keyframes heroLetterJump {
          0%, 100% { transform: translateY(0) scale(1); }
          35% { transform: translateY(-12px) scale(1.08); }
          65% { transform: translateY(0) scale(0.98); }
        }

        .heroAbout {
          width: 100%;
          box-sizing: border-box;
          padding: 22px 24px;
          margin-bottom: 18px;
          border: 1px solid var(--border);
          border-radius: 14px;
          border-left: 2px solid var(--accent);
          background: var(--panel);
          box-shadow: var(--shadow-soft);
          backdrop-filter: blur(18px);
          transition: transform 350ms ease, border-color 350ms ease,
            box-shadow 350ms ease, background 350ms ease;
        }

        .heroAbout:hover {
          transform: translateY(-6px);
          border-color: var(--accent);
          box-shadow: 0 20px 55px rgba(0, 0, 0, 0.24),
            0 0 0 1px color-mix(in srgb, var(--accent) 30%, transparent);
          background: var(--panel-strong);
        }

        .heroAbout h2 {
          margin: 0 0 10px;
          font-size: clamp(1.5rem, 2vw, 2rem);
          color: var(--text);
        }

        .heroAbout p {
          margin: 0;
          color: var(--text-muted);
          font-size: 0.96rem;
          line-height: 1.7;
        }

        .heroAbout .heroAboutExtra { margin-top: 9px; }

        .recruiter-points {
          display: grid;
          width: 100%;
          box-sizing: border-box;
          gap: 13px;
          padding: 20px 22px;
          margin-bottom: 22px;
          border: 1px solid var(--border);
          border-radius: 22px;
          background: var(--panel);
          box-shadow: var(--shadow-soft);
          backdrop-filter: blur(18px);
        }

        .bullet-point {
          display: flex;
          align-items: flex-start;
          gap: 12px;
        }

        .bullet-icon { flex-shrink: 0; font-size: 1.1rem; line-height: 1.5; }

        .bullet-point p {
          margin: 0;
          color: var(--text-muted);
          font-size: 0.88rem;
          line-height: 1.6;
        }

        .bullet-point strong { color: var(--text); }

        .heroSplitButtons {
          display: flex;
          align-items: center;
          justify-content: flex-start;
          gap: 14px;
          flex-wrap: wrap;
        }

        .primary-btn, .secondary-btn {
          display: inline-flex;
          justify-content: center;
          align-items: center;
          min-height: 48px;
          padding: 13px 25px;
          border-radius: 13px;
          border: 1px solid var(--border);
          text-decoration: none;
          font-size: 14px;
          cursor: pointer;
          font-weight: 700;
          transition: transform 250ms ease, box-shadow 250ms ease,
            background 250ms ease, border-color 250ms ease;
        }

        .primary-btn {
          color: #07111d;
          background: linear-gradient(135deg, var(--accent), var(--accent-soft));
          border-color: transparent;
          box-shadow: 0 10px 28px rgba(56, 189, 248, 0.2);
        }

        .secondary-btn { color: var(--text); background: var(--panel); }
        .primary-btn:hover, .secondary-btn:hover { transform: translateY(-3px); }
        .secondary-btn:hover { border-color: var(--accent); background: var(--panel-strong); }

        .heroPhotoGallery {
          min-width: 0;
          flex-shrink: 0;
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          transition: flex-basis 700ms cubic-bezier(0.22, 1, 0.36, 1),
            opacity 600ms ease, transform 700ms cubic-bezier(0.22, 1, 0.36, 1);
          will-change: flex-basis, opacity, transform;
        }

        .photoGalleryHeading {
          width: min(100%, 540px);
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          margin-bottom: 18px;
          color: var(--text-muted);
          font-size: 11px;
          letter-spacing: 1.4px;
          text-transform: uppercase;
        }

        .photoGalleryEyebrow { font-weight: 800; color: var(--text); }
        .photoGalleryHint { opacity: 0.7; white-space: nowrap; }

        .photoStack {
          position: relative;
          width: min(100%, 540px);
          height: min(55vh, 510px);
          min-height: 340px;
          perspective: 1200px;
        }

        .photoCard {
          position: absolute;
          inset: 0;
          width: 82%;
          height: 88%;
          padding: 0;
          overflow: hidden;
          border: 1px solid var(--border);
          border-radius: 14px;
          background: var(--panel);
          box-shadow: 0 24px 70px rgba(0, 0, 0, 0.35);
          cursor: pointer;
          transform-origin: center center;
          transition: transform 650ms cubic-bezier(0.22, 1, 0.36, 1),
            opacity 500ms ease, filter 500ms ease, box-shadow 500ms ease;
        }

        .photoCard img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          user-select: none;
          transition: transform 900ms cubic-bezier(0.2, 0.7, 0.2, 1);
        }

        .photoCard-0 {
          z-index: 3;
          left: 9%;
          top: 5%;
          transform: rotate(-3deg) translateY(0);
        }

        .photoCard-1 {
          z-index: 2;
          left: 14%;
          top: 1%;
          transform: rotate(7deg) translate(12px, 6px) scale(0.94);
          filter: saturate(0.75) brightness(0.8);
        }

        .photoCard-2 {
          z-index: 1;
          left: 4%;
          top: 9%;
          transform: rotate(-10deg) translate(-12px, 12px) scale(0.88);
          filter: saturate(0.65) brightness(0.65);
        }

        .photoCard:hover, .photoCardActive:hover {
          z-index: 5;
          transform: rotate(0deg) translateY(-8px) scale(1.02);
          filter: none;
          box-shadow: 0 32px 90px rgba(0, 0, 0, 0.5), 0 0 0 1px var(--accent);
        }

        .photoCard:hover img { transform: scale(1.06); }

        .photoCardOverlay {
          position: absolute;
          inset: auto 0 0;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          padding: 42px 20px 18px;
          color: white;
          text-align: left;
          font-size: 13px;
          font-weight: 800;
          background: linear-gradient(transparent, rgba(0, 0, 0, 0.78));
        }

        .photoCardArrow { font-size: 22px; }

        .photoGalleryControls {
          width: min(100%, 540px);
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 10px;
        }

        .photoGalleryDots, .photoGalleryArrows {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .photoDot {
          width: 8px;
          height: 8px;
          padding: 0;
          border: 0;
          border-radius: 99px;
          background: var(--text-muted);
          opacity: 0.4;
          cursor: pointer;
          transition: width 250ms ease, opacity 250ms ease, background 250ms ease;
        }

        .photoDot.active {
          width: 26px;
          opacity: 1;
          background: var(--accent);
        }

        .photoGalleryArrows button {
          width: 38px;
          height: 38px;
          border: 1px solid var(--border);
          border-radius: 50%;
          background: var(--panel);
          color: var(--text);
          font-size: 20px;
          cursor: pointer;
          transition: transform 250ms ease, border-color 250ms ease;
        }

        .photoGalleryArrows button:hover {
          transform: translateY(-2px);
          border-color: var(--accent);
        }

        .photoReplaceNote {
          width: min(100%, 540px);
          margin: 10px 0 0;
          color: var(--text-muted);
          opacity: 0.62;
          font-size: 10px;
          line-height: 1.4;
          text-align: center;
        }

        .heroScrollCue {
          position: absolute;
          bottom: 25px;
          left: 50%;
          display: flex;
          align-items: center;
          gap: 10px;
          color: var(--text-muted);
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 2px;
          white-space: nowrap;
          transform: translateX(-50%);
          opacity: 0.75;
          transition: opacity 300ms ease;
        }

        .heroScrollCueHidden { opacity: 0; }
        .scrollCueLine {
          display: inline-block;
          width: 32px;
          height: 1px;
          background: var(--accent);
          animation: scrollCuePulse 1.6s ease-in-out infinite;
        }

        @keyframes scrollCuePulse {
          0%, 100% { transform: scaleX(0.55); opacity: 0.45; }
          50% { transform: scaleX(1); opacity: 1; }
        }

        @keyframes heroGlowDrift {
          from { transform: translate3d(-4%, -3%, 0) scale(0.92); }
          to { transform: translate3d(6%, 5%, 0) scale(1.08); }
        }

        @media (max-width: 1100px) {
          .heroSplitPin { padding-left: 4vw; padding-right: 4vw; }
          .heroSplitLayout { gap: 2vw; }
          .heroSplitCopy { flex-basis: 58% !important; }
          .heroPhotoGallery { flex-basis: 42% !important; }
          .name-container { font-size: clamp(2.3rem, 4.5vw, 4rem); }
          .heroAbout { padding: 18px 20px; }
          .recruiter-points { padding: 17px 19px; gap: 10px; }
          .bullet-point p { font-size: 0.82rem; }
          .photoStack { min-height: 300px; }
        }

        @media (max-width: 1100px) {
          .heroSplitStage.is-centered .name-container {
            font-size: clamp(2rem, 5vw, 4.2rem);
          }
          .heroSplitStage.is-centered .heroSplitInner {
            max-width: 800px;
          }
        }

        @media (max-width: 760px) {
          .heroSplitStage { height: auto; min-height: 100svh; }
          .heroSplitStage.is-centered .heroSplitLayout { justify-content: flex-start; }
          .heroSplitStage.is-centered .heroSplitCopy { flex-basis: auto !important; }
          .heroSplitStage.is-centered .heroSplitInner { width: 100%; }
          .heroSplitStage.is-centered .heroAbout { text-align: left; }
          .heroSplitStage.is-centered .name-container { letter-spacing: -0.045em; }
          .heroPhotoGallery { max-width: 620px; margin-inline: auto; }
          .heroSplitPin {
            position: relative;
            height: auto;
            min-height: 100svh;
            padding: 115px 5% 60px;
            overflow: hidden;
          }
          .heroSplitLayout { display: flex; flex-direction: column; gap: 38px; }
          .heroSplitCopy, .heroPhotoGallery {
            flex-basis: auto !important;
            width: 100%;
            transform: none !important;
            opacity: 1 !important;
          }
          .heroSplitStage.is-centered .heroPhotoGallery {
            flex-basis: auto !important;
            width: 100%;
            opacity: 1;
            pointer-events: auto;
            overflow: visible;
          }
          .heroSplitStage.is-centered .heroSplitInner {
            align-items: flex-start;
            text-align: left;
          }
          .heroSplitStage.is-centered .name-container {
            justify-content: flex-start;
            text-align: left;
            font-size: clamp(2rem, 8vw, 3.6rem);
            white-space: normal;
            flex-wrap: wrap;
          }
          .heroSplitStage.is-centered .heroSplitButtons {
            justify-content: flex-start;
          }
          .heroSplitStage.is-centered .heroAbout,
          .heroSplitStage.is-centered .recruiter-points {
            max-width: 100%;
          }
          .heroSplitInner { max-width: 620px; }
          .name-container { font-size: clamp(2.2rem, 9vw, 4rem); }
          .heroPhotoGallery { max-width: 600px; }
          .photoStack { height: 420px; min-height: 300px; }
          .photoCard { width: 85%; height: 88%; }
          .heroScrollCue { display: none; }
        }

        @media (max-width: 480px) {
          .heroSplitPin { padding-top: 105px; }
          .badge { font-size: 8px; letter-spacing: 0.9px; padding: 8px 10px; }
          .heroAbout { padding: 17px; }
          .heroAbout p { font-size: 0.9rem; }
          .recruiter-points { padding: 16px; }
          .bullet-point p { font-size: 0.8rem; }
          .heroSplitButtons { width: 100%; }
          .heroSplitButtons button { flex: 1 1 100%; }
          .photoStack { height: 340px; min-height: 280px; }
          .photoGalleryHeading { font-size: 9px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .heroSplitCopy, .heroPhotoGallery, .photoCard, .photoCard img,
          .heroScrollCue, .scrollCueLine {
            transition: none !important;
            animation: none !important;
          }
        }
      `}</style>
    </>
  );
}


// ================= TechStack.js =================
gsap.registerPlugin(ScrollTrigger);
function TechStack() {
  const sectionRef = useRef();

  useEffect(() => {
    const cards = gsap.utils.toArray(".skillGroup");

    gsap.fromTo(
      cards,
      {
        opacity: 0,
        y: 80,
      },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      }
    );
  }, []);

  const skillGroups = [
    {
      title: "Languages & Web",
      description: "Core languages and standards used to build for the web.",
      skills: ["TypeScript", "JavaScript", "Python", "Java", "C++", "HTML5", "CSS3"],
    },
    {
      title: "Frontend",
      description: "Frameworks for component-driven interfaces and applications.",
      skills: ["React", "Next.js", "AngularJS", "Vue.js"],
    },
    {
      title: "Backend & APIs",
      description: "Application services, integrations, and API development.",
      skills: ["Node.js", "FastAPI", "Django REST", "Spring Boot", "REST APIs"],
    },
    {
      title: "Data & Cloud",
      description: "Relational and document data stores with cloud foundations.",
      skills: ["MongoDB", "PostgreSQL", "AWS"],
    },
    {
      title: "AI & Machine Learning",
      description: "Applied AI capabilities across product and engineering workflows.",
      skills: ["Machine Learning", "Computer Vision", "LLM Workflows", "Gemini API"],
    },
    {
      title: "Enterprise & Delivery",
      description: "Enterprise workflow platforms and collaborative delivery tools.",
      skills: ["ServiceNow", "CI/CD", "Git/GitHub"],
    },
  ];

  return (
    <section id="tech" className="tech-section" ref={sectionRef}>
      <div className="top">
        <p className="label">Tech Stack</p>
        <h2>I build systems with modern tools.</h2>
        <p className="sub">
          Engineering scalable products, enterprise workflows, and premium
          digital experiences.
        </p>
      </div>

      <div className="grid">
        {skillGroups.map((group) => (
          <article className="skillGroup" key={group.title}>
            <h3>{group.title}</h3>
            <p>{group.description}</p>
            <ul>
              {group.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <style jsx>{`
        .tech-section {
          min-height: 100vh;
          background: transparent;
          color: var(--text);
          padding: 140px clamp(24px, 6vw, 80px);
        }

        .top {
          max-width: 900px;
          margin-bottom: 70px;
        }

        .label {
          font-size: 14px;
          letter-spacing: 2px;
          text-transform: uppercase;
          opacity: 0.6;
          margin-bottom: 16px;
        }

        h2 {
          font-size: clamp(3rem, 6vw, 6rem);
          line-height: 1;
          margin-bottom: 24px;
          font-weight: 700;
          letter-spacing: -2px;
        }

        .sub {
          font-size: 1.1rem;
          opacity: 0.75;
          max-width: 700px;
          line-height: 1.8;
        }

        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
          gap: 16px;
        }

        .skillGroup {
          min-height: 210px;
          padding: 24px;
          border-radius: 8px;
          background: var(--panel);
          border: 1px solid var(--border);
          transition: transform 0.3s ease, border-color 0.3s ease, background 0.3s ease;
        }

        .skillGroup:hover {
          transform: translateY(-3px);
          background: var(--panel-strong);
          border-color: var(--accent);
        }

        .skillGroup h3 {
          margin: 0 0 8px;
          color: var(--text);
          font-size: 1.08rem;
        }

        .skillGroup p {
          margin: 0 0 18px;
          color: var(--text-muted);
          font-size: 0.88rem;
          line-height: 1.6;
        }

        .skillGroup ul {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          padding: 0;
          margin: 0;
          list-style: none;
        }

        .skillGroup li {
          padding: 6px 9px;
          border: 1px solid var(--border);
          border-radius: 4px;
          color: var(--text);
          font-size: 0.78rem;
          line-height: 1.2;
        }

        @media (max-width: 900px) {
          .tech-section {
            min-height: auto;
            padding: 100px clamp(20px, 5vw, 40px);
          }
        }

        @media (max-width: 560px) {
          .tech-section {
            padding: 76px 16px;
          }

          h2 {
            font-size: clamp(2.1rem, 9vw, 3.3rem);
            line-height: 1.08;
            letter-spacing: 0;
          }

          .top {
            margin-bottom: 36px;
          }

          .grid {
            grid-template-columns: minmax(0, 1fr);
            gap: 12px;
          }

          .skillGroup {
            min-height: 0;
            padding: 20px;
          }
        }
      `}</style>
    </section>
  );
}


// ================= ProjectShowcase.js =================
const projects = [
  {
    title: "GeoPulse Earth",
    category: "Geospatial",
    url: "https://github.com/AnuragkGithub/Geo-Pulse-AI",
    demoUrl: "https://geo-pulse-ai.vercel.app/",
    desc: "Explore Bengaluru with NASA Earth-observation layers, draw GeoJSON areas, and optionally share consenting field-device locations.",
    stack: ["Vue 3", "FastAPI", "Leaflet", "NASA GIBS"],
    visual: "geopulse",
    featured: true,
  },
  {
    title: "SmartVision",
    category: "Computer Vision",
    url: "https://github.com/AnuragkGithub/smartVision",
    demoUrl: "https://smart-vision-amber.vercel.app/",
    desc: "Reference-based image screening with highlighted differences, a human review shortlist, supervisor approval, and CSV records.",
    stack: ["React", "Node.js", "Sharp", "Image analysis"],
    visual: "smartvision",
    featured: true,
  },
  {
    title: "CIVIC360",
    category: "Product Engineering",
    url: "https://github.com/AnuragkGithub/NewsHub",
    demoUrl: "https://news-hub-kappa-beryl.vercel.app/",
    desc: "A current-affairs and exam-preparation workspace with source-linked news, timelines, saved stories, and daily quizzes.",
    stack: ["React", "Express", "RSS", "Vite"],
    visual: "civic360",
    featured: true,
  },
  {
    title: "AutoVerse",
    category: "Product Engineering",
    url: "https://github.com/AnuragkGithub/AI-CarVerse",
    demoUrl: "https://ai-car-verse.vercel.app/",
    desc: "A vehicle discovery prototype with catalogue search, trim comparison, saved cars, configuration, and an EMI calculator.",
    stack: ["React", "Vite", "Vehicle data", "UI systems"],
    visual: "autoverse",
    featured: true,
  },
  {
    title: "TraceBack AI",
    category: "Developer Tools",
    url: "https://github.com/AnuragkGithub/TraceBack-AI",
    demoUrl: "https://trace-back-ai-omega.vercel.app/",
    desc: "A debugging mentor that explains Python errors, proposes a minimal fix, and suggests a regression test; submitted code is not executed.",
    stack: ["Next.js", "TypeScript", "Python", "AI"],
    visual: "traceback",
    featured: true,
  },
  {
    title: "DecisionTrace AI",
    category: "AI Systems",
    url: "https://github.com/AnuragkGithub/DecisionTrace-AI",
    desc: "A local procurement-audit prototype with evidence-linked decisions, deterministic policy checks, trace replay, checkpoint recovery, and audit reports.",
    stack: ["Python", "Streamlit", "Agent workflows", "Audit trails"],
    visual: "decisiontrace",
    featured: true,
  },
  {
    title: "Project Rush",
    category: "3D & Games",
    url: "https://github.com/AnuragkGithub/DevRelay",
    desc: "A playable 3D endless-runner prototype built in Godot, with lane switching, jumps, slides, obstacle collisions, and score tracking.",
    stack: ["Godot 4.8", "GDScript", "3D", "Game systems"],
    visual: "projectrush",
    featured: true,
  },
  {
    title: "AgentOps-AI",
    category: "AI & Data",
    url: "https://github.com/AnuragkGithub/AgentOps-AI",
    desc: "AI-powered ops workflows for intelligent automation and monitoring.",
  },
  {
    title: "Dashboard",
    category: "Analytics",
    url: "https://github.com/AnuragkGithub/dashboard",
    desc: "Interactive analytics dashboard for business metrics and system insights.",
  },
  {
    title: "ESG-Data-Ingestion",
    category: "Analytics",
    url: "https://github.com/AnuragkGithub/ESG-Data-Ingestion",
    desc: "Data pipeline for ESG reporting, validation, and operational analytics.",
  },
  {
    title: "Scalable-Data-Processing-API",
    category: "Platforms",
    url: "https://github.com/AnuragkGithub/Scalable-Data-Processing-API",
    desc: "High-throughput API for data processing, integration, and real-time delivery.",
  },
  {
    title: "Expense-AI",
    category: "AI & Data",
    url: "https://github.com/AnuragkGithub/Expense-AI",
    desc: "Expense intelligence assistant using AI to categorize and summarize spend.",
  },
  {
    title: "Data-AI-Assistant",
    category: "AI & Data",
    url: "https://github.com/AnuragkGithub/Data-AI-Assistant",
    desc: "Conversational AI helper for data queries, reporting, and analytics workflows.",
  },
  {
    title: "Enterprise-Analytics-AI",
    category: "AI & Data",
    url: "https://github.com/AnuragkGithub/Enterprise-Analytics-AI",
    desc: "Enterprise analytics platform with AI-driven business insights.",
  },
  {
    title: "AI-Job-Analytics-System",
    category: "AI & Data",
    url: "https://github.com/AnuragkGithub/AI-Job-Analytics-System",
    desc: "Job market analytics and insight automation for recruiting and hiring.",
  },
  {
    title: "Job-Monitoring-Assistant",
    category: "Automation",
    url: "https://github.com/AnuragkGithub/Job-Monitoring-Assistant",
    desc: "Automated job monitoring assistant for pipeline health and alerting.",
  },
  {
    title: "Food-Health-APP",
    category: "Web apps",
    url: "https://github.com/AnuragkGithub/Food-Health-APP",
    desc: "Nutrition and meal management app built for health-focused user workflows.",
  },
  {
    title: "MERN_WebChatApp",
    category: "Web apps",
    url: "https://github.com/AnuragkGithub/MERN_WebChatApp",
    desc: "Real-time MERN chat application with authentication and messaging.",
  },
];

function ProjectShowcase() {
  const [activeCategory, setActiveCategory] = useState("Featured");
  const [searchTerm, setSearchTerm] = useState("");
  const categories = ["Featured", "All", ...new Set(projects.map((project) => project.category))];
  const normalizedSearch = searchTerm.trim().toLowerCase();
  const visibleProjects = projects.filter((project) => {
    const matchesCategory = activeCategory === "Featured"
      ? project.featured
      : activeCategory === "All" || project.category === activeCategory;
    const searchableText = `${project.title} ${project.category} ${project.desc} ${project.stack?.join(" ") || ""}`.toLowerCase();
    return matchesCategory && (!normalizedSearch || searchableText.includes(normalizedSearch));
  });

  return (
    <section id="projects" className="projectSection">
      <div className="projectHeader">
        <span>SELECTED SYSTEMS · {projects.length} PROJECTS</span>
        <h2 className="my-work-title">
          <span>Built for real problems.</span>
          <span>Designed to be explored.</span>
        </h2>
        <p>Browse selected work across AI, analytics, automation, and application development.</p>
      </div>

      <div className="projectBrowse">
        <label className="projectSearch">
          <span aria-hidden="true">⌕</span>
          <input
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search projects"
            aria-label="Search projects by name, category, or description"
          />
          {searchTerm && (
            <button type="button" onClick={() => setSearchTerm("")} aria-label="Clear project search">
              Clear
            </button>
          )}
        </label>
        <div className="projectFilters" role="group" aria-label="Filter projects by category">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={activeCategory === category ? "categoryButton active" : "categoryButton"}
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <p className="projectCount" aria-live="polite">
          {visibleProjects.length} / {projects.length} {visibleProjects.length === 1 ? "PROJECT" : "PROJECTS"}
        </p>
      </div>

      <div className="cardsGrid">
        {visibleProjects.map((project) => (
          <article key={project.title} className="projectCard">
            <div className={`projectVisual projectVisual-${project.visual || "archive"}`} aria-hidden="true">
              <span className="visualMeta">{project.featured ? "SELECTED BUILD" : "PROJECT ARCHIVE"}</span>
              <span className="visualSymbol">{project.visual === "geopulse" ? "12.9716° N" : project.visual === "smartvision" ? "Δ / REVIEW" : project.visual === "civic360" ? "C360 / BRIEF" : project.visual === "autoverse" ? "AUTO / 13" : project.visual === "traceback" ? "TRACE / 01" : project.visual === "decisiontrace" ? "EVIDENCE → DECISION" : project.visual === "projectrush" ? "LANE / 03" : "BUILD / OPEN"}</span>
              <span className="visualAccent" />
              <span className="visualFoot">{project.stack?.slice(0, 2).join(" · ") || "OPEN SOURCE"}</span>
            </div>
            <div className="projectCardHeading">
              <span className="projectCategory">{project.category}</span>
              <span className="projectStatus">{project.featured ? "FEATURED" : "ARCHIVE"}</span>
            </div>
            <h3 className="projectTitle">{project.title}</h3>
            <p>{project.desc}</p>
            {project.stack && (
              <div className="projectStack" aria-label="Technologies">
                {project.stack.map((item) => <span key={item}>{item}</span>)}
              </div>
            )}
            <div className="projectActions">
              {project.demoUrl && (
                <a href={project.demoUrl} target="_blank" rel="noreferrer" className="projectLink">
                  Open live demo <span aria-hidden="true">↗</span>
                </a>
              )}
              <a className="projectSource" href={project.url} target="_blank" rel="noreferrer">
                GitHub <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
        ))}
        {visibleProjects.length === 0 && (
          <p className="projectEmpty" role="status">No projects match that search. Try a different term or category.</p>
        )}
      </div>

      <style jsx>{`
       .projectSection {
  min-height: 100vh;
  padding: 110px 8% 80px;
  background: transparent;
  color: var(--text);
  box-sizing: border-box;
  scroll-margin-top: 90px;
}

        .projectHeader {
  max-width: 1200px;
  margin: 0 auto 48px;
  text-align: center;
}

/* Only the MY WORK label */
.projectHeader > span {
  display: inline-block;
  font-size: 0.95rem;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 18px;
}

/* Main heading */
.my-work-title {
  font-size: 4.6rem;
  line-height: 1.02;
  letter-spacing: 0;
  font-weight: 800;
  text-align: center;
  color: var(--text);
  max-width: 1100px;
  margin: 24px auto 22px;
}

/* Force exactly TWO lines */
.my-work-title span {
  display: block;
  font-size: inherit;
  line-height: inherit;
  letter-spacing: inherit;
  font-weight: inherit;
  text-transform: none;
  color: inherit;
  margin: 0;
}

.projectHeader p {
  margin-top: 18px;
  color: var(--text-muted);
  font-size: 1.05rem;
  line-height: 1.8;
}
        .cardsGrid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));
          gap: 18px;
          max-width: 1280px;
          margin: 0 auto;
          counter-reset: project;
        }

        .projectBrowse {
          margin: 0 auto 30px;
          text-align: center;
        }

        .projectFilters {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 8px;
        }

        .categoryButton {
          min-height: 40px;
          padding: 8px 14px;
          border: 1px solid var(--border);
          border-radius: 6px;
          background: var(--panel);
          color: var(--text-muted);
          font-size: 0.84rem;
          font-weight: 650;
          cursor: pointer;
          transition: color 0.2s ease, background 0.2s ease, border-color 0.2s ease;
        }

        .categoryButton:hover,
        .categoryButton.active {
          border-color: var(--accent);
          background: var(--panel-strong);
          color: var(--accent);
        }

        .projectCount {
          margin: 12px 0 0;
          color: var(--text-muted);
          font-size: 0.82rem;
        }
       .my-work-title {
  font-size: 4.6rem;
  line-height: 1.02;
  letter-spacing: 0;
  font-weight: 800;
  text-align: center;
  max-width: 1100px;
  margin: 24px auto 22px;
}

.my-work-title span {
  display: block;
}
        .projectCard {
          position: relative;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          padding: 12px;
          min-height: 405px;
          border-radius: 8px;
          background: var(--panel);
          border: 1px solid var(--border);
          box-shadow: var(--shadow-soft);
          counter-increment: project;
          transition: transform 0.35s ease, background 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease;
        }

        .projectCard::before {
          content: counter(project, decimal-leading-zero);
          position: absolute;
          top: 25px;
          right: 26px;
          color: var(--accent);
          font-size: 0.74rem;
          font-weight: 800;
          letter-spacing: 1px;
          pointer-events: none;
        }

        .projectCard:hover {
          transform: translateY(-3px);
          border-color: var(--accent);
          background: var(--panel-strong);
          box-shadow: 0 20px 80px rgba(0, 0, 0, 0.22);
        }

        .projectTitle {
          font-size: 1.5rem;
          font-weight: 700;
          margin: 0 0 10px;
          color: var(--text);
        }

        .projectVisual {
          position: relative;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 170px;
          aspect-ratio: 1.9 / 1;
          overflow: hidden;
          padding: 15px;
          margin-bottom: 18px;
          border: 1px solid rgba(24, 32, 46, 0.15);
          border-radius: 3px;
          background-color: #26374a;
          background-image:
            linear-gradient(rgba(240, 244, 247, 0.09) 1px, transparent 1px),
            linear-gradient(90deg, rgba(240, 244, 247, 0.09) 1px, transparent 1px);
          background-size: 24px 24px;
          color: #f4f6f3;
        }

        .projectVisual::after {
          position: absolute;
          inset: auto 0 0;
          height: 3px;
          content: "";
          background: var(--accent);
        }

        .projectVisual::before {
          position: absolute;
          top: 22%;
          right: 12%;
          width: 34%;
          height: 54%;
          content: "";
          border: 1px solid rgba(244, 246, 243, 0.42);
          background: linear-gradient(145deg, rgba(244, 246, 243, 0.16), transparent 72%);
          transform: skewY(-9deg);
        }

        .visualMeta,
        .visualFoot {
          position: relative;
          z-index: 1;
          font-family: var(--font-mono);
          font-size: 0.58rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .visualSymbol {
          position: relative;
          z-index: 1;
          width: fit-content;
          max-width: 100%;
          padding: 10px 12px;
          border: 1px solid rgba(244, 246, 243, 0.34);
          background: rgba(11, 18, 26, 0.42);
          font-family: var(--font-display);
          font-size: clamp(1.05rem, 2vw, 1.65rem);
          font-weight: 700;
          overflow-wrap: anywhere;
        }

        .projectVisual-geopulse { --accent: #8bd2b1; background-color: #203e3a; background-image: linear-gradient(33deg, transparent 44%, rgba(139, 210, 177, .24) 45% 47%, transparent 48%), linear-gradient(146deg, transparent 56%, rgba(244, 246, 243, .18) 57% 59%, transparent 60%), linear-gradient(rgba(240, 244, 247, 0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(240, 244, 247, 0.09) 1px, transparent 1px); }
        .projectVisual-geopulse::before { width: 12px; height: 12px; top: 49%; right: 39%; border: 3px solid #8bd2b1; border-radius: 50%; background: rgba(139, 210, 177, .28); transform: none; box-shadow: 0 0 0 8px rgba(139, 210, 177, .12); }
        .projectVisual-smartvision { --accent: #bfdc58; background-color: #303a36; background-image: linear-gradient(90deg, transparent 49.5%, rgba(244, 246, 243, .34) 50%, transparent 50.5%), repeating-linear-gradient(0deg, transparent 0 20px, rgba(244, 246, 243, .035) 21px 22px); }
        .projectVisual-smartvision::before { right: 17%; width: 19%; border-color: #bfdc58; background: linear-gradient(135deg, transparent 48%, rgba(191, 220, 88, .3) 49% 58%, transparent 59%); transform: rotate(2deg); }
        .projectVisual-civic360 { --accent: #e8b477; background-color: #30364c; background-image: repeating-linear-gradient(0deg, transparent 0 26px, rgba(244, 246, 243, .08) 27px 28px); }
        .projectVisual-civic360::before { right: 10%; width: 31%; border-color: rgba(232, 180, 119, .75); background: linear-gradient(0deg, rgba(232, 180, 119, .48) 0 3px, transparent 3px 13px, rgba(244, 246, 243, .2) 13px 15px, transparent 15px); transform: none; }
        .projectVisual-autoverse { --accent: #d4d8e0; background-color: #283240; background-image: radial-gradient(ellipse at 73% 66%, rgba(212, 216, 224, .26), transparent 38%), linear-gradient(0deg, rgba(11, 18, 26, .55), transparent 50%); }
        .projectVisual-autoverse::before { top: 40%; right: 18%; width: 38%; height: 26%; border-radius: 48% 52% 17% 16%; background: linear-gradient(180deg, rgba(212, 216, 224, .4), rgba(212, 216, 224, .08)); transform: skewY(-5deg); }
        .projectVisual-traceback { --accent: #9fb0ff; background-color: #202c41; background-image: repeating-linear-gradient(0deg, transparent 0 21px, rgba(244, 246, 243, .065) 22px 23px); }
        .projectVisual-traceback::before { top: 29%; right: 10%; width: 37%; height: 14px; border: 0; border-left: 14px solid rgba(159, 176, 255, .75); background: rgba(159, 176, 255, .2); transform: none; }
        .projectVisual-decisiontrace { --accent: #8ad0c4; background-color: #183a3c; background-image: radial-gradient(circle at 16% 45%, #8ad0c4 0 4px, transparent 5px), radial-gradient(circle at 46% 45%, rgba(138, 208, 196, .75) 0 4px, transparent 5px), radial-gradient(circle at 78% 45%, #8ad0c4 0 4px, transparent 5px), linear-gradient(90deg, transparent 16%, rgba(138, 208, 196, .55) 17% 78%, transparent 79%); }
        .projectVisual-decisiontrace::before { top: 34%; right: 20%; width: 16%; height: 29%; border-color: rgba(138, 208, 196, .68); background: rgba(138, 208, 196, .12); transform: none; }
        .projectVisual-projectrush { --accent: #d7dd70; background-color: #344237; background-image: linear-gradient(0deg, transparent 49%, rgba(215, 221, 112, .36) 50%, transparent 51%), linear-gradient(90deg, transparent 49%, rgba(244, 246, 243, .2) 50%, transparent 51%); perspective: 400px; }
        .projectVisual-projectrush::before { top: 19%; right: 29%; width: 32%; height: 67%; border-color: rgba(215, 221, 112, .5); background: repeating-linear-gradient(0deg, transparent 0 16px, rgba(215, 221, 112, .2) 17px 18px); transform: perspective(120px) rotateX(18deg); }
        .projectVisual-archive { --accent: var(--accent-soft); }

        .projectCardHeading,
        .projectActions {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
        }

        .projectCardHeading { min-height: 25px; }

        .projectStatus {
          color: var(--text-muted);
          font-family: var(--font-mono);
          font-size: 0.57rem;
          letter-spacing: 0.08em;
        }

        .projectCategory {
          display: inline-block;
          margin: 0;
          color: var(--accent);
          font-size: 0.72rem;
          font-weight: 800;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .projectCard p {
          flex: 1;
          margin: 0 0 15px;
          color: var(--text-muted);
          line-height: 1.65;
          font-size: 0.9rem;
        }

        .projectStack {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-bottom: 14px;
        }

        .projectStack span {
          padding: 5px 7px;
          border: 1px solid var(--border);
          border-radius: 2px;
          color: var(--text-muted);
          font-family: var(--font-mono);
          font-size: 0.6rem;
        }

        .projectLink {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: var(--accent);
          font-size: 0.95rem;
          font-weight: 600;
          word-break: break-word;
        }

        .projectSource {
          color: var(--text-muted);
          font-family: var(--font-mono);
          font-size: 0.69rem;
        }

        .projectActions { min-height: 30px; margin-top: auto; }

        @media (max-width: 880px) {
          .projectSection {
            min-height: auto;
            padding: 100px clamp(20px, 5vw, 40px);
          }

          .projectHeader h2 {
            font-size: clamp(2.4rem, 5vw, 3.6rem);
          }
        }

       @media (max-width: 880px) {
  .projectSection {
    min-height: auto;
    padding: 100px clamp(20px, 5vw, 40px) 70px;
    scroll-margin-top: 75px;
  }

  .projectHeader h2 {
    font-size: clamp(2.4rem, 5vw, 3.6rem);
  }

  .my-work-title {
    font-size: 3.2rem;
  }
}

@media (max-width: 560px) {
  .projectSection {
    padding: 80px 16px 60px;
    scroll-margin-top: 65px;
  }

  .projectHeader {
    margin-bottom: 32px;
  }

  .projectHeader h2 {
    font-size: clamp(2rem, 9vw, 3rem);
    line-height: 1.1;
  }

  .my-work-title {
    font-size: 2.3rem;
    line-height: 1.08;
  }

  .projectBrowse {
    margin-bottom: 22px;
  }

  .categoryButton {
    min-height: 38px;
    padding: 7px 10px;
    font-size: 0.76rem;
  }

  .cardsGrid {
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
  }

  .projectCard {
    min-height: auto;
    padding: 22px;
    border-radius: 8px;
  }

  .projectCard p {
    min-height: 0;
  }

  .projectLink {
    font-size: 0.82rem;
    overflow-wrap: anywhere;
  }
        }
      `}</style>
    </section>
  );
}


export default function Home({ mode = "cyber", setMode = () => {} }) {
  useEffect(() => {
    // Start at the top on a fresh home-page visit without adding a fake hash.
    if (!window.location.hash) window.scrollTo(0, 0);
  }, []);
  return (
    <div className={`app ${mode}`}>
      <Navbar mode={mode} setMode={setMode} />
      <main>
        <Hero mode={mode} />
        <About />
        <Experience mode={mode} />
        <ProjectShowcase />
        <TechStack />
        <Contact />
      </main>
    </div>
  );
}