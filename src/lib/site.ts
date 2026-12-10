// The site only asks search engines to index it once it is served from its own
// domain. Until then (e.g. on a *.vercel.app address) it stays out of search
// results so it does not compete with the current alvalens.my.id site.
// Server-only: VERCEL_PROJECT_PRODUCTION_URL is read at build time.
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const indexable = !productionHost || productionHost.endsWith("alvalens.my.id");
export const deployedUrl = productionHost && !indexable ? `https://${productionHost}` : undefined;

export const site = {
  url: "https://www.alvalens.my.id",
  name: "Alvalen Shafelbilyunazra",
  shortName: "Alvalen Shafel",
  role: "Full-Stack Software & AI Engineer",
  description:
    "Alvalen Shafelbilyunazra is a full-stack software and AI engineer in Malang, Indonesia. He builds enterprise systems with Java Spring Boot and SaaS products with Next.js, and is the founder and CTO of Intervyou.",
  email: "alvalen.shafel04@gmail.com",
  cv: "/docs/alvalen-shafelbilyunazra-cv.pdf",
  github: "https://github.com/Alvalens",
  linkedin: "https://www.linkedin.com/in/alvalens",
  instagram: "https://www.instagram.com/alvalens_/",
};
