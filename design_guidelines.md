# FitLovers Marketing Landing Page - Design Guidelines

## Design Approach

**Reference-Based Approach**: Drawing inspiration from Peloton's energy and community focus, Nike Training Club's bold visual hierarchy, and Strava's gamification elements, adapted for a dark, bold, and energetic aesthetic that conveys motivation and intensity.

**Core Principle**: High-energy fitness experience that balances motivation with accessibility, using darkness as a canvas for bold color accents and dynamic imagery.

---

## Color Palette

**Dark Mode Foundation** (primary throughout):
- Background: 12 8% 8% (deep charcoal)
- Surface: 12 8% 12% (slightly lighter panels)
- Border: 12 8% 20% (subtle separation)

**Brand Colors**:
- Primary: 280 85% 60% (electric purple - bold, energetic)
- Primary Variant: 280 85% 50% (deeper purple for depth)

**Accent Colors**:
- Success/Active: 160 85% 50% (vibrant teal - represents achievement)
- Warning/Intensity: 340 85% 55% (electric pink - high energy moments)

**Text**:
- Primary: 0 0% 98% (near-white)
- Secondary: 0 0% 70% (muted for supporting text)
- Muted: 0 0% 50% (de-emphasized content)

---

## Typography

**Font Families** (via Google Fonts):
- Headlines: 'Space Grotesk' - Bold geometric sans-serif for impact
- Body: 'Inter' - Clean, readable for all content
- Accent: 'Space Grotesk' for metrics/numbers

**Scale**:
- Hero Headline: text-6xl md:text-7xl lg:text-8xl font-bold
- Section Headers: text-4xl md:text-5xl font-bold
- Feature Titles: text-2xl md:text-3xl font-semibold
- Body: text-base md:text-lg
- Small: text-sm

---

## Layout System

**Spacing Primitives**: Tailwind units of 4, 8, 12, 16, 20, 24, 32
- Component padding: p-4, p-8
- Section spacing: py-16 md:py-24 lg:py-32
- Element gaps: gap-8, gap-12

**Containers**:
- Full-width sections with inner max-w-7xl mx-auto px-6
- Content sections: max-w-6xl
- Text-heavy areas: max-w-4xl

**Grid Layouts**:
- Features: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8
- Stats: grid-cols-2 lg:grid-cols-4
- Testimonials: grid-cols-1 md:grid-cols-2 gap-8

---

## Component Library

### Navigation
Top navigation with blur backdrop (backdrop-blur-xl bg-black/50), sticky positioning, logo left, CTA buttons right

### Hero Section (100vh)
Full-screen immersive experience with background fitness imagery (dark overlay at 60% opacity), centered content with large headline, supporting tagline, dual CTA buttons (primary purple, secondary outline with backdrop-blur), app store badges below

### Features Section
Three-column grid on desktop showcasing: Personalized Workouts, Gamification, AI Coaching. Each card with gradient border (purple to teal), dark background, icon, title, description, and micro-stats

### Benefits/How It Works
Alternating two-column layout with app screenshots on one side, benefit descriptions on the other. Use teal and pink accent colors to differentiate sections

### Social Proof/Testimonials
Two-column testimonial cards with user avatars, quotes, names, and transformation metrics. Include stats bar: "500K+ Active Users | 10M+ Workouts Completed"

### Gamification Showcase
Full-width section with friend leaderboard mockup, challenge badges, and achievement system visualization using gradient cards

### Pricing/CTA Section
Single centered column with bold headline, feature checklist with teal checkmarks, primary CTA button, app store badges, money-back guarantee badge

### Footer
Multi-column layout: Logo + tagline, Quick Links, Features, Social + Newsletter. Dark surface background with subtle purple glow on social icons

---

## Visual Elements

**Gradients**: Purple to teal (280deg) for accents, cards, and borders
**Border Radius**: rounded-2xl for cards, rounded-full for buttons/badges
**Shadows**: Glow effects using purple/teal box-shadows on interactive elements
**Icons**: Heroicons via CDN - use solid variants for filled states, outline for secondary actions

---

## Images

**Required Images**:
1. **Hero Background**: Full-width fitness scene (gym/runner/athlete in action), dark moody lighting, motion blur suggesting energy - positioned as background with overlay
2. **App Screenshots**: 3-4 iPhone mockups showing workout screens, gamification features, AI coaching interface - placed in Benefits section
3. **Community/Social**: Group fitness or friends celebrating achievements - used in Gamification section
4. **Coach/AI Feature**: Close-up of app interface with AI recommendations - Benefits section

**Treatment**: All images should have subtle purple/teal color grading overlay for brand consistency

---

## Interaction Patterns

**Buttons**: Primary buttons with gradient background, subtle glow on hover. Outline buttons on images must have backdrop-blur background
**Cards**: Lift on hover (translate-y-1), glow intensifies
**Scroll Reveals**: Subtle fade-in for sections (no complex animations)
**Stats Counters**: Animated count-up on viewport entry

---

## Section Structure (7 sections)

1. Hero - Immersive full-screen with background image
2. Stats Bar - Quick metrics (users, workouts, satisfaction)
3. Features Grid - Three main features with icons
4. Benefits - Alternating layout with screenshots
5. Gamification - Community and competition showcase
6. Social Proof - Testimonials + user stats
7. Final CTA - App download focus

**Vertical Rhythm**: Consistent py-20 md:py-32 spacing between sections, tighter spacing (py-12) for related content blocks