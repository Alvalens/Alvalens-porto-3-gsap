import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { TransitionLink } from "@/components/page-transition";
import RevealOnScroll from "@/components/reveal-on-scroll";
import { getProject, projects } from "@/lib/projects";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const title = `${project.title} — ${project.kind} case study`;
  return {
    title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      type: "article",
      url: `/projects/${project.slug}`,
      title,
      description: project.summary,
      images: [{ url: project.cover.src, width: project.cover.width, height: project.cover.height, alt: project.cover.alt }],
    },
    twitter: { card: "summary_large_image", title, description: project.summary, images: [project.cover.src] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    headline: project.tagline,
    description: project.summary,
    url: `${site.url}/projects/${project.slug}`,
    image: `${site.url}${project.cover.src}`,
    dateCreated: project.year,
    keywords: project.stack.join(", "),
    author: { "@type": "Person", name: site.name, url: site.url },
  };

  return (
    <main className="pd">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <RevealOnScroll />

      <header className="pd-nav">
        <TransitionLink className="wordmark" href="/" kicker="Back to" title="Alvalen Shafel" aria-label="Alvalens home">
          ALVALENS<span>®</span>
        </TransitionLink>
        <TransitionLink className="pd-back" href="/#projects" kicker="Back to" title="Selected work">
          <ArrowLeft size={16} /> All work
        </TransitionLink>
      </header>

      <section className="pd-head section-container">
        <p className="pd-kicker pd-anim" style={{ "--d": 0 } as React.CSSProperties}>
          {project.kind} <span>—</span> {project.year}
        </p>
        <h1 className="pd-title">
          <span className="pd-mask">
            <span className="pd-anim pd-anim--rise" style={{ "--d": 1 } as React.CSSProperties}>{project.title}</span>
          </span>
        </h1>
        <p className="pd-tagline pd-anim" style={{ "--d": 3 } as React.CSSProperties}>{project.tagline}</p>

        <dl className="pd-meta pd-anim" style={{ "--d": 4 } as React.CSSProperties}>
          <div><dt>Role</dt><dd>{project.role}</dd></div>
          <div><dt>Year</dt><dd>{project.year}</dd></div>
          <div><dt>Type</dt><dd>{project.kind}</dd></div>
          {project.links.length > 0 && (
            <div>
              <dt>Links</dt>
              <dd>
                {project.links.map((link) => (
                  <a key={link.href} className="pd-link" href={link.href} target="_blank" rel="noopener noreferrer">
                    {link.label} <ArrowUpRight size={15} />
                  </a>
                ))}
              </dd>
            </div>
          )}
        </dl>
      </section>

      <figure className="pd-cover pd-anim pd-anim--cover" style={{ "--d": 5 } as React.CSSProperties}>
        <Image
          src={project.cover.src}
          alt={project.cover.alt}
          width={project.cover.width}
          height={project.cover.height}
          sizes="(max-width: 900px) 100vw, 1400px"
          priority
        />
      </figure>

      <section className="pd-body section-container">
        <div className="pd-row" data-reveal>
          <h2>Overview</h2>
          <div className="pd-prose">
            {project.overview.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <ul className="pd-results" data-reveal>
          {project.results.map((result) => (
            <li key={result.label}>
              <strong>{result.value}</strong>
              <span>{result.label}</span>
            </li>
          ))}
        </ul>

        <div className="pd-row" data-reveal>
          <h2>What I built</h2>
          <ol className="pd-list">
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </div>

        <div className="pd-row" data-reveal>
          <h2>Built with</h2>
          <ul className="pd-stack">
            {project.stack.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pd-gallery" aria-label={`${project.title} screenshots`}>
        {project.gallery.map((image) => (
          <figure key={image.src} data-reveal>
            <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="(max-width: 900px) 100vw, 1200px" />
            <figcaption>{image.alt}</figcaption>
          </figure>
        ))}
      </section>

      <TransitionLink
        className="pd-next"
        href={`/projects/${next.slug}`}
        kicker="Next project"
        title={next.title}
        preload={next.cover.src}
      >
        <span className="pd-next-label">Next project</span>
        <span className="pd-next-title">{next.title}</span>
        <span className="pd-next-tagline">{next.tagline}</span>
        <ArrowUpRight className="pd-next-arrow" size={44} strokeWidth={1.2} />
      </TransitionLink>

      <footer className="pd-footer">
        <p>© {new Date().getFullYear()} {site.name}</p>
        <a href={`mailto:${site.email}`}>{site.email}</a>
      </footer>
    </main>
  );
}
