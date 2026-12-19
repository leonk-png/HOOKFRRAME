# Hookframe — YouTube Thumbnail Design Portfolio

Portfolio website for **Hookframe**, a YouTube thumbnail design studio focused on high-CTR visual storytelling, audience research, and Photoshop + AI production.

The project is available in two synced implementations:
1. **Static HTML / CSS / JS** at the repository root (`index.html`, `styles.css`, `app.js`)
2. **React + Vite** in `react/` (`framer-motion` animations + componentized architecture)

## Features

- **Hero & Interactive Thumbnail Anatomy**: Highlights the three core zones (`A` Face/Emotion, `B` Short Copy, `C` Duration Safe-Zone) on hover.
- **Selected Work & Size Lab**: Switch between **Full size**, **Feed size**, and **Sidebar size** to verify readability at real YouTube scales, filter by niche (`All`, `Food`, `Education`, `Books`, `Business`), and open any piece in an accessible lightbox with keyboard/swipe navigation.
- **The Thumbnail Blueprint**: 4-stage interactive timeline (`01 Discovery & Strategy` → `02 Ideation` → `03 Design` → `04 Delivery & Feedback`) with scroll-drawn progress, cursor spotlight, and responsive vertical layout on mobile.
- **Why Creators Trust Me & Testimonials**: Side-by-side comparison (`Typical Designers` vs. `Working With Me`) and creator testimonials.
- **Services & Brief Builder**: Service tiers plus an interactive brief form that pre-fills an email or copies a structured brief template, alongside one-click email copy and social links.
- **Light / Dark Theme & Performance**: Persistent Light/Dark theme toggle (`localStorage`), WebP images with JPEG fallbacks (`<picture>`), Open Graph / Twitter Card metadata, and `prefers-reduced-motion` support.

## Project Structure

```text
Hookframe/
├── index.html          # Static HTML build
├── styles.css          # Shared stylesheet
├── app.js              # Vanilla JS interactions & scroll-reveal
├── img/                # Thumbnail assets (.webp + .jpg)
└── react/              # React 19 + Vite + Framer Motion build
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── public/img/     # Static image assets
    └── src/
        ├── App.jsx
        ├── data.js
        ├── main.jsx
        ├── styles.css
        └── components/
            ├── ContactSection.jsx
            ├── Header.jsx
            ├── HeroAnatomy.jsx
            ├── Lightbox.jsx
            ├── ProcessSection.jsx
            ├── ServicesSection.jsx
            ├── TestimonialsSection.jsx
            └── WorkGrid.jsx
```

## Running Locally

### Static HTML / CSS / JS
Open `index.html` directly in your browser or serve the root folder with any static server:

```powershell
python -m http.server 8080
```

### React + Vite (`react/`)
```powershell
cd react
npm install
npm run dev
```

To build for production (`react/dist/`):

```powershell
cd react
npm run build
```

## Contact

- **Email**: `johnwhite70001@gmail.com`
- **X**: [@pixer_artist](https://x.com/pixer_artist)
- **Reddit**: [u/wtouugg](https://www.reddit.com/u/wtouugg/s/TTcdinGZe5)
