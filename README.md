# EARLYR SIGNALS

A premium brand intelligence platform for tracking emerging youth trends, social conversations, creator signals, and consumer sentiment.

## Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open in browser
# http://localhost:3000
```

## Features

### Dashboard
Real-time overview with key metrics:
- Total signals tracked (22+)
- Emerging signal count
- Active projects count
- Average relevance score
- Trending signals feature cards
- Sentiment breakdown visualization
- Latest signals table with filters

### Signals Database
Complete trend tracking system:
- Search and filter by platform, category, trend stage, sentiment
- Expandable signal details with full metadata
- Relevance and confidence scores
- Tag system for organization
- Source URL tracking
- Strategic notes and analysis

### Projects
Brand intelligence tracking:
- Project cards with status (active, draft, completed)
- Brand association
- Linked signals count
- Project detail pages with:
  - Key signals section
  - Audience mood visualization
  - Strategic insights summary
  - Creative direction recommendations
  - Customer feedback integration

### Feedback System
Public feedback form with:
- 5-star rating system
- Written response field
- Emotional reaction selector (excited, neutral, bored, confused, inspired, sceptical)
- Share/buy intent questions
- Detailed reasoning field

Admin feedback dashboard showing all responses with metrics.

### Admin Tools
Complete management interface:
- Signal management (view, edit, delete)
- Brand profile management
- Project oversight
- System health monitoring
- Feedback response review

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI State**: React Hooks
- **Data**: Mock data (fully offline, no dependencies)

## Design

### Color Scheme
- Background: `#0a0a0a` (deep black)
- Cards: `#111111` (charcoal)
- Borders: `#222222` (dark grey)
- Accent: `#E8FF00` (electric yellow)
- Text: White/grey

### Typography
- Light weight for body text
- Bold headings with tight tracking
- Monospace for data displays
- System font stack for performance

### Components
- Sidebar navigation (fixed)
- Card-based layouts
- Responsive grids
- Badge system
- Data tables with hover states
- Modal forms
- Sentiment visualizations

## Mock Data

### Signals (22)
Realistic trend data including:
- "Quiet luxury athleisure" (peaking on Instagram)
- "Demure makeup revival" (emerging on TikTok)
- "Vintage sports jerseys" (growing on TikTok)
- "Y2K nostalgia revival" (peaking)
- "Sustainable luxury" (growing)
- And 17 more across all categories

### Brands (5)
- Adidas
- Kylie Cosmetics
- Universal Music Group
- Nike
- Depop

### Projects (6)
- Adidas SS27 Trainer Drop (active)
- Kylie Summer Palette 2026 (active)
- UMG Track Market Test (active)
- Nike Vintage Collaboration (draft)
- Depop Creator Partnership (completed)
- Adidas Women Wellness Line (draft)

### Feedback (11)
Real user responses with ratings, emotional reactions, and intent metrics.

## Pages

### Public
- `/` - Dashboard
- `/signals` - Signal database
- `/signals/new` - Add signal form
- `/projects` - Projects grid
- `/projects/[id]` - Project detail & report
- `/feedback` - Public feedback form
- `/reports` - Analytics & reports

### Admin
- `/admin` - Admin dashboard
- `/admin/signals` - Signal management
- `/admin/brands` - Brand management
- `/admin/projects` - Project management
- `/feedback/responses` - Feedback admin view

## Architecture

### File Organization
```
app/                    # Pages & routing
components/            # Reusable components
lib/
  ├── mock-data.ts     # All data
  └── utils.ts         # Helpers
```

### Component Types
1. **Page Components** - Full page views with state
2. **Layout** - Root layout with sidebar
3. **UI Components** - Badges, cards, headers
4. **Utility Components** - Navigation, icons

### State Management
- React hooks (useState, useMemo)
- Client-side only
- Form state in local component
- No global state needed for MVP

## Styling Approach

All styles use Tailwind CSS with custom colors defined in `tailwind.config.ts`:

```tsx
// Usage examples
<div className="bg-[#111111] border border-[#222222] rounded-lg">
<button className="bg-[#E8FF00] text-black font-bold">
<span className="text-[#E8FF00]">Accent text</span>
```

## Performance

- No external API calls (mock data only)
- Fully offline capable
- Minimal JavaScript
- Fast page loads
- Optimized images
- CSS utilities only

## Browser Support

- Chrome/Edge (latest 2)
- Firefox (latest 2)
- Safari (latest 2)
- Mobile browsers (responsive design)

## Notes

- All forms are functional and update local state
- Edit/delete buttons are UI placeholders
- Export PDF is placeholder
- Perfect for demos, prototyping, and user testing
- Can be easily extended with real data/API

## Development

### Adding a Signal
1. Go to `/signals/new`
2. Fill in form with all required fields
3. Submit to see in database (session only)

### Creating a Project
1. Go to `/projects`
2. Click "New Project"
3. Fill modal form
4. View in projects grid

### Viewing Feedback
1. Go to `/feedback` to submit
2. Go to `/feedback/responses` to view all

## Customization

### Colors
Edit `tailwind.config.ts` to change accent color, background, etc.

### Data
Edit `lib/mock-data.ts` to add/modify signals, brands, projects, feedback.

### Components
All components in `components/` can be customized independently.

### Pages
Each page is independent and can be modified without affecting others.

## License

MIT - Available for commercial and private use.
