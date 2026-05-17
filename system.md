Luxury Real Estate Dashboard with 3D Model Integration
Project Philosophy
"Craft over complexity." This is not just an FYP project—it is a portfolio centerpiece. Every design decision signals sophistication, technical depth, and an obsessive attention to detail. Nothing is accidental.

🎨 PART 1: PREMIUM TYPOGRAPHY SYSTEM
Typography is the silent ambassador of your brand . For luxury real estate, fonts communicate trust, exclusivity, and permanence before a single word is read .

Typeface Selection — "The Editorial Luxury" Approach
Following industry best practices for 2026, we pair a high-contrast serif for headlines with a clean sans-serif for body text . This combination signals sophistication while maintaining modern clarity .

Role	Font Family	Weights	Usage
Display/Headlines	Playfair Display	400 (Regular), 500 (Medium), 600 (Semi-Bold), 700 (Bold)	H1, H2, Hero text, Section titles
Body Text	Inter	300 (Light), 400 (Regular), 500 (Medium), 600 (Semi-Bold)	Paragraphs, cards, metrics, navigation
Accent/CTAs	Montserrat	500 (Medium), 600 (Semi-Bold), 700 (Bold)	Buttons, badges, gold-accented elements
Monospace (optional)	JetBrains Mono	400	Code blocks, data displays (minimal use)
Rationale: Playfair Display's high contrast and elegant serifs evoke editorial magazines like Architectural Digest . Inter is highly legible on screens and pairs beautifully with serif headlines .

Alternative Pairings (Keep as CSS Comments for Flexibility)
css
/* Option 2: Modern Institutional (if client wants cleaner look) */
--font-heading: 'DM Sans', sans-serif;
--font-body: 'Inter', sans-serif;

/* Option 3: Architectural Minimal (for ultra-modern developments) */
--font-heading: 'Outfit', sans-serif;
--font-body: 'Source Sans 3', sans-serif;

/* Option 4: Boutique Luxury (more character) */
--font-heading: 'Cormorant Garamond', serif;
--font-body: 'Montserrat', sans-serif;
Typographic Scale — The Modular System
Following a perfect fourth (1.333) modular scale for harmonious proportions.

Element	Desktop	Mobile	Weight	Letter Spacing	Transform
H1 (Hero)	64px / 4rem	40px / 2.5rem	500	-0.02em	normal
H2 (Section)	40px / 2.5rem	32px / 2rem	500	-0.01em	normal
H3 (Card Title)	24px / 1.5rem	20px / 1.25rem	600	-0.005em	normal
H4 (Subtitle)	20px / 1.25rem	18px / 1.125rem	500	normal	normal
Body Large	18px / 1.125rem	16px / 1rem	400	normal	normal
Body Regular	16px / 1rem	14px / 0.875rem	400	normal	normal
Body Small	14px / 0.875rem	12px / 0.75rem	400	normal	normal
Caption/Footnote	12px / 0.75rem	11px / 0.6875rem	400	0.02em	uppercase
Button Text	14px / 0.875rem	14px / 0.875rem	500	0.05em	uppercase
Premium Typography Details
Property	Value	Purpose
Line Height (Body)	1.6	Optimal readability
Line Height (Headings)	1.2	Tight, editorial feel
Paragraph Spacing	1.5em	Breathing room
Max Line Length	65-75 characters	Readability
Font Smoothing	antialiased	Crisp rendering
Text Rendering	optimizeLegibility	Premium feel
Google Fonts Import
css
/* In globals.css */
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Inter:opsz,wght@14..32,300;14..32,400;14..32,500;14..32,600;14..32,700&family=Montserrat:wght@500;600;700&display=swap');

:root {
  --font-heading: 'Playfair Display', serif;
  --font-body: 'Inter', sans-serif;
  --font-accent: 'Montserrat', sans-serif;
}
Typography Best Practices to Follow
Never use more than 3 font families — we use exactly 3 

