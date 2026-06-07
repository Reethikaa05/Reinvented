# Reinvented — Next.js Landing Page

A pixel-perfect, animated landing page built with **Next.js 14** based on the Figma design.

---

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Open **http://localhost:3000**

---

## 🏗 Build for Production

```bash
npm run build
npm start
```

---

## 📁 Structure

```
nextjs-landing/
├── pages/
│   ├── _app.js          # Global CSS wrapper
│   ├── _document.js     # Custom HTML with Google Fonts
│   └── index.js         # Main page — assembles all sections
├── components/
│   ├── Cursor.js        # Custom cursor with lag effect
│   ├── Navbar.js        # Sticky navbar with scroll effect + mobile menu
│   ├── Hero.js          # Full-screen hero with animated orbs + grid
│   ├── Ticker.js        # Infinite marquee ticker
│   ├── Projects.js      # 4-column project cards grid with hover
│   ├── Stats.js         # Animated counter stats with reveal
│   ├── Features.js      # 4-column feature cards
│   ├── Quote.js         # Full-width testimonial quote
│   ├── Stories.js       # Blog/case study cards grid
│   ├── CTA.js           # Email signup CTA section
│   ├── Footer.js        # Full footer with links
│   └── useReveal.js     # IntersectionObserver scroll reveal hook
├── styles/
│   └── globals.css      # Complete design system + all animations
├── public/              # Static assets
├── next.config.js
└── package.json
```

---

## ✨ Features & Animations

### Animations
- **Hero**: Floating orbs (CSS keyframes), pulsing radial glow, grid parallax
- **Scroll Parallax**: Hero orbs move on scroll
- **Reveal on Scroll**: Every section fades + slides up via IntersectionObserver
- **Counter Animation**: Stats count up with easing when they enter the viewport
- **Ticker**: Infinite horizontal marquee of services, pauses on hover
- **Project Cards**: Scale + overlay + arrow reveal on hover
- **Feature Cards**: Lift + glow border + icon scale on hover
- **Navbar**: Blurs + shrinks on scroll
- **Custom Cursor**: Dot + lagging ring, enlarges on hover

### Responsive
- Full mobile layout (hamburger menu, single-column grids)
- Tablet breakpoint at 1024px (2-column grids)
- Mobile breakpoint at 768px

### Sections (matching Figma)
1. **Navbar** — Logo, nav links, CTA button
2. **Hero** — "TOGETHER WE REINVENTED THE WEB" with animated background
3. **Ticker** — Scrolling services marquee
4. **Projects** — 4-card grid with dark gradient card designs
5. **Stats** — "By The Numbers" with animated counters (320+, 98%, 12M+, 7+)
6. **Features** — "What Makes Us Different" — 4 feature cards
7. **Quote** — Full-width testimonial
8. **Business Stories** — Featured + 2 regular blog cards
9. **CTA** — "Let's Build Something Legendary" + email form
10. **Footer** — Links, socials, copyright

---

## 🎨 Design System

- **Display font**: Bebas Neue (headlines)
- **Body font**: DM Sans (body text)
- **UI font**: Space Grotesk (labels, nav, buttons)
- **Color**: Deep navy `#04060f` base, blue `#3b82f6` accent, cyan `#22d3ee` highlight
- **Theme**: Dark futuristic with noise overlay and glowing orbs
