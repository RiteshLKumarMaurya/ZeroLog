# Project Structure

This document outlines the organized file structure of the ZeroLog Dashboard project.

## Directory Structure

```
src/
├── components/
│   ├── Dashboard/
│   │   ├── index.js                 # Export barrel for dashboard components
│   │   ├── DashboardStats.jsx       # Statistics cards section
│   │   ├── MarketOverview.jsx       # Market cards grid
│   │   └── ChartSection.jsx         # Chart visualization with info
│   ├── Navbar.jsx
│   ├── Sidebar.jsx
│   ├── StatCard.jsx
│   ├── QuickroPanel.jsx
│   ├── AIInsightsPanel.jsx
│   ├── ChartModal.jsx
│   ├── StockGraph.jsx
│   └── ... (other components)
│
├── pages/
│   ├── Dashboard.jsx                # Main dashboard page (refactored to use components)
│   └── ... (other pages)
│
├── data/
│   └── markets.js                   # Market data and stat cards data
│
├── constants/
│   └── insights.js                  # AI Insights data
│
├── styles/
│   ├── Dashboard.css
│   ├── StatCard.css
│   ├── Navbar.css
│   ├── Sidebar.css
│   ├── AIInsightsPanel.css
│   └── ... (other styles)
│
├── App.jsx
├── App.css
└── main.jsx
```

## Component Organization

### Dashboard Components (`src/components/Dashboard/`)

1. **DashboardStats.jsx**
   - Renders the statistics cards row
   - Uses data from `src/data/markets.js`

2. **MarketOverview.jsx**
   - Displays market cards grid
   - Handles market card selection

3. **ChartSection.jsx**
   - Shows the main chart visualization
   - Displays chart info and details
   - Manages expanded info state

### Data Organization

#### `src/data/markets.js`
- `marketData[]`: Array of market objects with chart data
- `statCardsData[]`: Array of statistics card configurations

#### `src/constants/insights.js`
- `aiInsights[]`: Array of AI insight objects

## Benefits of This Structure

✅ **Separation of Concerns**: Each component has a single responsibility
✅ **Reusability**: Components can be easily imported and reused
✅ **Maintainability**: Data is centralized and easy to update
✅ **Scalability**: Easy to add new features and components
✅ **Clean Imports**: Barrel exports in index.js for cleaner imports

## Import Examples

### Before (Old Structure)
```jsx
import StatCard from '../components/StatCard';
// Scattered data throughout components
```

### After (New Structure)
```jsx
import { DashboardStats, MarketOverview, ChartSection } from '../components/Dashboard';
import { marketData } from '../data/markets';
import { aiInsights } from '../constants/insights';
```

## Future Improvements

- Create `src/hooks/` for custom React hooks
- Create `src/utils/` for utility functions
- Add `src/services/` for API calls
- Create `src/contexts/` for global state management
