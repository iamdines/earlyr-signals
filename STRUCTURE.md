# EARLYR SIGNALS - Project Structure

## Overview
Complete Next.js 14 MVP for a brand intelligence platform tracking emerging youth trends. Dark mode first design with premium minimal aesthetic.

## Project Setup
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Components**: Custom components (no shadcn/ui dependency in final build)
- **State**: Client-side with React hooks
- **Data**: Mock data only (no database)

## Directory Structure

```
earlyr-signals/
├── app/                          # Next.js App Router pages
│   ├── layout.tsx               # Root layout with Sidebar
│   ├── page.tsx                 # Dashboard page
│   ├── globals.css              # Global styles
│   ├── signals/                 # Signals management
│   │   ├── page.tsx            # Signals database table
│   │   └── new/                # Add signal form
│   │       └── page.tsx
│   ├── projects/               # Project management
│   │   ├── page.tsx           # Projects grid
│   │   └── [id]/              # Project detail page
│   │       └── page.tsx
│   ├── feedback/               # Feedback forms
│   │   ├── page.tsx           # Public feedback form
│   │   └── responses/         # Admin feedback view
│   │       └── page.tsx
│   ├── reports/               # Reports & analytics
│   │   └── page.tsx
│   └── admin/                 # Admin controls
│       ├── page.tsx          # Admin dashboard
│       ├── signals/          # Manage signals
│       │   └── page.tsx
│       ├── brands/           # Manage brands
│       │   └── page.tsx
│       └── projects/         # Manage projects
│           └── page.tsx
├── components/               # Reusable React components
│   ├── Sidebar.tsx          # Navigation sidebar
│   ├── PageHeader.tsx       # Page title component
│   ├── SignalCard.tsx       # Signal display card
│   ├── ProjectCard.tsx      # Project display card
│   ├── StatCard.tsx         # Statistics card
│   ├── TrendStageBadge.tsx  # Badge for trend stages
│   ├── SentimentBadge.tsx   # Badge for sentiment
│   └── PlatformIcon.tsx     # Platform icons
├── lib/
│   ├── mock-data.ts         # Complete mock data (22 signals, 5 brands, 6 projects, 11 feedback)
│   └── utils.ts             # Utility functions
├── package.json             # Dependencies
├── tsconfig.json            # TypeScript config
├── tailwind.config.ts       # Tailwind theme configuration
├── next.config.js           # Next.js configuration
├── postcss.config.js        # PostCSS configuration
├── .eslintrc.json           # ESLint configuration
└── .gitignore              # Git ignore rules
```

## Pages Built

### Public Pages
1. **Dashboard** (`/`) - Main overview with stats, trending signals, and insights
2. **Signals** (`/signals`) - Full database with filtering and search
3. **Add Signal** (`/signals/new`) - Form to add new trends
4. **Projects** (`/projects`) - Grid view of brand intelligence projects
5. **Project Detail** (`/projects/[id]`) - Detailed project report with insights
6. **Feedback** (`/feedback`) - Public feedback form
7. **Reports** (`/reports`) - Analytics and trend reports

### Admin Pages
8. **Admin Dashboard** (`/admin`) - System overview and health
9. **Manage Signals** (`/admin/signals`) - Signal database admin
10. **Manage Brands** (`/admin/brands`) - Brand profile management
11. **Manage Projects** (`/admin/projects`) - Project oversight
12. **Feedback Responses** (`/feedback/responses`) - Admin feedback view

## Key Features

### Mock Data
- **22 Signals**: Realistic trend data with all required fields
  - Title, platform (TikTok, Instagram, Reddit, etc.)
  - Category (Fashion, Music, Beauty, Food, Tech, Sport, Culture, Art)
  - Trend stage (emerging, growing, peaking, fading)
  - Relevance & confidence scores (0-100)
  - Sentiment breakdown
  - Tags and notes

- **5 Brands**: Adidas, Kylie Cosmetics, Universal Music Group, Nike, Depop
- **6 Projects**: Active, draft, and completed brand intelligence projects
- **11 Feedback Responses**: User ratings and emotional reactions

### UI Components
- Trend stage badges (color-coded by stage)
- Sentiment badges (positive, neutral, negative, mixed)
- Platform icons (emoji-based)
- Statistics cards with trend indicators
- Signal cards (compact and expanded views)
- Project cards with status badges
- Data tables with hover states
- Modal forms for creating projects
- Filter dropdowns and search

### Design System
- **Colors**: Dark background (#0a0a0a), cards (#111111), borders (#222222), accent (#E8FF00)
- **Typography**: Light font-weight for body, bold for headings
- **Spacing**: Consistent padding (6, 8, 12, 24px)
- **Rounded corners**: lg on cards, full on badges
- **Transitions**: Smooth color changes on interaction

## Navigation
Left sidebar with main navigation:
- Dashboard
- Signals
- Add Signal
- Projects
- Reports
- Feedback
- Admin

Active page highlighted with electric yellow accent.

## How to Run

```bash
# Install dependencies
npm install

# Development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

The app runs on `http://localhost:3000` and requires no external API calls or database. All data is self-contained in mock-data.ts.

## Responsive Design
- Sidebar fixed at 240px width
- Main content area with 8px padding
- Grid layouts responsive (3-col on desktop, 2-col on tablet, 1-col on mobile)
- Tables scroll horizontally on small screens

## Browser Compatibility
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Requires JavaScript enabled
- Uses modern CSS (Grid, Flexbox)
- Custom scrollbar styling

## Future Enhancements
This MVP can be extended with:
- Real database integration (Supabase, Firebase, etc.)
- User authentication
- Data export/PDF generation
- Real-time updates
- Image upload for signals
- API integration for trend scraping
- Advanced analytics
- Team collaboration features

## Notes
- All forms are functional UI (submit handlers update local state)
- Edit/delete buttons are non-functional placeholders
- Export PDF button is placeholder
- Data persists only in session (no storage)
- Perfect for offline demo and prototyping
