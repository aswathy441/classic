
// PROJECTS DATA

export const projectCategories = [
  "Residential",
  "Commercial",
];

// All project details
export const projects = [
  {
    name: "Eden Villa, Thrissur",
    category: "Residential",
    reel: "https://www.instagram.com/reel/DYWZkUmzh8z/",
    
    gallery: [
      "/images/projects/eden-villa-1.webp",
      "/images/projects/eden-villa-2.webp",
    ],
  },
 {
  name: "Planet Ashoka, Thrissur",
  category: "Commercial",
  reel: "https://www.instagram.com/reel/DeZSmYqBLv6/",

  gallery: [
    "/images/aboutus.webp",
    "/images/after.webp",
    "/images/article-1.webp",
  ],
},
  {
    name: "Mr. Joshy & Mrs. Teenu, Thrissur",
    category: "Residential",
    reel: "https://www.instagram.com/reel/DZpC6GaB6VM/",
   
    gallery: [
      "/images/projects/joshy-teenu-1.webp",
      "/images/projects/joshy-teenu-2.webp",
    ],
  },
  {
    name: "Nelliz Villa, Thrissur",
    category: "Residential",
    reel: "https://www.instagram.com/reel/DFcvVWTyeeP/",
    
    gallery: [
      "/images/Binu-Nelliz-villa.webp",
     
    ],
  },
  {
    name: "Bini Heritage, Thrissur",
    category: "Commercial",
    reel: "https://www.instagram.com/reel/DAdrwqsyRrz/",
   
    gallery: [
      "/images/projects/bini-heritage-1.webp",
      "/images/projects/bini-heritage-2.webp",
    ],
  },
  {
    name: "Maya Designer Jewelry, Thrissur",
    category: "Commercial",
    reel: "https://www.instagram.com/reel/DQocx-hE8rp/",
    
    gallery: [
      "/images/projects/maya-jewelry-1.webp",
      "/images/projects/maya-jewelry-2.webp",
    ],
  },
  {
    name: "Traditional Kerala Homes, Thrissur",
    category: "Residential",
    reel: "https://www.instagram.com/reel/DfXDi0oPxyf/",
   
    gallery: [
      "/images/projects/kerala-homes-1.webp",
      "/images/projects/kerala-homes-2.webp",
    ],
  },
];

// Instagram Reel Helpers

const reelId = (url = "") => {
  return url.match(/\/(?:reels?|p)\/([A-Za-z0-9_-]+)/)?.[1] ?? null;
};

export const reelUrl = (url) => {
  if (!url) return "";

  const id = reelId(url);

  return id
    ? `https://www.instagram.com/reel/${id}/`
    : url;
};

export const reelEmbedUrl = (url) => {
  const cleanUrl = reelUrl(url);

  return cleanUrl ? `${cleanUrl}embed/` : "";
};

// Slug Generator

const slugify = (value) =>
  value
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "project";

// All Projects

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

// Get Single Project

export const getProject = (slug) => {
  return allProjects.find(
    (project) => project.slug === slug
  );
};

// Get Projects By Category

export const getProjectsByCategory = (category) => {
  if (!category || category === "All") {
    return allProjects;
  }

  return allProjects.filter(
    (project) => project.category === category
  );
};
