import Image from "next/image";
import Link from "next/link";
import type { StickyProject } from "@/lib/projects";

export default function StickyWorks({ projects }: { projects: StickyProject[] }) {
  return (
    <section className="works-section" aria-labelledby="projects">
      <div className="section-heading">
        <h2 id="projects" className="display-title" data-reveal>Selected Works</h2>
        <nav className="heading-index micro" aria-label="Selected works">
          {projects.map((project) => (
            <a key={project.slug} href={`#${project.slug}`}>{project.name}</a>
          ))}
        </nav>
      </div>
      <div className="project-list">
        {projects.map((project, index) => {
          const href = `/works/${project.slug}`;
          const destination = new URL(project.url);
          return (
            <article key={project.slug} id={project.slug} className="project-row" data-reveal>
              <Link className="project-image" href={href} aria-label={`View ${project.name} project`}>
                <div className="project-device">
                  <div className="device-screen">
                    <Image
                      src={project.images[0].src}
                      alt={project.images[0].caption}
                      placeholder="blur"
                      fill
                      sizes="(max-width: 760px) 100vw, 55vw"
                    />
                  </div>
                </div>
              </Link>
              <div className="project-info">
                <div>
                  <div className="project-title">
                    <h3>
                      <span className="project-mark" aria-hidden="true" />
                      {project.name}
                    </h3>
                    <span className="micro">({String(index + 1).padStart(2, "0")})</span>
                  </div>
                  <p>{project.summary}</p>
                </div>
                <div className="project-details micro">
                  <div>
                    <span>{project.linkLabel}</span>
                    <a href={project.url} target="_blank" rel="noopener noreferrer">
                      {destination.hostname}{destination.pathname.replace(/\/$/, "")} ↗
                    </a>
                  </div>
                  <div className="project-category">
                    <span>Category</span>
                    {project.category}
                  </div>
                  <div className="project-stack">
                    <span>Tech stack</span>
                    <ul>
                      {project.stack.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </div>
                  <Link className="view-project" href={href} aria-label={`View project, ${project.name}`}>
                    View project
                  </Link>
                  <div className="project-year">
                    <span>Year</span>
                    ©{project.year}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
