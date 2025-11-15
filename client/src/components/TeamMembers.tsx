import React, { useState } from 'react';
import { TeamMember } from '../types';
import axios from 'axios';
import './TeamMembers.css';

const API_BASE_URL = 'http://localhost:5000/api';

interface TeamMembersProps {
  teamMembers: TeamMember[];
  projectId: string;
  onMemberAdded: () => void;
  usingMockData?: boolean;
}

const TeamMembers: React.FC<TeamMembersProps> = ({ teamMembers, projectId, onMemberAdded, usingMockData = false }) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    role: 'engineer' as 'project_manager' | 'engineer',
    email: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (usingMockData) {
      alert('Mock data mode: Changes are not persisted. Start the backend server to save data.');
      setFormData({ name: '', role: 'engineer', email: '' });
      setShowAddForm(false);
      return;
    }
    try {
      await axios.post(`${API_BASE_URL}/team`, {
        projectId,
        name: formData.name,
        role: formData.role,
        email: formData.email
      });
      setFormData({ name: '', role: 'engineer', email: '' });
      setShowAddForm(false);
      onMemberAdded();
    } catch (error) {
      console.error('Error adding team member:', error);
      alert('Failed to add team member');
    }
  };

  const projectManagers = teamMembers.filter(m => m.role === 'project_manager');
  const engineers = teamMembers.filter(m => m.role === 'engineer');

  return (
    <div className="team-members">
      <div className="team-header">
        <h2>Project Team</h2>
        <button onClick={() => setShowAddForm(!showAddForm)} className="add-button">
          {showAddForm ? 'Cancel' : '+ Add Member'}
        </button>
      </div>

      {showAddForm && (
        <form onSubmit={handleSubmit} className="team-form">
          <input
            type="text"
            placeholder="Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
            className="form-input"
          />
          <input
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="form-input"
          />
          <select
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value as 'project_manager' | 'engineer' })}
            className="form-input"
          >
            <option value="engineer">Engineer</option>
            <option value="project_manager">Project Manager</option>
          </select>
          <button type="submit" className="submit-button">Add Member</button>
        </form>
      )}

      <div className="team-sections">
        {projectManagers.length > 0 && (
          <div className="team-section">
            <h3 className="section-title">
              <span className="role-icon">👔</span> Project Managers
            </h3>
            <div className="members-list">
              {projectManagers.map(member => (
                <div key={member.id} className="member-card manager">
                  <div className="member-name">{member.name}</div>
                  {member.email && <div className="member-email">{member.email}</div>}
                </div>
              ))}
            </div>
          </div>
        )}

        {engineers.length > 0 && (
          <div className="team-section">
            <h3 className="section-title">
              <span className="role-icon">👨‍💻</span> Engineers ({engineers.length})
            </h3>
            <div className="members-list">
              {engineers.map(member => (
                <div key={member.id} className="member-card engineer">
                  <div className="member-name">{member.name}</div>
                  {member.email && <div className="member-email">{member.email}</div>}
                </div>
              ))}
            </div>
          </div>
        )}

        {teamMembers.length === 0 && (
          <p className="no-members">No team members added yet. Add your first team member!</p>
        )}
      </div>
    </div>
  );
};

export default TeamMembers;

