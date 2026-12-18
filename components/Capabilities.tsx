"use client";

import { useState } from "react";
import { capabilities } from "@/lib/capabilities";

export default function Capabilities() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="capabilities-section" aria-labelledby="skills">
      <div className="section-heading">
        <h2 id="skills" className="display-title" data-reveal>Capabilities</h2>
        <div className="heading-index micro">
          {capabilities.map((capability) => <span key={capability.title}>{capability.title}</span>)}
        </div>
      </div>
      <div className="capability-list" data-reveal>
        {capabilities.map((capability, index) => (
          <button
            key={capability.title}
            type="button"
            className="capability"
            aria-pressed={activeIndex === index}
            onPointerEnter={() => setActiveIndex(index)}
            onFocus={() => setActiveIndex(index)}
            onClick={() => setActiveIndex(index)}
          >
            <span className="micro">({String(index + 1).padStart(2, "0")})</span>
            <strong>{capability.title}</strong>
            <span>{capability.description}</span>
            <span className="tools">{capability.skills.join(" / ")}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
