import React, { useState } from 'react';
import { Module } from '../types';
import './ModulesList.css';

interface ModulesListProps {
  modules: Module[];
  onUpdateModule: (moduleId: string, updates: Partial<Module>) => void;
  onAddModule: (moduleData: { name: string; description: string; estimatedHours?: number }) => void;
  usingMockData?: boolean;
}

const ModulesList: React.FC<ModulesListProps> = ({ modules, onUpdateModule, onAddModule, usingMockData = false }) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    estimatedHours: ''
  });
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return '#10b981';
      case 'in_progress':
        return '#3b82f6';
      case 'on_hold':
        return '#f59e0b';
      default:
        return '#6b7280';
    }
  };

  const handleProgressChange = (moduleId: string, progress: number) => {
    const status = progress === 100 ? 'completed' : progress > 0 ? 'in_progress' : 'pending';
    onUpdateModule(moduleId, { progress, status });
  };

  const handleStatusChange = (moduleId: string, status: string) => {
    onUpdateModule(moduleId, { status: status as Module['status'] });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      alert('Please enter a module name');
      return;
    }

    onAddModule({
      name: formData.name,
      description: formData.description,
      estimatedHours: formData.estimatedHours ? parseInt(formData.estimatedHours) : undefined
    });

    // Reset form
    setFormData({ name: '', description: '', estimatedHours: '' });
    setShowAddForm(false);
  };

  return (
    <div className="modules-list">
      <div className="modules-header">
        <h2>Project Modules</h2>
        <button onClick={() => setShowAddForm(!showAddForm)} className="add-module-button">
          {showAddForm ? 'Cancel' : '+ Add Module'}
        </button>
      </div>

      {showAddForm && (
        <form onSubmit={handleSubmit} className="add-module-form">
          <input
            type="text"
            placeholder="Module Name *"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
            className="form-input"
          />
          <textarea
            placeholder="Description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="form-textarea"
            rows={3}
          />
          <input
            type="number"
            placeholder="Estimated Hours (optional)"
            value={formData.estimatedHours}
            onChange={(e) => setFormData({ ...formData, estimatedHours: e.target.value })}
            min="0"
            className="form-input"
          />
          <div className="form-actions">
            <button type="submit" className="submit-button">Add Module</button>
            <button type="button" onClick={() => setShowAddForm(false)} className="cancel-button">Cancel</button>
          </div>
        </form>
      )}
      
      {modules.length === 0 && !showAddForm ? (
        <p className="no-modules">No modules yet. Click "Add Module" to create your first module!</p>
      ) : (
        <div className="modules-container">
          {modules.map(module => (
            <div key={module.id} className="module-card">
              <div className="module-header">
                <h3>{module.name}</h3>
                <select
                  value={module.status}
                  onChange={(e) => handleStatusChange(module.id, e.target.value)}
                  className="status-select"
                  style={{ borderColor: getStatusColor(module.status) }}
                >
                  <option value="pending">Pending</option>
                  <option value="in_progress">In Progress</option>
                  <option value="on_hold">On Hold</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
              
              <p className="module-description">{module.description}</p>
              
              <div className="progress-section">
                <div className="progress-header">
                  <span>Progress: {module.progress}%</span>
                </div>
                <div className="progress-bar-container">
                  <div
                    className="progress-bar"
                    style={{
                      width: `${module.progress}%`,
                      backgroundColor: getStatusColor(module.status)
                    }}
                  />
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={module.progress}
                  onChange={(e) => handleProgressChange(module.id, parseInt(e.target.value))}
                  className="progress-slider"
                />
              </div>

              {(module.estimatedHours || module.actualHours) && (
                <div className="hours-info">
                  {module.estimatedHours && (
                    <span>Est: {module.estimatedHours}h</span>
                  )}
                  {module.actualHours && (
                    <span>Actual: {module.actualHours}h</span>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ModulesList;

