# FiveM Police Data Terminal

A modular police data terminal UI for FiveM, built with React + TypeScript and Shadcn UI.

## Features

### 🎯 Core Modules
- **Sidebar Module**: Navigation with menu items, theme toggle, and settings
- **Profile Module**: User info display with name, rank, and avatar
- **Content Module**: Tab-based content area with dynamic panels

### 📊 Dashboard Components

#### 1. Statistics Cards
- 3 dynamic graphs showing last 7 days data
- Real-time trend indicators
- Uses Recharts for visualization

#### 2. Chat Section
- Green bubbles for other users
- Blue bubbles for current user
- Plus icon with selector (File, Photos, People)
- Real-time messaging interface

#### 3. Announcements
- Priority-based color coding:
  - **High**: Red (bg-red-50, border-red-300)
  - **Medium**: Yellow (bg-yellow-50, border-yellow-300)
  - **Low**: Green (bg-green-50, border-green-300)
- Add button (visible only to rank ≥ 3)
- "See All" button with popup
- Filtering and search functionality
- Expandable announcement details

#### 4. Latest Alerts
- Shows last 2 alerts
- Dynamic alert types with varying data
- Team assignment indicator (blue header)
- Vehicle information badges
- GPS navigation button
- Code and priority display

### 🔐 Rank System
- Default user rank: 3
- Minimum rank for adding announcements: 3
- Rank levels: 0, 1, 2, 3

### 📱 Responsive Design
- Default dimensions: 1210x834px
- Optimized for tablet bezel

## Tech Stack
- **React** with TypeScript
- **Shadcn UI** components
- **Recharts** for graphs
- **Lucide React** for icons
- **Tailwind CSS** for styling

## Component Structure
```
App.tsx                 # Main app with tab management
├── Sidebar.tsx        # Navigation sidebar
├── Profile.tsx        # User profile display
├── TabBar.tsx         # Tab management UI
└── Dashboard.tsx      # Main dashboard
    ├── StatCards.tsx      # Statistics with graphs
    ├── Chat.tsx           # Chat interface
    ├── Announcements.tsx  # Announcements management
    └── LatestAlerts.tsx   # Alert notifications
```

## Alert Data Structure
```typescript
interface Alert {
  message: string;
  codeName: string;
  code?: string;
  icon?: string;
  priority: number;
  coords?: string;
  street?: string;
  vehicle?: {
    name?: string;
    plate?: string;
    color?: string;
    class?: string;
  };
  suspect?: {
    gender?: string;
    description?: string;
  };
  assignedTeam?: string;
  jobs: string[];
}
```

## Usage

The terminal supports:
- Opening multiple panels as tabs
- Closing tabs (except the main dashboard)
- Theme switching (light/dark)
- Dynamic content based on user rank
- Real-time updates for alerts and chat

## Customization

All components are modular and can be easily customized:
- Modify colors in `tailwind.config.js`
- Update data structures in respective components
- Add new menu items in `Sidebar.tsx`
- Extend alert types in `LatestAlerts.tsx`
