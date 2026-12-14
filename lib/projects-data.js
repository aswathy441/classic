
// ─────────────────────────────────────────────────────────────
// PROJECTS DATA
// Used on /projects and individual project detail pages
// ─────────────────────────────────────────────────────────────

// Project categories
export const projectCategories = [
  "Residential",
  "Commercial",
];

// All project details (Newest first)
export const projects = [
  {
    name: "Eden Villa, Thrissur",
    category: "Residential",
    reel: "https://www.instagram.com/reel/DYWZkUmzh8z/",
  },
  {
    name: "Planet Ashoka, Thrissur",
    category: "Commercial",
    reel: "https://www.instagram.com/reel/DeZSmYqBLv6/",
  },
  {
    name: "Mr. Joshy & Mrs. Teenu, Thrissur",
    category: "Residential",
    reel: "https://www.instagram.com/reel/DZpC6GaB6VM/",
  },
  {
    name: "Nelliz Villa, Thrissur",
    category: "Residential",
    reel: "https://www.instagram.com/reel/DFcvVWTyeeP/",
  },
  {
    name: "Bini Heritage, Thrissur",
    category: "Commercial",
    reel: "https://www.instagram.com/reel/DAdrwqsyRrz/",
  },
  {
    name: "Maya Designer Jewelry, Thrissur",
    category: "Commercial",
    reel: "https://www.instagram.com/reel/DQocx-hE8rp/",
  },
  {
    name: "Traditional Kerala Homes, Thrissur",
    category: "Residential",
    reel: "https://www.instagram.com/reel/DfXDi0oPxyf/",
  },
];

// ─────────────────────────────────────────────────────────────
// INSTAGRAM REEL HELPERS
// ─────────────────────────────────────────────────────────────

// Extract Instagram reel ID
const reelId = (url = "") => {
  return url.match(/\/(?:reels?|p)\/([A-Za-z0-9_-]+)/)?.[1] ?? null;
};

// Return clean Instagram URL
export const reelUrl = (url) => {
  if (!url) return "";

  const id = reelId(url);

  return id
    ? `https://www.instagram.com/reel/${id}/`
    : url;
};

// Return Instagram embed URL
export const reelEmbedUrl = (url) => {
  const cleanUrl = reelUrl(url);

  return cleanUrl ? `${cleanUrl}embed/` : "";
};

// ─────────────────────────────────────────────────────────────
// SLUG GENERATOR
// ─────────────────────────────────────────────────────────────

const slugify = (value) =>
  value
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "project";

// ─────────────────────────────────────────────────────────────
// ALL PROJECTS
// Automatically generate unique IDs and page slugs
// ─────────────────────────────────────────────────────────────

const seen = {};

export const allProjects = projects.map((project, index) => {
  const base = slugify(project.name);

  seen[base] = (seen[base] || 0) + 1;

  const slug =
    seen[base] > 1
      ? `${base}-${seen[base]}`
      : base;

  return {
    ...project,
    id: `${reelId(project.reel) || "project"}-${index}`,
    slug,
  };
});

// ─────────────────────────────────────────────────────────────
// GET SINGLE PROJECT BY SLUG
// Used on /projects/[slug]
// ─────────────────────────────────────────────────────────────

export const getProject = (slug) => {
  return allProjects.find(
    (project) => project.slug === slug
  );
};

// ─────────────────────────────────────────────────────────────
// OPTIONAL: GET PROJECTS BY CATEGORY
// ─────────────────────────────────────────────────────────────

export const getProjectsByCategory = (category) => {
  if (!category || category === "All") {
    return allProjects;
  }

  return allProjects.filter(
    (project) => project.category === category
  );
};