Use font weight for hierarchy, not more fonts 

Tracked-out (letter-spaced) uppercase for CTAs and labels — signals luxury 

White space is a typographic tool — generous margins between sections 

No orphaned words — use &nbsp; on last two words of important headings

🎨 PART 2: LUXURY COLOR THEME (Extended)
Complete Color Palette
Role	HEX	Usage	Gradient
Background	#050505	Page background (deeper than before)	—
Surface (Cards)	#0F0F0F	Elevated surfaces	—
Surface Hover	#1A1A1A	Card hover states	—
Gold Primary	#D4AF37	Primary accent	linear-gradient(135deg, #D4AF37, #F5E6B8)
Gold Dark	#996515	Hover states, borders	—
Gold Light	#F5E6B8	Subtle highlights	—
Text Primary	#FFFFFF	Headings, primary labels	—
Text Secondary	#A3A3A3	Body text, descriptions	—
Text Tertiary	#6B6B6B	Captions, footnotes	—
Success	#10B981	Positive metrics	—
Warning	#F59E0B	Pending actions	—
Error	#EF4444	Alerts	—
Divider	#1F1F1F	Borders, dividers	—
Glass Effect	rgba(255,255,255,0.03)	Backdrop blur surfaces	—
Color Application Rules
Gold used on exactly 3 elements max per viewport — scarcity = value

No pure black (#000000) — always #050505 or #0F0F0F for depth

Text contrast ratio > 4.5:1 for all body text (WCAG AA compliant)

Gold gradients only on — buttons, active nav indicators, special badges

🧩 PART 3: TECH STACK & PACKAGES
Core Framework
json
{
  "framework": "Next.js 15+ (App Router)",
  "language": "TypeScript 5+",
  "styling": "Tailwind CSS 4+"
}
UI Component Libraries
Package	Purpose	Installation
shadcn/ui	Accessible component primitives	npx shadcn@latest init
Framer Motion	Advanced animations	npm install framer-motion
React Bits	Premium pre-built components	Add registry to components.json
React Bits Setup
Add to components.json:

json
{
  "registries": [
    {
      "name": "@react-bits",
      "url": "https://reactbits.dev/registry"
    }
  ]
}
Animation & Performance Packages
Package	Purpose	Installation
framer-motion	Page transitions, scroll animations	npm install framer-motion
next/dynamic	Code splitting for 3D viewer	Built-in
react-intersection-observer	Scroll-triggered animations	npm install react-intersection-observer
sharp	Image optimization (Next.js)	npm install sharp
3D & Speckle Packages
Package	Purpose	Installation
@speckle/viewer	Speckle stream integration	npm install @speckle/viewer
@speckle/objects	Speckle object handling	npm install @speckle/objects
Typography Enhancement Packages (Premium Touch)
Package	Purpose
next/font	Self-host Google Fonts (no external requests)
clsx + tailwind-merge	Conditional className merging
@tailwindcss/typography	Prose styles for any text content
Complete Package Installation Command
bash
# Core
npm install framer-motion react-intersection-observer clsx tailwind-merge

# Speckle 3D
npm install @speckle/viewer @speckle/objects

# Image optimization
npm install sharp

# Dev dependencies
npm install -D @tailwindcss/typography @types/node
🏗️ PART 4: PROJECT STRUCTURE
text
src/
├── app/
│   ├── layout.tsx              # Root layout (fonts, metadata, ThemeProvider)
│   ├── page.tsx                # Single-page dashboard (main)
│   ├── globals.css             # Global styles + CSS custom properties
│   └── favicon.ico
│
├── components/
│   ├── ui/                     # shadcn/ui components (installed)
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── badge.tsx
│   │   ├── separator.tsx
│   │   └── ...
│   │
│   ├── layout/
│   │   ├── Header.tsx          # Navigation with gold underline animation
│   │   ├── Footer.tsx          # Luxury footer with legal badges
│   │   └── PageTransition.tsx  # Framer Motion wrapper
│   │
│   ├── dashboard/
│   │   ├── HeroSection.tsx     # Welcome + tagline with gold accent
│   │   ├── MetricsCards.tsx    # KPI cards with staggered animation
│   │   ├── PropertyShowcase.tsx # 3D viewer + property details
│   │   ├── AmenitiesGrid.tsx   # Gold-accented icons
│   │   └── NeighborhoodSection.tsx # Area highlights
│   │
│   ├── viewer/
│   │   ├── SpeckleViewer.tsx   # Speckle stream integration
│   │   ├── ViewerFallback.tsx  # Gold-themed loading skeleton
│   │   └── ViewerControls.tsx  # Camera controls UI
│   │
│   └── shared/
│       ├── GoldAccent.tsx      # Reusable gold decorative element
│       ├── SectionHeader.tsx   # Section title with gold line
│       └── LuxuryBadge.tsx     # Premium badge component
│
├── contexts/
│   ├── ThemeContext.tsx        # Dark mode (locked to dark for luxury)
│   └── ViewerContext.tsx       # 3D viewer state management
│
├── lib/
│   ├── utils.ts                # cn() helper for Tailwind
│   ├── speckle-config.ts       # Speckle stream URLs
│   └── animations.ts           # Framer Motion variants
│
├── hooks/
│   ├── useScrollAnimation.ts   # Scroll-triggered reveals
│   ├── useViewerLoad.ts        # Lazy loading for 3D
│   └── useGoldCursor.ts        # Custom cursor effect (premium touch)
│
└── public/
    ├── models/                 # Fallback glTF/GLB files
    ├── images/                 # Property photography
    └── icons/                  # Custom gold SVGs
🎬 PART 5: ANIMATION SYSTEM (No Cuts)
Framer Motion Global Configuration
typescript
// lib/animations.ts
export const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }
};

