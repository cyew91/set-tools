# SBT Tools - Software Development Service Management System

A comprehensive web system for managing software development projects, allowing clients to track modules, costs, development schedules, team members, and generate project modules using AI.

## Features

- **Module Management**: View all project modules with progress tracking
- **Cost Tracking**: Monitor total project spending and individual cost entries
- **Calendar View**: See which modules engineers are working on each day/week
- **Development Progress**: Track progress for all modules with visual indicators
- **Team Management**: View project managers and engineers assigned to the project
- **AI Module Generator**: Describe what you want to build, and AI generates a comprehensive module list

## Tech Stack

- **Frontend**: React 18 with TypeScript
- **Backend**: Node.js with Express
- **Database**: JSON file-based storage (easily upgradeable to SQL)
- **AI Integration**: OpenAI API (optional)

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install all dependencies:
```bash
npm run install-all
```

2. Set up environment variables (optional, for AI features):
```bash
cd server
cp .env.example .env
# Edit .env and add your OPENAI_API_KEY
```

3. Start the development servers:
```bash
npm run dev
```

This will start:
- Backend server on `http://localhost:5000`
- Frontend development server on `http://localhost:3000`

### Manual Setup

If you prefer to run servers separately:

**Backend:**
```bash
cd server
npm install
npm run dev
```

**Frontend:**
```bash
cd client
npm install
npm start
```

## Project Structure

```
sbt-tools/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── types.ts        # TypeScript types
│   │   └── App.tsx         # Main app component
│   └── package.json
├── server/                 # Express backend
│   ├── index.js           # Main server file
│   ├── data.json          # JSON database (auto-created)
│   └── package.json
└── package.json           # Root package.json
```

## API Endpoints

### Projects
- `GET /api/projects` - Get all projects
- `GET /api/projects/:id` - Get project by ID
- `POST /api/projects` - Create new project

### Modules
- `GET /api/projects/:projectId/modules` - Get modules for a project
- `POST /api/modules` - Create new module
- `PUT /api/modules/:id` - Update module

### Team
- `GET /api/projects/:projectId/team` - Get team members
- `POST /api/team` - Add team member

### Schedule
- `GET /api/projects/:projectId/schedule` - Get development schedule
- `POST /api/schedule` - Add schedule entry

### Costs
- `GET /api/projects/:projectId/costs` - Get project costs
- `POST /api/costs` - Add cost entry

### AI
- `POST /api/ai/generate-modules` - Generate modules from description

## Usage

1. **View Dashboard**: The main dashboard shows project overview, total cost, and team information
2. **Manage Modules**: Use the Modules section to view and update module progress
3. **Track Costs**: Add and view cost entries in the Cost Tracker
4. **Calendar View**: Switch between day and week views to see development schedule
5. **Team Management**: Add project managers and engineers to your project
6. **AI Module Generator**: Describe your project idea, and the AI will generate a module list

## Notes

- The system uses JSON file storage by default. For production, consider upgrading to a proper database (PostgreSQL, MongoDB, etc.)
- AI features require an OpenAI API key. Without it, the system will show sample modules
- All data is stored in `server/data.json`

## License

ISC

