# FitLovers Marketing Landing Page

## Overview

FitLovers is a high-energy fitness application landing page built with a modern React stack. The project features a dark-themed marketing website designed to showcase a fitness app with AI coaching, gamification, and social features. The design draws inspiration from Peloton's community focus, Nike Training Club's bold visual hierarchy, and Strava's gamification elements, presenting a bold, energetic brand identity centered around electric purple and vibrant accent colors.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- **Framework**: React 18+ with TypeScript
- **Build Tool**: Vite for fast development and optimized production builds
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state management
- **UI Framework**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens for dark mode theme

**Component Structure:**
- Follows atomic design principles with reusable UI components in `client/src/components/ui/`
- Custom hooks for scroll animations (`use-scroll-animation.ts`) and responsive behavior (`use-mobile.tsx`)
- Page components in `client/src/pages/` with main landing page at `home.tsx`
- Animation components like `AnimatedSection` for scroll-triggered effects

**Design System:**
- Dark mode foundation with electric purple primary color (HSL: 280 85% 60%)
- Accent colors: vibrant teal for success (160 85% 50%) and electric pink for high energy (340 85% 55%)
- Typography: Space Grotesk for headlines, Inter for body text
- Comprehensive design guidelines documented in `design_guidelines.md`
- Custom CSS variables in `client/src/index.css` for theme customization

### Backend Architecture

**Server Framework:**
- Express.js with TypeScript for API server
- HTTP server creation using Node's native `http` module
- Middleware for JSON parsing, URL encoding, and request logging

**Development Setup:**
- Vite dev server integration in development mode
- Server-side rendering setup for production builds
- Custom logging middleware for API request tracking
- Error handling with runtime error overlay in development

**Storage Layer:**
- In-memory storage implementation (`MemStorage` class) for development
- Interface-based storage design (`IStorage`) allowing easy swap to database
- User management with UUID-based IDs
- Designed to support future database integration

### Data Storage

**Database Configuration:**
- Drizzle ORM configured for PostgreSQL
- Schema definition in `shared/schema.ts` with users table
- Migration system configured to output to `./migrations` directory
- Zod integration for runtime validation via `drizzle-zod`
- Uses `@neondatabase/serverless` for serverless PostgreSQL connection

**Data Models:**
- User model with id (UUID), username (unique), and password fields
- Type-safe schema using Drizzle's type inference
- Insert schemas generated with Zod for validation

### Authentication and Authorization

Currently minimal authentication infrastructure:
- User schema supports username/password authentication
- Storage interface includes user lookup methods (`getUserByUsername`, `createUser`)
- Session management placeholder via `connect-pg-simple` dependency
- No active authentication routes implemented yet

### External Dependencies

**UI Component Libraries:**
- Radix UI primitives for accessible, unstyled components (accordion, dialog, dropdown, etc.)
- Embla Carousel for carousel functionality
- CMDK for command palette interface
- React Icons for icon system

**Development Tools:**
- ESBuild for server-side bundling
- Replit-specific plugins for development environment
- PostCSS with Autoprefixer for CSS processing

**Third-Party Services:**
- Google Fonts integration (Space Grotesk, Inter, Architects Daughter, DM Sans, Fira Code, Geist Mono)
- Asset storage in `attached_assets/generated_images/` for hero backgrounds and mockups

**Utilities:**
- `date-fns` for date manipulation
- `clsx` and `tailwind-merge` for conditional class management
- `class-variance-authority` for component variant management
- `nanoid` for ID generation