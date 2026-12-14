// ─────────────────────────────────────────────────────────────────────────────
// PROJECTS  (used on /projects and on each project's details page)
//
// To add a project, copy one line below and fill in:
//   name         – project name, shown on the card and as the page heading
//   category     – "Residential" or "Commercial"  (add more in projectCategories)
//   reel         – the Instagram reel link (extra ?text after the link is fine)
//
// OPTIONAL extras (add only when you have them):
//   description  – a short paragraph shown on the card and on the details page
//   work         – list of what you did, e.g. ["Curtains", "Blinds", "Carpet"]
//   cover        – photo for the card / page top, e.g. "/images/projects/eden.webp"
//   gallery      – list of photos for the "Project Gallery" on the details page
//                  e.g. ["/images/projects/eden-1.webp", "/images/projects/eden-2.webp"]
//
// Newest first.
// ─────────────────────────────────────────────────────────────────────────────

export const projectCategories = ["Residential", "Commercial"];

export const projects = [
  { name: "Eden Villa, Thrissur", category: "Residential", reel: "https://www.instagram.com/reel/DYWZkUmzh8z/" },
  { name: "Planet Ashoka, Thrissur", category: "Commercial", reel: "https://www.instagram.com/reel/DeZSmYqBLv6/" },
  { name: "Mr. Joshy & Mrs. Teenu, Thrissur", category: "Residential", reel: "https://www.instagram.com/reel/DZpC6GaB6VM/" },
  { name: "Nelliz Villa, Thrissur", category: "Residential", reel: "https://www.instagram.com/reel/DFcvVWTyeeP/" },
  { name: "Bini Heritage, Thrissur", category: "Commercial", reel: "https://www.instagram.com/reel/DAdrwqsyRrz/" },
  { name: "Maya Designer Jewelry, Thrissur", category: "Commercial", reel: "https://www.instagram.com/reel/DQocx-hE8rp/" },
  { name: "Traditional Kerala Homes, Thrissur", category: "Residential", reel: "https://www.instagram.com/reel/DfXDi0oPxyf/" },
];

// ---- helpers (no need to edit below) ----
const reelId = (url) => url.match(/\/(?:reels?|p)\/([A-Za-z0-9_-]+)/)?.[1] ?? null;

// Clean link without tracking parameters such as ?avpt=...
export const reelUrl = (url) => {
  const id = reelId(url);
  return id ? `https://www.instagram.com/reel/${id}/` : url;
};
export const reelEmbedUrl = (url) => `${reelUrl(url)}embed/`;

const slugify = (s) =>
  s.toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "project";

// slug = web address of the details page, e.g. /projects/eden-villa-thrissur
const seen = {};
export const allProjects = projects.map((p, i) => {
  const base = slugify(p.name);
  seen[base] = (seen[base] || 0) + 1;
  const slug = seen[base] > 1 ? `${base}-${seen[base]}` : base;
  return { ...p, id: `${reelId(p.reel) || "p"}-${i}`, slug };
});

export const getProject = (slug) => allProjects.find((p) => p.slug === slug);
