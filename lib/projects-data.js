// Dummy data for the home "Our Projects" section, /projects and /projects/[slug].
// Replace names, addresses, areas (Sft) and images with real project details.
//   owner   -> client name shown as the main heading   (e.g. "Mr. Biju A.K")
//   house   -> house / building name                     (e.g. "Karattuparambil House")
//   address -> post office / place                       (e.g. "PO Peringotukara")
//   ground / first / porch -> areas in square feet. Set first or porch to 0 to hide that row.
// Total is calculated automatically (ground + first + porch).
// New projects: just add another object at the top of this list. The /projects page
// filters by "type" automatically and has a "Load More" button.
export const projects = [
  {
    slug: "biju-ak-karattuparambil-house",
    owner: "Mr. Biju A.K",
    house: "Karattuparambil House",
    address: "PO Peringotukara",
    ground: 1606,
    first: 954,
    porch: 162,
    year: "2025",
    type: "Residence",
    cover: "/images/p2.jpg",
    description:
      "A well-planned two-storey home furnished room by room. Light-filtering curtains, neat blinds and coordinated flooring were chosen to keep the interiors bright, comfortable and easy to maintain.",
    work: ["Curtains and sheers", "Blinds", "Carpet and vinyl flooring", "Interior consultation"],
    gallery: ["/images/p2.jpg", "/images/p1.jpg", "/images/p4.jpg", "/images/article-2.png", "/images/p3.jpg", "/images/about.jpeg"],
  },
  {
    slug: "anil-thattuparambil-house",
    owner: "Mr. Anil",
    house: "Thattuparambil House",
    address: "Nattika PO",
    ground: 3091,
    first: 1669,
    porch: 307,
    year: "2024",
    type: "Residence",
    cover: "/images/p1.jpg",
    description:
      "A spacious two-storey family home furnished from the ground up. Floor-to-ceiling sheer curtains, layered blinds and soft carpets were planned room by room so the whole house feels warm, bright and complete.",
    work: ["Curtains and sheers", "Motorised blinds", "Carpet and vinyl flooring", "Interior consultation"],
    gallery: ["/images/p1.jpg", "/images/p2.jpg", "/images/p3.jpg", "/images/p4.jpg", "/images/about.jpeg", "/images/article-1.png"],
  },
  {
    slug: "rajan-menon-kalathil-house",
    owner: "Mr. Rajan Menon",
    house: "Kalathil House",
    address: "PO Poonkunnam",
    ground: 2450,
    first: 1380,
    porch: 240,
    year: "2024",
    type: "Residence",
    cover: "/images/p3.jpg",
    description:
      "A contemporary home with large windows and open living spaces. We designed light-filtering curtains and a neutral palette that lets natural light do most of the talking.",
    work: ["Custom curtain design", "Blinds for large windows", "Living room styling"],
    gallery: ["/images/p3.jpg", "/images/p2.jpg", "/images/article-2.png", "/images/p1.jpg", "/images/why-1.png", "/images/p4.jpg"],
  },
  {
    slug: "sreeja-villa",
    owner: "Mrs. Sreeja Nair",
    house: "Sreeja Villa",
    address: "PO Guruvayur",
    ground: 2860,
    first: 1920,
    porch: 410,
    year: "2023",
    type: "Villa",
    cover: "/images/p4.jpg",
    description:
      "A luxury villa where every bedroom got its own mood. Rich fabrics, blackout layers and coordinated carpets give each room a distinct but connected look.",
    work: ["Bedroom furnishing", "Blackout curtains", "Designer carpets", "Full installation"],
    gallery: ["/images/p4.jpg", "/images/p3.jpg", "/images/article-3.png", "/images/p2.jpg", "/images/about.jpeg", "/images/p1.jpg"],
  },
  {
    slug: "joseph-kurian-home",
    owner: "Mr. Joseph Kurian",
    house: "Kurian Home",
    address: "PO Ollur",
    ground: 1980,
    first: 0,
    porch: 180,
    year: "2023",
    type: "Residence",
    cover: "/images/about.jpeg",
    description:
      "A single-floor family home with a calm, modern bedroom suite. Simple lines, soft textures and carefully measured curtains make the compact space feel larger.",
    work: ["Modern bedroom furnishing", "Roller blinds", "Vinyl flooring"],
    gallery: ["/images/about.jpeg", "/images/p1.jpg", "/images/why-2.png", "/images/p3.jpg", "/images/article-1.png", "/images/p2.jpg"],
  },
  {
    slug: "marian-heights-apartment",
    owner: "Mr. Thomas P.J",
    house: "Marian Heights Apartment",
    address: "Mission Quarters, Thrissur",
    ground: 1450,
    first: 0,
    porch: 0,
    year: "2022",
    type: "Apartment",
    cover: "/images/article-2.png",
    description:
      "A premium apartment makeover completed in a short timeline. We supplied and installed curtains, blinds and carpets across every room without disturbing the clean finish of the interior.",
    work: ["Curtains and blinds", "Carpet supply", "Quick turnaround installation"],
    gallery: ["/images/article-2.png", "/images/p2.jpg", "/images/p4.jpg", "/images/about.jpeg", "/images/p3.jpg", "/images/p1.jpg"],
  },
  {
    slug: "kaveri-boutique-hotel",
    owner: "Kaveri Hospitality",
    house: "Kaveri Boutique Hotel",
    address: "Round South, Thrissur",
    ground: 4200,
    first: 3600,
    porch: 520,
    year: "2022",
    type: "Commercial",
    cover: "/images/article-1.png",
    description:
      "Rooms, lobby and dining hall furnished for a boutique hotel. Durable fabrics, motorised blinds and easy-care flooring were chosen to look elegant and last through daily guest use.",
    work: ["Hotel room furnishing", "Lobby and dining curtains", "Commercial flooring"],
    gallery: ["/images/article-1.png", "/images/article-2.png", "/images/article-3.png", "/images/p3.jpg", "/images/about.jpeg", "/images/p2.jpg"],
  },
  {
    slug: "sunil-kallingal-house",
    owner: "Mr. Sunil K.R",
    house: "Kallingal House",
    address: "PO Irinjalakuda",
    ground: 2210,
    first: 1240,
    porch: 215,
    year: "2022",
    type: "Residence",
    cover: "/images/article-3.png",
    description:
      "A traditional-style home given a fresh, modern finish. Warm-toned curtains and matching carpets tie the older architecture to a comfortable, contemporary interior.",
    work: ["Curtain design and stitching", "Carpet supply", "Installation"],
    gallery: ["/images/article-3.png", "/images/p1.jpg", "/images/p4.jpg", "/images/p2.jpg", "/images/about.jpeg", "/images/p3.jpg"],
  },
].map((p) => ({
  ...p,
  total: p.ground + p.first + p.porch,
  label: `${p.owner}, ${p.house}`,
}));

export const projectTypes = [...new Set(projects.map((p) => p.type))];
export const getProject = (slug) => projects.find((p) => p.slug === slug);
