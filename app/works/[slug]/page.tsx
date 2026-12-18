import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies } from "@/lib/case-studies";
import { stickyProjects } from "@/lib/projects";

export function generateStaticParams() {
  const slugs = new Set([...Object.keys(caseStudies), ...stickyProjects.map((project) => project.slug)]);
  return Array.from(slugs, (slug) => ({ slug }));
}

export const dynamicParams = false;

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = stickyProjects.find((entry) => entry.slug === slug);
  const study = caseStudies[slug];
  if (!study && !project) notFound();

  const name = project?.name ?? study.title;
  const returnLink = project ? `/#${slug}` : "/#projects";

  return (
    <main className="case-study-page">
      <nav className="micro" aria-label="Project navigation">
        <Link href={returnLink}>← Selected works</Link>
        <Link href="/">Daksh Shastri</Link>
      </nav>
      <header>
        <p className="micro">{project?.category ?? study.category} · {project?.year ?? study.year}</p>
        <h1>{name}</h1>
        <p>{project?.blurb ?? study.description}</p>
        {project && (
          <a className="micro" href={project.url} target="_blank" rel="noopener noreferrer">
            {project.linkLabel === "GitHub" ? "GitHub profile" : "Live site"} ↗
          </a>
        )}
      </header>
      {project?.images.map(({ src, caption }, index) => (
        <figure key={src.src}>
          <Image
            src={src}
            alt={caption}
            placeholder="blur"
            sizes="(max-width: 760px) 96vw, 80vw"
            loading={index === 0 ? "eager" : "lazy"}
          />
          <figcaption className="micro">{caption}</figcaption>
        </figure>
      ))}
      {study && (
        <section>
          <h2>The challenge</h2>
          <p>{study.problem}</p>
          <h2>The solution</h2>
          <p>{study.solution}</p>
          <h2>Process</h2>
          <div>
            {study.process.map((item) => (
              <p key={item.step}><strong>{item.step}</strong> {item.description}</p>
            ))}
          </div>
        </section>
      )}
      <Link className="micro" href={returnLink}>← Back to all work</Link>
    </main>
  );
}
