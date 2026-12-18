// Articles shown in the home page "Ideas & Inspiration" section and on /articles/[slug].
// Edit the text freely. Each article has `sections`; each section has a heading,
// one or more paragraphs, and an optional bullet list.
export const articles = [
  {
    slug: "choose-the-right-curtains",
    title: "How to Choose the Right Curtains for Your Home",
    text: "A simple guide to selecting curtains that suit your space, style and everyday needs.",
    image: "/images/article-3.webp",
    category: "Curtains",
    readTime: 5,
    intro:
      "Curtains do more than cover a window. They shape how light enters a room, how private it feels and how finished it looks. A few clear decisions up front make the choice much easier.",
    sections: [
      {
        heading: "Start with what the room needs",
        paragraphs: [
          "Before looking at fabrics, decide what the curtains must do. A bedroom usually needs darkness and privacy. A living room often needs soft daylight with some privacy. A dining area may only need a gentle filter against the afternoon sun.",
          "Writing this down first keeps you from choosing a beautiful fabric that does not suit the room.",
        ],
      },
      {
        heading: "Pick the fabric by how much light you want",
        paragraphs: [
          "Sheer fabrics let daylight in and soften the view outside. Blackout and lined fabrics block light and help with sleep and privacy. Many homes combine both on a double track, so you can switch between a bright day setting and a private night setting.",
        ],
        list: [
          "Sheers: light and airy, best for living rooms and spaces with a good view.",
          "Lined curtains: more body, better drape and better light control.",
          "Blackout: for bedrooms, media rooms and east-facing windows.",
        ],
      },
      {
        heading: "Choose colour and pattern with the room in mind",
        paragraphs: [
          "Neutral shades such as ivory, beige and warm grey go with most furniture and make a room feel larger. If you want colour, take it from something already in the room, such as a cushion, a rug or a wall, so the curtains feel part of the whole.",
          "Plain fabrics are easy to live with. Patterns work best when the rest of the room is calm.",
        ],
      },
      {
        heading: "Get the size and hang right",
        paragraphs: [
          "Hang the rod higher and wider than the window frame. This makes the window look larger and lets the curtains clear the glass when open. For a full, elegant look, the fabric width should be about two times the width of the track.",
          "Length matters too. Curtains that just touch the floor look tailored and are the most common choice. Measure after the flooring is in, not before.",
        ],
      },
      {
        heading: "Think about everyday use",
        paragraphs: [
          "Choose a fabric that is easy to clean and fades slowly if the window gets strong sun. If the windows are wide or hard to reach, motorised curtains are worth considering for convenience.",
        ],
      },
    ],
  },
  {
    slug: "blinds-for-modern-homes",
    title: "Blinds for Modern Homes: A Practical Guide",
    text: "Explore different types of blinds, their benefits and how they enhance modern interiors.",
    image: "/images/article-2.webp",
    category: "Blinds",
    readTime: 5,
    intro:
      "Blinds suit modern homes because they are slim, precise and easy to control. The right type depends on the room, the amount of light you get and how you use the space.",
    sections: [
      {
        heading: "The main types of blinds",
        paragraphs: [
          "Each type has a different strength. Knowing the differences helps you match the blind to the room rather than to a catalogue photo.",
        ],
        list: [
          "Roller blinds: clean and minimal, available in light-filtering and blackout fabrics.",
          "Zebra (day and night) blinds: alternating sheer and solid bands let you adjust light without raising the blind.",
          "Roman blinds: soft fabric folds that bring a more traditional, textured look.",
          "Venetian blinds: adjustable slats that give you fine control over light and privacy.",
        ],
      },
      {
        heading: "Where each one works best",
        paragraphs: [
          "Kitchens and bathrooms do well with materials that wipe clean and handle moisture. Bedrooms benefit from blackout rollers. Living rooms often suit zebra or light-filtering blinds that keep the room bright but comfortable.",
          "Large windows and glass doors work well with wide roller or zebra blinds because they keep the lines clean.",
        ],
      },
      {
        heading: "Why many homes now choose motorised blinds",
        paragraphs: [
          "Motorised blinds open and close with a remote, a wall switch or a phone. They are useful for tall or wide windows, for hard-to-reach spots and for anyone who wants to set the room up before they walk in.",
          "They can also be scheduled, so the blinds close in the afternoon heat and open in the morning without you doing anything.",
        ],
      },
      {
        heading: "Measure carefully",
        paragraphs: [
          "Blinds can be fitted inside the window recess for a neat look, or outside it to cover more of the wall and block more light. Accurate measurements are important for either option, which is why a site visit before ordering is worth the time.",
        ],
      },
    ],
  },
  {
    slug: "planning-a-comfortable-living-space",
    title: "Planning a Comfortable Living Space",
    text: "Key furnishing ideas to create a cosy, functional and inviting living area for your home.",
    image: "/images/article-1.webp",
    category: "Interiors",
    readTime: 4,
    intro:
      "A comfortable living room is not about spending more. It comes from planning how the room is used and then layering light, texture and colour to support that.",
    sections: [
      {
        heading: "Plan around how you actually live",
        paragraphs: [
          "Think about who uses the room and for what: family time, guests, working from home or watching television. Arrange the main seating first, leave clear paths to walk through, and only then add smaller pieces.",
        ],
      },
      {
        heading: "Layer your lighting",
        paragraphs: [
          "One ceiling light is rarely enough. Combine soft ambient light with a lamp near the seating and, if you like, a light for a reading corner. Window treatments matter here too. Sheer curtains soften daylight, while lined curtains or blinds give you control in the evening.",
        ],
      },
      {
        heading: "Add warmth with texture",
        paragraphs: [
          "A rug under the seating area makes a room feel settled and reduces echo. Cushions, throws and curtains in different but related textures add depth without clutter. Keep the colours within a small palette so the room feels calm.",
        ],
        list: [
          "Carpet or a large rug to define the seating area.",
          "Curtains that touch the floor to add height and softness.",
          "A few cushions and one throw, rather than many.",
        ],
      },
      {
        heading: "Keep it simple",
        paragraphs: [
          "Leave some space empty. A room with fewer, well-chosen pieces feels more comfortable than a full one. If you are unsure where to start, a consultation can help you choose fabrics, flooring and layout together so everything works as one plan.",
        ],
      },
    ],
  },
];

export const getArticle = (slug) => articles.find((a) => a.slug === slug);
