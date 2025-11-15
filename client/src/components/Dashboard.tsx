import React from 'react';
import { Module, TeamMember } from '../types';
import './Dashboard.css';

interface DashboardProps {
  modules: Module[];
  totalCost: number;
  teamMembers: TeamMember[];
}

const Dashboard: React.FC<DashboardProps> = ({ modules, totalCost, teamMembers }) => {
  const completedModules = modules.filter(m => m.status === 'completed').length;
  const inProgressModules = modules.filter(m => m.status === 'in_progress').length;
  const averageProgress = modules.length > 0
    ? Math.round(modules.reduce((sum, m) => sum + m.progress, 0) / modules.length)
    : 0;

  const projectManager = teamMembers.find(m => m.role === 'project_manager');
  const engineers = teamMembers.filter(m => m.role === 'engineer');

  return (
    <div className="dashboard">
      <h2>Project Overview</h2>
      
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{modules.length}</div>
          <div className="stat-label">Total Modules</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-value">{completedModules}</div>
          <div className="stat-label">Completed</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-value">{inProgressModules}</div>
          <div className="stat-label">In Progress</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-value">{averageProgress}%</div>
          <div className="stat-label">Avg Progress</div>
        </div>
      </div>

      <div className="overview-section">
        <h3>Total Project Cost</h3>
        <div className="cost-display">
          ${totalCost.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </div>
      </div>

      <div className="overview-section">
        <h3>Project Team</h3>
        {projectManager && (
          <div className="team-info">
            <strong>Project Manager:</strong> {projectManager.name}
            {projectManager.email && <span className="email"> ({projectManager.email})</span>}
          </div>
        )}
        {engineers.length > 0 && (
          <div className="team-info">
            <strong>Engineers ({engineers.length}):</strong>
            <ul>
              {engineers.map(engineer => (
                <li key={engineer.id}>
                  {engineer.name}
                  {engineer.email && <span className="email"> - {engineer.email}</span>}
                </li>
              ))}
            </ul>
          </div>
        )}
        {teamMembers.length === 0 && (
          <p className="no-data">No team members assigned yet</p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;

