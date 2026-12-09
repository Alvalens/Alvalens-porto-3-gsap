import type { Metadata } from "next";
import { ArrowDown, ArrowLeft, ArrowUpRight } from "lucide-react";
import { TransitionLink } from "@/components/page-transition";
import RevealOnScroll from "@/components/reveal-on-scroll";
import {
  aboutAwards,
  aboutBio,
  aboutCertifications,
  aboutEducation,
  aboutExperience,
  aboutHero,
  aboutPhotos,
  aboutPrinciples,
  aboutQuote,
  aboutSkills,
} from "@/lib/about";
import { site } from "@/lib/site";

const title = "About Alvalen Shafelbilyunazra";
const description =
  "Forward-deployed AI engineer from Malang, Indonesia. I build AI agents, voice AI and full-stack products with customers at Vouch Technology, and founded Intervyou, an AI startup with 10,000+ users. Skills, experience, education and awards.";

export const metadata: Metadata = {
  title: "About",
  description,
  alternates: { canonical: "/about" },
  openGraph: {
    type: "profile",
    url: "/about",
    title,
    description,
    images: [{ url: aboutHero.src, width: 1672, height: 941, alt: aboutHero.alt }],
  },
  twitter: { card: "summary_large_image", title, description, images: [aboutHero.src] },
};

const delay = (d: number) => ({ "--d": d }) as React.CSSProperties;

