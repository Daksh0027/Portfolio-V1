"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AmberFlow from "@/components/AmberFlow";
import Capabilities from "@/components/Capabilities";
import SiteNav, { Footer } from "@/components/SiteNav";
import SplineRobot from "@/components/SplineRobot";
import StickyWorks from "@/components/StickyWorks";
import { email, stickyProjects } from "@/lib/projects";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

function About() {
  return (
    <section className="about-section" aria-labelledby="about">
      <div className="biography">
        <div className="section-heading">
          <h2 id="about" className="display-title" data-reveal>About Daksh</h2>
          <div className="heading-index micro">
            <span>Student</span>
            <span>Developer</span>
            <span>Problem solver</span>
            <span>Delhi, India</span>
          </div>
        </div>

        <div className="about-content">
          <figure className="about-portrait" data-reveal>
            <div className="robot-stage" aria-label="3D robot">
              <SplineRobot />
            </div>
            <figcaption>Daksh Shastri<span>Frontend developer</span></figcaption>
          </figure>
          <div className="about-block" data-reveal>
            <span className="micro">Approach</span>
            <div>
              <h3>Frontend engineering &amp; <em>interaction design</em></h3>
              <p>I build thoughtful, high-performance interfaces where complex ideas feel clear and natural to use.</p>
            </div>
          </div>
          <div className="about-block" data-reveal>
            <span className="micro">Background</span>
            <div>
              <h3>Information <em>Technology</em></h3>
              <p>
                I’m pursuing a B.Tech in Information Technology and bring the same precision I’ve developed through
                competitive programming to frontend engineering, interaction, and accessibility.
              </p>
              <p className="micro">Bhagwan Parshuram Institute of Technology<br />Delhi, India · 2024–2028</p>
            </div>
          </div>
        </div>
      </div>
      <div className="achievements" data-reveal>
        <h3 className="micro">Competitive programming</h3>
        <dl>
          <div><dt>Codeforces</dt><dd>Specialist</dd></div>
          <div><dt>LeetCode · Contest 451</dt><dd>#222</dd></div>
          <div><dt>CodeChef · Starters 190</dt><dd>#295</dd></div>
        </dl>
        <p>Smart India Hackathon ’24 · Cyber Security CTF · Public Relations Associate</p>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="connect" className="contact-section" aria-labelledby="contact-title">
      <div className="section-heading">
        <h2 id="contact-title" className="display-title" data-reveal>Get in Touch</h2>
        <div className="heading-index micro" aria-hidden="true">
          {Array.from({ length: 6 }, (_, index) => <span key={index}>Let’s chat</span>)}
        </div>
      </div>
      <div className="contact-actions" data-reveal>
        <a className="contact-cta" href={`mailto:${email}`}>
          <span>Send me an email <b aria-hidden="true">↗</b></span>
        </a>
        <a className="micro" data-testid="contact-resume-cta" href="/resume.pdf" download="Daksh-Shastri-Resume.pdf">
          Download Resume ↓
        </a>
      </div>
    </section>
  );
}

export default function Portfolio() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({ defaults: { ease: "power3.out" } })
        .from(".grid-lines span", { scaleY: 0, transformOrigin: "top", duration: 1.2, stagger: 0.08 })
        .from(".site-nav a", { y: -8, stagger: 0.05, duration: 0.55 }, 0)
        .from(".hero-name span", { yPercent: 85, opacity: 0, stagger: 0.09, duration: 0.95 }, 0.1)
        .from(".hero-statement, .hero-meta", { y: 18, opacity: 0, stagger: 0.13, duration: 0.8 }, 0.42);

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.from(element, {
          y: element.id ? 0 : 28,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 99%", once: true },
        });
      });
    }, pageRef);
    return () => motion.revert();
  }, []);

  return (
    <div ref={pageRef} className="portfolio-page">
      <a className="skip-link" href="#projects">Skip to work</a>
      <SiteNav />
      <main id="top">
        <section className="hero-section" aria-labelledby="hero-title">
          <AmberFlow />
          <div className="grid-lines" aria-hidden="true">
            <span /><span /><span /><span />
          </div>
          <h1 id="hero-title" className="hero-name" aria-label="Daksh Shastri">
            <span>Daksh</span>{" "}<span>Shastri</span>
          </h1>
          <div className="hero-content">
            <p className="hero-statement">Thoughtful <em>interfaces</em><br />for the real world.</p>
            <div className="hero-meta micro">
              <span>©2026</span>
              <a href={`mailto:${email}`}>Based in Delhi, India</a>
              <span>Frontend developer</span>
            </div>
          </div>
        </section>
        <StickyWorks projects={stickyProjects} />
        <div className="dark-sections">
          <Capabilities />
          <About />
          <Contact />
        </div>
      </main>
      <Footer />
    </div>
  );
}
