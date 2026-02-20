# في قلب الجحيم — Digital Literary Installation

A premium immersive scroll-based literary website for the Arabic novel **"في قلب الجحيم"** by **حنين سعد حايس**.

Inspired by SBS's ["The Boat"](https://www.sbs.com.au/theboat/) interactive storytelling structure.

---

## Project Structure

```
fi-qalb-aljaheem/
├── app/
│   ├── layout.tsx          # Root layout — metadata, fonts, LenisProvider
│   ├── page.tsx            # Home — 8-section immersive scroll experience
│   ├── globals.css         # Global styles, grain overlay, typography
│   ├── sitemap.ts          # XML sitemap
│   ├── robots.ts           # robots.txt
│   ├── book/page.tsx       # /book — cover + description
│   ├── author/page.tsx     # /author — biography + photo + social
│   ├── sample/page.tsx     # /sample — embedded PDF reader
│   └── buy/page.tsx        # /buy — purchase links
│
├── components/
│   ├── immersive/
│   │   ├── ImmersiveSection.tsx   # Full section (video + overlay + text)
│   │   ├── ImmersiveText.tsx      # Scroll-driven poetic text reveal
│   │   └── VideoLayer.tsx         # Lazy-loaded video background
│   ├── Preloader.tsx              # Video preloader with progress bar
│   ├── PostTransition.tsx         # Cinematic title reveal after section 8
│   ├── MuteButton.tsx             # Global mute toggle
│   ├── Footer.tsx                 # Dark minimal footer
│   └── LenisProvider.tsx          # Lenis smooth scroll + GSAP sync
│
├── hooks/
│   ├── useAudio.ts                # Web Audio API ambient sound engine
│   ├── useLenis.ts                # Lenis initialisation hook
│   └── useScrollNarrative.ts     # Scroll narrative state tracker
│
├── lib/
│   ├── constants.ts               # All narrative text, links, scene data
│   └── animations.ts              # Reusable GSAP animation helpers
│
└── public/
    ├── videos/1.mp4 … 8.mp4      # Atmospheric video backgrounds
    ├── images/cover.jpg           # Book cover
    ├── images/author.jpg          # Author photo
    └── sample.pdf                 # PDF for reader page
```

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| **Next.js 14** | App Router, RSC, image optimization |
| **GSAP + ScrollTrigger** | Scroll-driven animations, parallax |
| **Lenis** | Cinematic smooth scrolling |
| **Web Audio API** | Procedural ambient sound engine |
| **TypeScript** | Type safety across all components |

---

## Getting Started (Local Development)

### Prerequisites
- Node.js 18+
- npm or yarn

### Install & Run

```bash
# 1. Clone or unzip the project
cd fi-qalb-aljaheem

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Deployment — Vercel (Recommended)

### Option A: Vercel CLI (fastest)

```bash
# Install Vercel CLI globally
npm i -g vercel

# Deploy from project root
vercel

# Follow prompts:
#   - Link to existing project? No
#   - Project name: fi-qalb-aljaheem
#   - Framework: Next.js (auto-detected)
#   - Root directory: ./
#   - Override build settings? No

# Deploy to production
vercel --prod
```

### Option B: GitHub + Vercel Dashboard

1. Push project to GitHub:
   ```bash
   git init
   git add .
   git commit -m "initial: في قلب الجحيم literary installation"
   git remote add origin https://github.com/YOUR_USERNAME/fi-qalb-aljaheem.git
   git push -u origin main
   ```

2. Go to [vercel.com](https://vercel.com) → **Add New Project**
3. Import your GitHub repository
4. Framework: **Next.js** (auto-detected)
5. Click **Deploy**

### Environment Variables (if needed)
No environment variables are required for production. All content is static.

### Custom Domain
In Vercel dashboard → Project Settings → Domains → Add your custom domain.

---

## Performance Notes

- **Videos**: Lazy-loaded via `IntersectionObserver`. Only metadata preloaded initially; full video loads when section enters viewport. First video (`1.mp4`) preloads fully during the preloader screen.
- **Smooth scroll**: Lenis runs on `requestAnimationFrame` synced with GSAP ticker for frame-perfect animation.
- **Audio**: Web Audio API generates all ambient sounds procedurally — no external audio files required. AudioContext resumes on first user interaction (browser policy).
- **GPU acceleration**: All animated elements use `will-change: transform` and `transform: translateZ(0)` to force GPU compositing.
- **Layout shift**: Videos have explicit aspect ratio wrappers. Font is loaded via `<link rel="preconnect">` to minimize FOIT.

---

## Customisation

### Changing narrative text
Edit `lib/constants.ts` → `SCENES` array. Each scene has `line1` and `line2`.

### Changing the post-transition sequence
Edit `components/PostTransition.tsx` → `runSequence()` function.

### Adjusting scroll speed / animation feel
Edit `components/LenisProvider.tsx` → `duration` and `easing` props.

### Adding author biography
Edit `app/author/page.tsx` → the paragraphs array inside the component.

### Updating purchase links
Edit `lib/constants.ts` → `BUY_LINKS`.

---

## Browser Support

| Browser | Status |
|---------|--------|
| Chrome 90+ | ✅ Full support |
| Firefox 90+ | ✅ Full support |
| Safari 15+ | ✅ Full support (autoplay muted required) |
| Edge 90+ | ✅ Full support |
| Mobile Chrome | ✅ Optimised |
| Mobile Safari | ✅ Optimised |

> **Note**: Video autoplay requires `muted` attribute (already set). On some mobile browsers, scroll-triggered autoplay may be restricted — the experience degrades gracefully to static gradient backgrounds.

---

## Credits

- **Novel**: في قلب الجحيم — حنين سعد حايس
- **Publisher**: دار ملاذ للنشر والتوزيع
- **Web Design & Development**: Khaled Hassan
- **Inspiration**: [The Boat — SBS](https://www.sbs.com.au/theboat/)

---

© 2026 في قلب الجحيم — All rights reserved