export default function AboutPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: title,
    description,
    url: `${site.url}/about`,
    mainEntity: {
      "@type": "Person",
      name: site.name,
      alternateName: site.shortName,
      jobTitle: site.role,
      url: site.url,
      image: `${site.url}${aboutHero.src}`,
      email: `mailto:${site.email}`,
      address: { "@type": "PostalAddress", addressLocality: "Malang", addressRegion: "East Java", addressCountry: "ID" },
      alumniOf: { "@type": "CollegeOrUniversity", name: aboutEducation.school },
      worksFor: [
        { "@type": "Organization", name: "Vouch Technology" },
        { "@type": "Organization", name: "Intervyou" },
      ],
      knowsAbout: aboutSkills.flatMap((group) => group.items),
      award: aboutAwards.map((award) => `${award.title}: ${award.detail}`),
      sameAs: [site.github, site.linkedin, site.instagram],
    },
  };

  return (
    <main className="pd ab">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <RevealOnScroll />

      <section className="ab-hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="ab-hero-photo"
          src={aboutHero.src}
          srcSet={aboutHero.srcSet}
          sizes="100vw"
          width={1672}
          height={941}
          alt={aboutHero.alt}
          fetchPriority="high"
          decoding="sync"
        />
        <header className="pd-nav ab-nav">
          <TransitionLink className="wordmark" href="/" kicker="Back to" title="Alvalen Shafel" aria-label="Alvalens home">
            ALVALENS<span>®</span>
          </TransitionLink>
          <TransitionLink className="pd-back" href="/#about" kicker="Back to" title="The prints">
            <ArrowLeft size={16} /> Back
          </TransitionLink>
        </header>
        <div className="ab-hero-text">
          <p className="ab-kicker pd-anim" style={delay(2)}>Malang, Indonesia</p>
          <h1 className="ab-title">
            <span className="pd-mask">
              <span className="pd-anim pd-anim--rise" style={delay(3)}>About me</span>
            </span>
          </h1>
          <p className="ab-lede pd-anim" style={delay(6)}>
            {site.name}. Forward-deployed AI engineer. I turn agents and models into products people use.
          </p>
        </div>
        <span className="ab-scroll pd-anim" style={delay(8)} aria-hidden="true"><ArrowDown size={16} /> Scroll</span>
      </section>

      <section className="section-container ab-section ab-bio">
        <div className="ab-bio-text">
          <p className="eyebrow">Who am I?</p>
          <h2 className="ab-h2">{site.name}</h2>
          {aboutBio.map((paragraph, index) => (
            <p key={index} className={index === 0 ? "ab-bio-lead" : undefined} data-reveal>{paragraph}</p>
          ))}
          <div className="about-actions" data-reveal>
            <a className="pill-link pill-link--solid" href={site.cv} target="_blank" rel="noopener noreferrer">
              Download CV <ArrowDown size={15} />
            </a>
            <a className="pill-link" href={`mailto:${site.email}`}>
              Email me <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
        <div className="ab-photos">
          {aboutPhotos.map((photo, index) => (
            <figure key={photo.src} className={`ab-photo ab-photo--${index + 1}`} data-reveal>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photo.small}
                srcSet={`${photo.small} 560w, ${photo.src} 1000w`}
                sizes="(max-width: 900px) 60vw, 26vw"
                width={photo.width}
                height={photo.height}
                alt={photo.alt}
                loading="lazy"
                decoding="async"
              />
            </figure>
          ))}
        </div>
      </section>

      <section className="section-container ab-section" aria-labelledby="ab-principles">
        <p className="eyebrow">Approach</p>
        <h2 className="ab-h2" id="ab-principles">How I work</h2>
        <ol className="ab-principles">
          {aboutPrinciples.map((item, index) => (
            <li key={item.title} data-reveal>
              <span>{index + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <blockquote className="ab-quote" data-reveal>
        <p>{aboutQuote}</p>
      </blockquote>

      <section className="section-container ab-section" aria-labelledby="ab-skills">
        <p className="eyebrow">Toolkit</p>
        <h2 className="ab-h2" id="ab-skills">Skills</h2>
        <div className="ab-skills">
          {aboutSkills.map((group) => (
            <div key={group.title} className="ab-skill-group" data-reveal>
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="section-container ab-section" aria-labelledby="ab-experience">
        <p className="eyebrow">Career</p>
        <h2 className="ab-h2" id="ab-experience">Professional experience</h2>
        <ol className="ab-jobs">
          {aboutExperience.map((job) => (
            <li key={job.company} className="ab-job" data-reveal>
              <p className="ab-job-time">{job.time}</p>
              <div>
                <h3>{job.role}</h3>
                <p className="ab-job-company">{job.company} <span>{job.place}</span></p>
                <ul>
                  {job.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="section-container ab-section" aria-labelledby="ab-education">
        <p className="eyebrow">Background</p>
        <h2 className="ab-h2" id="ab-education">Education and recognition</h2>
        <div className="ab-columns">
          <div data-reveal>
            <h3 className="ab-h3">Education</h3>
            <p className="ab-school">{aboutEducation.school}</p>
            <p className="ab-degree">{aboutEducation.degree}, {aboutEducation.years}</p>
            <ul className="ab-plain">
              {aboutEducation.facts.map((fact) => <li key={fact}>{fact}</li>)}
            </ul>
          </div>
          <div data-reveal>
            <h3 className="ab-h3">Awards and patent</h3>
            <ul className="ab-pairs">
              {aboutAwards.map((award) => (
                <li key={award.title}><strong>{award.title}</strong><span>{award.detail}</span></li>
              ))}
            </ul>
          </div>
          <div data-reveal>
            <h3 className="ab-h3">Certifications</h3>
            <ul className="ab-pairs">
              {aboutCertifications.map((cert) => (
                <li key={cert.title}><strong>{cert.title}</strong><span>{cert.detail}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <TransitionLink className="pd-next" href="/#projects" kicker="On to" title="Selected work">
        <span className="pd-next-label">Next</span>
        <span className="pd-next-title">Selected work</span>
        <span className="pd-next-tagline">Five projects, from an AI startup to a university system.</span>
        <ArrowUpRight className="pd-next-arrow" size={44} strokeWidth={1.2} />
      </TransitionLink>

      <footer className="pd-footer">
        <p>© {new Date().getFullYear()} {site.name}</p>
        <a href={`mailto:${site.email}`}>{site.email}</a>
      </footer>
    </main>
  );
}
