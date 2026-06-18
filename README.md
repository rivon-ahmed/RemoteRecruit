# RemoteRecruit – Home Page

A pixel-perfect recreation of the RemoteRecruit landing page built with React.js and Tailwind CSS, based on the provided Figma design.

## Live Demo

> Deploy to Vercel or Netlify and add your live URL here.

## Project Setup

### Prerequisites
- Node.js v18 or above
- npm v9 or above

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd remoterecruitapp

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

```bash
npm run build
# Drag and drop the `dist` folder to Netlify dashboard
# Or use: netlify deploy --prod --dir=dist
```

## Framework & Libraries Used

| Tool | Version | Purpose |
|------|---------|---------|
| React.js | ^18.2.0 | UI framework |
| Vite | ^5.0.12 | Build tool & dev server |
| Tailwind CSS | ^3.4.1 | Utility-first CSS styling |
| PostCSS | ^8.4.35 | CSS processing |
| Autoprefixer | ^10.4.17 | CSS vendor prefixes |

## Features Implemented

- **Fully Responsive** — Desktop, tablet, and mobile layouts
- **Component-based architecture** — Reusable components for every section
- **Scroll animations** — Fade-in and slide-up effects via Intersection Observer API
- **Hover states & transitions** — All interactive elements have smooth hover effects
- **Scroll-to-top button** — Appears after scrolling 400px, smooth scroll back to top
- **Lazy loading** — Images use `loading="lazy"` attribute
- **Accessibility** — Semantic HTML, ARIA labels, keyboard navigation, focus styles
- **Fixed navbar** — Transparent over hero, solid white on scroll with shadow

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Fixed nav with mobile hamburger menu
│   ├── Hero.jsx            # Blue hero section with wave divider
│   ├── GlobalJobBoard.jsx  # "The First Fully Global Job Board" section
│   ├── FeeFree.jsx         # "Fee-Free Forever" section with premium card
│   ├── ShowcaseTalents.jsx # Candidate profile showcase section
│   ├── HelpCTA.jsx         # "Help is only a few clicks away!" CTA
│   ├── FAQ.jsx             # Accordion FAQ "Common Questions"
│   ├── Pricing.jsx         # Free vs Premium pricing cards
│   ├── Footer.jsx          # Dark footer with links & social icons
│   ├── ScrollToTop.jsx     # Scroll-to-top floating button
│   └── Logo.jsx            # Reusable RemoteRecruit logo component
├── hooks/
│   └── useScrollAnimation.js  # Intersection Observer hook for animations
├── App.jsx                 # Root component assembling all sections
├── main.jsx                # React entry point
└── index.css               # Global styles, Tailwind directives, animations
```

## Known Issues / Limitations

- Profile images and UI mockup screenshots use styled placeholder elements (actual Figma assets require export access).
- The FAQ answers use realistic placeholder text; replace with real content before launch.
- Social media links in the footer point to `#` — update with actual profile URLs.
