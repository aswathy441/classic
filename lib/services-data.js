// Content for the /services page. Edit text, bullet points and images freely.
export const serviceDetails = [
  {
    id: "interior-furnishing",
    short: "Interior Consultation",
    title: "Interior Furnishing Consultation",
    text:
      "Not sure where to start? Our team visits your space, understands how you live and suggests fabrics, colours and furnishing ideas that bring the whole room together.",
    points: [
      "On-site visit and space assessment",
      "Colour, fabric and texture guidance",
      "Suggestions that match your budget",
      "A clear plan from first idea to final finish",
    ],
    image: "/images/service1.png",
    image2: "/images/why-1.png",
  },
  {
    id: "curtain-design",
    short: "Curtain Design & Stitching",
    title: "Curtain Design, Stitching and Installation",
    text:
      "Stylish and functional curtains, custom-designed for your windows, stitched with care and professionally installed by our own team. Blinds and motorised solutions are available for better light control and privacy.",
    points: [
      "Custom designs for every window",
      "Premium fabrics, precisely stitched",
      "Blinds and motorised options",
      "Neat, professional installation",
    ],
    image: "/images/curtain.png",
    image2: "/images/p1.jpg",
  },
  {
    id: "carpet-supply",
    short: "Carpet Supply & Installation",
    title: "Carpet Supply and Installation",
    text:
      "Carpet and vinyl flooring solutions that add comfort and warmth to your rooms, supplied and installed to complete the look of your interior.",
    points: [
      "Wide range of carpets and vinyl flooring",
      "Measured and cut to fit your room",
      "Clean, careful installation",
      "Finishing that matches your furnishings",
    ],
    image: "/images/Carpet.jpeg",
    image2: "/images/p3.jpg",
  },
  {
    id: "interior-designing",
    short: "Interior Designing",
    title: "Interior Designing",
    text:
      "From the first sketch to the final styling, we design interiors that feel like you. We plan layouts, colours, furnishings and finishing touches so your home looks beautiful and works well every day.",
    points: [
      "Space planning and layout ideas",
      "Colour, material and furnishing selection",
      "Designs for living rooms, bedrooms and more",
      "Styling and finishing to complete the look",
    ],
    image: "/images/Elegant.jpeg",
    image2: "/images/p2.jpg",
  },
];

export const serviceSlugs = serviceDetails.map((s) => s.id);
