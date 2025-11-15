# Quick Start - Frontend Only (With Test Data)

To view the layout with test data without starting the backend:

## Steps

1. **Navigate to client directory:**
   ```bash
   cd client
   ```

2. **Install dependencies (if not already done):**
   ```bash
   npm install
   ```

3. **Start the frontend:**
   ```bash
   npm start
   ```

4. **Open your browser:**
   The app will automatically open at `http://localhost:3000`

## What You'll See

The application will load with **test data** including:
- ✅ 6 sample modules with different progress levels
- ✅ 4 team members (1 Project Manager, 3 Engineers)
- ✅ Development schedule entries for multiple dates
- ✅ Cost entries totaling $53,200
- ✅ Full dashboard with all features visible

## Features You Can Test

- **View all modules** with progress bars and status indicators
- **See project costs** and total spending
- **Browse calendar** in day/week view to see development schedule
- **View team members** organized by role
- **Try AI module generator** (will show sample modules without backend)
- **Update module progress** using sliders (changes won't persist without backend)

## Note

- Changes made in mock data mode won't be saved
- To save data, start the backend server (see main README.md)
- The app is configured to use mock data by default (see `App.tsx` line 21: `USE_MOCK_DATA = true`)

## Switch to Real API

To use the real backend API, change in `client/src/App.tsx`:
```typescript
const USE_MOCK_DATA = false; // Change to false
```

Then start both frontend and backend servers.

