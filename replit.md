# Daleel - Generative Engine Optimization Agency Landing Page

## Overview

Daleel is a landing page for MENA's first Generative Engine Optimization (GEO) agency. The application helps Arabic brands optimize their presence on Large Language Models (ChatGPT, Gemini, Mistral). This is a React-based marketing site with a clean, minimal, professional design inspired by Telepathic (itstelepathic.com), featuring dashboard mockups and alternating service layouts.

## Recent Changes (December 2024)

- **Redesigned to match Telepathic.com style**: Clean, minimal, professional aesthetic
- **New color theme**: Deep Ocean Blue (#0F4C81) header/footer, Soft Cloud Gray (#F5F7FA) background, Sunflower Yellow (#FFD166) CTAs
- **Hero section**: Single CTA ("Get a demo"), accent-colored headline, dashboard mockup visualization
- **Services section**: Alternating left/right layout for Diagnose, Optimize, Monitor features
- **Monitor feature**: Marked as "Coming Soon" with badge
- **Simplified navbar/footer**: Deep Ocean Blue with white text, minimal design

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript, bundled via Vite
- **Styling**: Tailwind CSS with CSS variables for theming, supporting both light and dark modes
- **UI Components**: shadcn/ui component library (New York style) built on Radix UI primitives
- **Animations**: Framer Motion for smooth scroll animations and micro-interactions
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state (currently minimal usage)
- **Icons**: Lucide React for consistent iconography

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **API Pattern**: RESTful endpoints prefixed with `/api`
- **Storage**: Abstracted storage interface (`IStorage`) with in-memory implementation (`MemStorage`) - easily swappable to database-backed storage
- **Database Schema**: Drizzle ORM with PostgreSQL dialect (schema defined but database optional for landing page)

### Design System
- **Theme**: Dark mode tech aesthetic with deep slate backgrounds, white text, teal/cyan gradients for accents
- **Typography**: Inter (English) and Cairo (Arabic) from Google Fonts
- **Color Palette**: Teal-500/Cyan-500 gradients for CTAs, muted foregrounds for secondary text
- **Layout**: Max-width constrained containers with generous padding, consistent vertical rhythm

### Build System
- **Development**: Vite dev server with HMR, served through Express middleware
- **Production**: Vite builds static assets to `dist/public`, esbuild bundles server to `dist/index.cjs`
- **Path Aliases**: `@/` maps to client/src, `@shared/` maps to shared directory

## External Dependencies

### Third-Party Services
- **Google Fonts**: Inter and Cairo font families loaded via CDN
- **No external APIs currently integrated**: CTAs show "Coming Soon" toast notifications

### Database
- **PostgreSQL**: Configured via `DATABASE_URL` environment variable
- **Drizzle ORM**: Schema defined in `shared/schema.ts` with user table
- **Session Storage**: connect-pg-simple available for session persistence

### Key NPM Packages
- **UI Primitives**: Full Radix UI component suite (dialog, dropdown, tabs, etc.)
- **Form Handling**: react-hook-form with zod validation via @hookform/resolvers
- **Charts**: Recharts (available but not currently used)
- **Carousel**: Embla Carousel React
- **Date Handling**: date-fns