export const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

export const scaleOnHover = {
  whileHover: { scale: 1.02 },
  transition: { duration: 0.2, ease: "easeInOut" }
};

export const goldGlow = {
  whileHover: {
    boxShadow: "0 0 20px rgba(212, 175, 55, 0.4)",
    transition: { duration: 0.2 }
  }
};
Scroll-Triggered Reveals
typescript
// hooks/useScrollAnimation.ts
import { useInView } from 'react-intersection-observer';
import { useAnimation } from 'framer-motion';

export const useScrollAnimation = () => {
  const controls = useAnimation();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
    rootMargin: "-50px 0px"
  });

  useEffect(() => {
    if (inView) {
      controls.start("animate");
    }
  }, [controls, inView]);

  return { ref, controls, inView };
};
Premium Details to Animate
Element	Animation	Duration	Easing
Page load	Fade + scale	0.6s	[0.25, 0.1, 0.25, 1]
Metrics cards	Staggered fade up	0.4s each	easeOut
Gold underlines	Slide in from left	0.4s	easeInOut
3D viewer load	Opacity fade	0.3s	easeOut
Hover on cards	Scale + shadow	0.2s	easeInOut
Gold accent pulse	Opacity pulse	2s infinite	easeInOut
📱 PART 6: RESPONSIVE DESIGN RULES
Breakpoints (Tailwind defaults)
Breakpoint	Width	Prefix
Mobile	< 640px	sm
Tablet	640px - 1024px	md, lg
Desktop	> 1024px	xl, 2xl
Responsive Typography Adjustments
css
/* Headings scale down by 30% on mobile */
h1: text-6xl md:text-7xl lg:text-8xl
h2: text-3xl md:text-4xl lg:text-5xl
h3: text-xl md:text-2xl lg:text-3xl
Layout Shifts
Breakpoint	Grid Changes
Mobile	1 column, stacked
Tablet	2 columns
Desktop	3+ columns where appropriate
Touch Targets
Minimum tap target: 44x44px for all interactive elements

