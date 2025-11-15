import React, { useState, useEffect } from 'react';
import './App.css';
import Dashboard from './components/Dashboard';
import ModulesList from './components/ModulesList';
import CostTracker from './components/CostTracker';
import CalendarView from './components/CalendarView';
import TeamMembers from './components/TeamMembers';
import AIPrompt from './components/AIPrompt';
import { Project, Module, TeamMember, ScheduleEntry, Cost } from './types';
import axios from 'axios';
import {
  mockProject,
  mockModules,
  mockTeamMembers,
  mockSchedule,
  mockCosts,
  mockTotalCost
} from './mockData';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
const USE_MOCK_DATA = process.env.REACT_APP_USE_MOCK_DATA === 'true' || false;

function App() {
  const [project, setProject] = useState<Project | null>(null);
  const [modules, setModules] = useState<Module[]>([]);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [schedule, setSchedule] = useState<ScheduleEntry[]>([]);
  const [costs, setCosts] = useState<Cost[]>([]);
  const [totalCost, setTotalCost] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const [usingMockData, setUsingMockData] = useState(false);

  // Initialize with a default project or create one
  useEffect(() => {
    if (USE_MOCK_DATA) {
      loadMockData();
    } else {
      initializeProject();
    }
  }, []);

  const loadMockData = () => {
    setProject(mockProject);
    setModules(mockModules);
    setTeamMembers(mockTeamMembers);
    setSchedule(mockSchedule);
    setCosts(mockCosts);
    setTotalCost(mockTotalCost);
    setUsingMockData(true);
    setLoading(false);
  };

  const initializeProject = async () => {
    try {
      const projectsRes = await axios.get(`${API_BASE_URL}/projects`);
      let currentProject = projectsRes.data[0];

      if (!currentProject) {
        // Create a default project
        const newProjectRes = await axios.post(`${API_BASE_URL}/projects`, {
          name: 'My Software Project',
          description: 'Software development project'
        });
        currentProject = newProjectRes.data;
      }

      setProject(currentProject);
      await loadProjectData(currentProject.id);
    } catch (error) {
      console.error('Error initializing project:', error);
      // Fallback to mock data if API fails
      console.log('Falling back to mock data...');
      loadMockData();
    } finally {
      setLoading(false);
    }
  };

  const loadProjectData = async (projectId: string) => {
    try {
      const [modulesRes, teamRes, scheduleRes, costsRes] = await Promise.all([
        axios.get(`${API_BASE_URL}/projects/${projectId}/modules`),
        axios.get(`${API_BASE_URL}/projects/${projectId}/team`),
        axios.get(`${API_BASE_URL}/projects/${projectId}/schedule`),
        axios.get(`${API_BASE_URL}/projects/${projectId}/costs`)
      ]);

      setModules(modulesRes.data);
      setTeamMembers(teamRes.data);
      setSchedule(scheduleRes.data);
      setCosts(costsRes.data.costs || []);
      setTotalCost(costsRes.data.total || 0);
    } catch (error) {
      console.error('Error loading project data:', error);
    }
  };

  const handleModulesGenerated = async (generatedModules: any[]) => {
    if (!project) return;

    if (usingMockData) {
      // For mock data, just add to local state
      const newModules: Module[] = generatedModules.map((module, index) => ({
        id: `module-${Date.now()}-${index}`,
        projectId: project.id,
        name: module.name,
        description: module.description,
        status: 'pending' as const,
        progress: 0,
        createdAt: new Date().toISOString()
      }));
      setModules([...modules, ...newModules]);
    } else {
      try {
        const newModules = await Promise.all(
          generatedModules.map(module =>
            axios.post(`${API_BASE_URL}/modules`, {
              projectId: project.id,
              name: module.name,
              description: module.description,
              status: 'pending',
              progress: 0
            })
          )
        );

        const moduleData = newModules.map(res => res.data);
        setModules([...modules, ...moduleData]);
      } catch (error) {
        console.error('Error creating modules:', error);
      }
    }
  };

  const handleModuleUpdate = async (moduleId: string, updates: Partial<Module>) => {
    if (usingMockData) {
      // For mock data, just update local state
      setModules(modules.map(m => m.id === moduleId ? { ...m, ...updates } : m));
    } else {
      try {
        await axios.put(`${API_BASE_URL}/modules/${moduleId}`, updates);
        setModules(modules.map(m => m.id === moduleId ? { ...m, ...updates } : m));
      } catch (error) {
        console.error('Error updating module:', error);
      }
    }
  };

  const handleAddModule = async (moduleData: { name: string; description: string; estimatedHours?: number }) => {
    if (!project) return;

    if (usingMockData) {
      // For mock data, just add to local state
      const newModule: Module = {
        id: `module-${Date.now()}`,
        projectId: project.id,
        name: moduleData.name,
        description: moduleData.description,
        status: 'pending',
        progress: 0,
        estimatedHours: moduleData.estimatedHours,
        actualHours: 0,
        createdAt: new Date().toISOString()
      };
      setModules([...modules, newModule]);
    } else {
      try {
        const response = await axios.post(`${API_BASE_URL}/modules`, {
          projectId: project.id,
          name: moduleData.name,
          description: moduleData.description,
          status: 'pending',
          progress: 0,
          estimatedHours: moduleData.estimatedHours || 0
        });
        setModules([...modules, response.data]);
      } catch (error) {
        console.error('Error creating module:', error);
        alert('Failed to add module. Please try again.');
      }
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (!project) {
    return <div className="loading">No project found</div>;
  }

  return (
    <div className="App">
      <header className="app-header">
        <h1>SBT Tools</h1>
        <p className="project-name">{project.name}</p>
        {usingMockData && (
          <div className="mock-data-badge">
            📊 Using Test Data - Start backend server to save changes
          </div>
        )}
      </header>

      <main className="app-main">
        <div className="dashboard-grid">
          <div className="dashboard-section">
            <Dashboard 
              modules={modules}
              totalCost={totalCost}
              teamMembers={teamMembers}
            />
          </div>

          <div className="dashboard-section">
            <ModulesList 
              modules={modules}
              onUpdateModule={handleModuleUpdate}
              onAddModule={handleAddModule}
              usingMockData={usingMockData}
            />
          </div>

          <div className="dashboard-section">
            <CostTracker 
              costs={costs}
              totalCost={totalCost}
              projectId={project.id}
              onCostAdded={usingMockData ? () => {} : () => loadProjectData(project.id)}
              usingMockData={usingMockData}
            />
          </div>

          <div className="dashboard-section">
            <CalendarView 
              schedule={schedule}
              modules={modules}
              teamMembers={teamMembers}
              projectId={project.id}
              onScheduleAdded={usingMockData ? () => {} : () => loadProjectData(project.id)}
              usingMockData={usingMockData}
            />
          </div>

          <div className="dashboard-section">
            <TeamMembers 
              teamMembers={teamMembers}
              projectId={project.id}
              onMemberAdded={usingMockData ? () => {} : () => loadProjectData(project.id)}
              usingMockData={usingMockData}
            />
          </div>

          <div className="dashboard-section">
            <AIPrompt 
              projectId={project.id}
              onModulesGenerated={handleModulesGenerated}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;

