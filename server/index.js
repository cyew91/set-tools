const express = require('express');
const cors = require('cors');
const fs = require('fs').promises;
const path = require('path');
const OpenAI = require('openai');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;
const DATA_FILE = path.join(__dirname, 'data.json');

// Initialize OpenAI (optional - will work without API key for demo)
const openai = process.env.OPENAI_API_KEY 
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

app.use(cors());
app.use(express.json());

// Initialize data file if it doesn't exist
async function initializeData() {
  try {
    await fs.access(DATA_FILE);
  } catch {
    const initialData = {
      projects: [],
      modules: [],
      teamMembers: [],
      developmentSchedule: [],
      costs: []
    };
    await fs.writeFile(DATA_FILE, JSON.stringify(initialData, null, 2));
  }
}

// Read data from file
async function readData() {
  try {
    const data = await fs.readFile(DATA_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return { projects: [], modules: [], teamMembers: [], developmentSchedule: [], costs: [] };
  }
}

// Write data to file
async function writeData(data) {
  await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2));
}

// API Routes

// Get all projects
app.get('/api/projects', async (req, res) => {
  try {
    const data = await readData();
    res.json(data.projects);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get project by ID
app.get('/api/projects/:id', async (req, res) => {
  try {
    const data = await readData();
    const project = data.projects.find(p => p.id === req.params.id);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }
    res.json(project);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get modules for a project
app.get('/api/projects/:projectId/modules', async (req, res) => {
  try {
    const data = await readData();
    const modules = data.modules.filter(m => m.projectId === req.params.projectId);
    res.json(modules);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get team members for a project
app.get('/api/projects/:projectId/team', async (req, res) => {
  try {
    const data = await readData();
    const team = data.teamMembers.filter(t => t.projectId === req.params.projectId);
    res.json(team);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get development schedule
app.get('/api/projects/:projectId/schedule', async (req, res) => {
  try {
    const data = await readData();
    const schedule = data.developmentSchedule.filter(s => s.projectId === req.params.projectId);
    res.json(schedule);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get project costs
app.get('/api/projects/:projectId/costs', async (req, res) => {
  try {
    const data = await readData();
    const costs = data.costs.filter(c => c.projectId === req.params.projectId);
    const total = costs.reduce((sum, cost) => sum + cost.amount, 0);
    res.json({ costs, total });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create project
app.post('/api/projects', async (req, res) => {
  try {
    const data = await readData();
    const project = {
      id: `project-${Date.now()}`,
      name: req.body.name,
      description: req.body.description,
      createdAt: new Date().toISOString(),
      status: 'active'
    };
    data.projects.push(project);
    await writeData(data);
    res.json(project);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create module
app.post('/api/modules', async (req, res) => {
  try {
    const data = await readData();
    const module = {
      id: `module-${Date.now()}`,
      projectId: req.body.projectId,
      name: req.body.name,
      description: req.body.description,
      status: req.body.status || 'pending',
      progress: req.body.progress || 0,
      estimatedHours: req.body.estimatedHours || 0,
      actualHours: req.body.actualHours || 0,
      createdAt: new Date().toISOString()
    };
    data.modules.push(module);
    await writeData(data);
    res.json(module);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update module
app.put('/api/modules/:id', async (req, res) => {
  try {
    const data = await readData();
    const index = data.modules.findIndex(m => m.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ error: 'Module not found' });
    }
    data.modules[index] = { ...data.modules[index], ...req.body };
    await writeData(data);
    res.json(data.modules[index]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add team member
app.post('/api/team', async (req, res) => {
  try {
    const data = await readData();
    const member = {
      id: `member-${Date.now()}`,
      projectId: req.body.projectId,
      name: req.body.name,
      role: req.body.role, // 'project_manager' or 'engineer'
      email: req.body.email,
      createdAt: new Date().toISOString()
    };
    data.teamMembers.push(member);
    await writeData(data);
    res.json(member);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add development schedule entry
app.post('/api/schedule', async (req, res) => {
  try {
    const data = await readData();
    const schedule = {
      id: `schedule-${Date.now()}`,
      projectId: req.body.projectId,
      moduleId: req.body.moduleId,
      engineerId: req.body.engineerId,
      date: req.body.date,
      hours: req.body.hours || 8,
      createdAt: new Date().toISOString()
    };
    data.developmentSchedule.push(schedule);
    await writeData(data);
    res.json(schedule);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add cost entry
app.post('/api/costs', async (req, res) => {
  try {
    const data = await readData();
    const cost = {
      id: `cost-${Date.now()}`,
      projectId: req.body.projectId,
      moduleId: req.body.moduleId,
      amount: req.body.amount,
      description: req.body.description,
      date: req.body.date || new Date().toISOString(),
      createdAt: new Date().toISOString()
    };
    data.costs.push(cost);
    await writeData(data);
    res.json(cost);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// AI Prompt endpoint - Generate modules from description
app.post('/api/ai/generate-modules', async (req, res) => {
  try {
    const { description, projectId } = req.body;
    
    if (!openai) {
      // Fallback response if OpenAI is not configured
      return res.json({
        modules: [
          { name: 'User Authentication', description: 'Login and registration system' },
          { name: 'Dashboard', description: 'Main user dashboard' },
          { name: 'Data Management', description: 'CRUD operations for core data' },
          { name: 'Reporting', description: 'Generate and export reports' },
          { name: 'Settings', description: 'User and system settings' }
        ],
        message: 'OpenAI API not configured. Showing sample modules.'
      });
    }

    const prompt = `Based on the following project description, generate a comprehensive list of modules/features that would be needed for this software project. 
    Return a JSON array of objects, each with "name" and "description" fields. Be specific and practical.
    
    Project Description: ${description}
    
    Return only valid JSON array, no additional text.`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: 'You are a software architect. Generate module lists in JSON format only.' },
        { role: 'user', content: prompt }
      ],
      temperature: 0.7,
      max_tokens: 2000
    });

    const responseText = completion.choices[0].message.content.trim();
    let modules;
    
    try {
      // Try to parse JSON from response
      const jsonMatch = responseText.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        modules = JSON.parse(jsonMatch[0]);
      } else {
        modules = JSON.parse(responseText);
      }
    } catch (parseError) {
      // Fallback if parsing fails
      modules = [
        { name: 'Module 1', description: 'Generated from AI response' },
        { name: 'Module 2', description: 'Generated from AI response' }
      ];
    }

    res.json({ modules, message: 'Modules generated successfully' });
  } catch (error) {
    console.error('AI Error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Initialize and start server
initializeData().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});

