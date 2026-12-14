// ─────────────────────────────────────────────────────────────────────────────
// PROJECTS  (used on the home page and on /projects)
//
// To add a project, copy one line below and fill in three things:
//   name      – project name, shown on the card
//   category  – "Residential" or "Commercial"  (add more in projectCategories)
//   reel      – the Instagram reel link (copy it from Instagram, extra ?text is fine)
//   cover     – OPTIONAL. A photo for the card background, e.g. "/images/projects/eden.webp"
//               (portrait, about 800×1000). Without it a clean curtain-pattern card is shown.
//
// Newest first: the home page shows the first 3.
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
// ---- helpers (no need to edit) ----
const reelId = (url) => url.match(/\/(?:reels?|p)\/([A-Za-z0-9_-]+)/)?.[1] ?? null;

// Clean link without tracking parameters such as ?avpt=...
export const reelUrl = (url) => {
  const id = reelId(url);
  return id ? `https://www.instagram.com/reel/${id}/` : url;
};
export const reelEmbedUrl = (url) => `${reelUrl(url)}embed/`;

// id includes the position, so the same reel can be used for more than one project.
export const allProjects = projects.map((p, i) => ({ ...p, id: `${reelId(p.reel) || "p"}-${i}` }));