Gold accents on buttons must be at least 2px thick for visibility

🖼️ PART 7: 3D VIEWER INTEGRATION (Speckle)
Component Structure
tsx
// components/viewer/SpeckleViewer.tsx
'use client';

import dynamic from 'next/dynamic';
import { ViewerFallback } from './ViewerFallback';

const SpeckleViewerInternal = dynamic(
  () => import('./SpeckleViewerInternal').then(mod => mod.SpeckleViewerInternal),
  {
    ssr: false,
    loading: () => <ViewerFallback />
  }
);

export const SpeckleViewer = ({ streamUrl }: { streamUrl: string }) => {
  return <SpeckleViewerInternal streamUrl={streamUrl} />;
};
Loading Fallback Design
Gold spinner animation

"Loading 3D Model..." text in tracked-out uppercase

Skeleton card matching viewer dimensions

Progress indicator if available

Speckle Configuration
typescript
// lib/speckle-config.ts
export const SPECKLE_CONFIG = {
  apiUrl: 'https://app.speckle.systems',
  streamUrl: process.env.NEXT_PUBLIC_SPECKLE_STREAM_URL,
  options: {
    quality: 'medium', // balance between quality and performance
    keepAlive: false,
    verbose: false
  }
};
✅ PART 8: DESIGN QUALITY CHECKLIST (Pre-Expo)
Typography
Playfair Display + Inter loaded from next/font

No fallback font flash (FOUT)

Letter spacing applied to all uppercase text

No widows/orphans in headings

Line heights follow 1.2 (headings) / 1.6 (body)

Color
Gold used on max 3 elements per viewport

All text meets 4.5:1 contrast ratio

No pure black (#000000) anywhere

Gold gradient consistent across all buttons

Animation
Page loads with fade-in effect

Cards stagger on scroll

prefers-reduced-motion respected

No animation jarring or layout shifts

3D Viewer
Lazy loaded (not blocking page load)

Fallback skeleton visible during load

Stream loads within 5 seconds on expo Wi-Fi

Camera controls intuitive

Performance
Lighthouse score > 90 on desktop

No console errors

Images optimized with next/image

Gold SVGs inline, not external

📦 PART 9: QUICK START COMMANDS
bash
# 1. Create project
npx create-next-app@latest real-estate-dashboard --typescript --tailwind --app --eslint

# 2. Enter project
cd real-estate-dashboard

# 3. Install all dependencies
npm install framer-motion react-intersection-observer clsx tailwind-merge @speckle/viewer @speckle/objects sharp

# 4. Install dev dependencies
npm install -D @tailwindcss/typography @types/node

# 5. Initialize shadcn
npx shadcn@latest init
# Choose: Default style, Neutral palette, CSS variables, Yes for src/

# 6. Add shadcn components
npx shadcn@latest add button card badge separator

# 7. Configure React Bits in components.json
# (Add registry as shown in Part 3)

# 8. Run dev server
npm run dev
Environment Variables (Required for Speckle)
Create .env.local:

text
NEXT_PUBLIC_SPECKLE_STREAM_URL=your_speckle_stream_url_here
Tailwind Config Enhancement
javascript
// tailwind.config.ts
import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      fontFamily: {
        heading: ['var(--font-heading)', 'serif'],
        body: ['var(--font-body)', 'sans-serif'],
        accent: ['var(--font-accent)', 'sans-serif'],
      },
      colors: {
        gold: {
          DEFAULT: '#D4AF37',
          dark: '#996515',
          light: '#F5E6B8',
        },
        surface: {
          DEFAULT: '#0F0F0F',
          hover: '#1A1A1A',
        }
      },
      animation: {
        'gold-pulse': 'goldPulse 2s ease-in-out infinite',
        'fade-in': 'fadeIn 0.6s ease-out',
      },
      keyframes: {
        goldPulse: {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}

export default config