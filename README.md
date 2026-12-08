# Classic Furnishing – Next.js

Next.js 14 (App Router) + Tailwind CSS 3 + Framer Motion.

## Run
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Images
Put your photos in `public/images/` with these names (.jpg):
hero, about, service-1..3, cta, project-1..4, why-1, why-2, testimonial-bg,
before, after, article-1..3, avatar-1, avatar-2.
Until a .jpg exists, a placeholder .svg of the same name is shown.

## Editing
- Text, links, stats: `lib/data.js`
- Colours: `tailwind.config.js` (cream, sand, peach, brand, gold, charcoal)
- Sections: `components/*` (the redesigned "Let's Bring Your Interior Vision to Life" is `CTA.jsx`)
