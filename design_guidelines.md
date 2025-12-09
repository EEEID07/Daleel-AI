# Daleel Landing Page Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from premium tech/consulting aesthetics (Palantir, Linear, Stripe) combined with high-end consulting (McKinsey) to create a "Futuristic but Professional" dark-mode experience for MENA's first GEO agency.

## Design System

### Color Palette
- **Primary Background**: Deep slate/charcoal (bg-slate-950)
- **Text Primary**: Crisp white (text-slate-50)
- **Accent 1**: Electric Emerald (text-emerald-400, bg-emerald-400) - represents tech/growth
- **Accent 2**: Metallic Gold (border-yellow-500) - represents wealth/premium positioning
- **Dimmed Elements**: Grey tones for de-emphasized content (Traditional SEO comparison)

### Typography
- **English**: Inter (Google Fonts) - clean, modern, professional
- **Arabic**: Cairo (Google Fonts) - for bilingual support
- **Logo**: Bold, tracking-wide treatment for "DALEEL"
- **Hierarchy**: Large, impactful headlines for hero; clear hierarchy throughout

### Layout System
- **Spacing**: Tailwind units of 4, 6, 8, 12, 16, 20 for consistent rhythm
- **Container**: Max-width constrained content with generous padding
- **Sections**: Clear vertical separation with consistent py-20/py-24 spacing

## Component Library

### Navigation Bar
- Fixed/sticky top navigation with dark background
- Logo (text-based): "DALEEL" in bold, wide tracking
- Navigation links: Services, Our Tech, The Audit
- CTA Button: "Check Your Hallucination Score" (outline style with emerald border)

### Hero Section
- **Layout**: Full viewport height with centered content
- **Headline**: "Don't Let AI Hallucinate Your Brand" (large, bold)
- **Subheadline**: "The first Generative Engine Optimization (GEO) agency in MENA. We bridge the gap between Arabic Brands and Large Language Models."
- **Primary CTA**: "Get the Reality Check" (solid emerald background)
- **Background**: Animated knowledge graph visualization with connecting nodes (use Framer Motion for subtle, continuous animation)
- **Visual Treatment**: Abstract geometric shapes representing network connections, semi-transparent with emerald glow effects

### Comparison Section
- **Layout**: Two-column grid (side-by-side cards)
- **Left Card** (Traditional SEO):
  - Dimmed/grey appearance (bg-slate-900/50)
  - Title: "Traditional SEO"
  - Content: "Optimizes Keywords (Strings). You rank on a list. Old Technology."
  - Visual treatment: Muted, lower opacity
- **Right Card** (Daleel Entity Optimization):
  - Highlighted with emerald border (border-emerald-400)
  - Subtle glow effect
  - Title: "Daleel Entity Optimization"
  - Content: "Optimizes Entities (Things). You are the Answer. Knowledge Graph Technology."
  - Visual treatment: Vibrant, elevated

### Services Grid (Bento Box Style)
- **Layout**: Three-card grid layout (responsive: 1 column mobile, 3 columns desktop)
- **Card 1 - The Audit**:
  - Title: "The Audit"
  - Description: "We stress-test your brand on GPT-4, Gemini, and Claude to find errors."
  - Icon from Lucide React
- **Card 2 - Arabic Entity Engineering**:
  - Title: "Arabic Entity Engineering"
  - Description: "Schema markup and knowledge graphing optimized for Gulf & Egyptian dialects."
  - Icon from Lucide React
- **Card 3 - Reputation Shield**:
  - Title: "Reputation Shield"
  - Description: "Real-time monitoring of AI sentiment."
  - Icon from Lucide React
- **Card Styling**: Dark cards (bg-slate-900) with subtle borders, hover effects that add emerald glow

### Footer
- Simple, clean layout
- Copyright: "© 2025 Daleel. Riyadh • Dubai"
- Dark background consistent with overall theme

## Animations & Interactions
- **Hero Background**: Continuous subtle animation of connecting nodes (Framer Motion)
- **Scroll Animations**: Smooth fade-in and slide-up effects as sections enter viewport
- **Card Hovers**: Subtle lift and glow effects on service cards
- **Button States**: Smooth transitions on hover/active states
- **Knowledge Graph**: Gentle pulsing/flowing animation of network connections

## Visual Elements
- **Abstract Geometric Shapes**: Node and network patterns representing knowledge graphs
- **Glow Effects**: Emerald glow on highlighted elements (comparison card, CTAs)
- **Network Visualization**: Connecting lines and nodes in hero section background
- **Borders**: Strategic use of emerald and gold borders for emphasis

## Images
No hero images required. The hero section uses an **animated abstract background** of connecting nodes and network patterns (knowledge graph visualization) created with CSS/SVG and animated with Framer Motion. This maintains the futuristic tech aesthetic without photographic imagery.

## Key Design Principles
1. **Premium Positioning**: High-end consulting aesthetic with tech edge
2. **Dark Mode Excellence**: Deep backgrounds with high contrast text for modern feel
3. **Subtle Animation**: Continuous but non-distracting motion that adds sophistication
4. **Clear Hierarchy**: Bold headlines, clear CTAs, obvious information architecture
5. **MENA Context**: Bilingual support, regional references (Riyadh • Dubai)
6. **Technology Focus**: Visual metaphors for AI, knowledge graphs, and entity optimization