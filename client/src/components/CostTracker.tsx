import React, { useState } from 'react';
import { Cost } from '../types';
import axios from 'axios';
import './CostTracker.css';

const API_BASE_URL = 'http://localhost:5000/api';

interface CostTrackerProps {
  costs: Cost[];
  totalCost: number;
  projectId: string;
  onCostAdded: () => void;
  usingMockData?: boolean;
}

const CostTracker: React.FC<CostTrackerProps> = ({ costs, totalCost, projectId, onCostAdded, usingMockData = false }) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    amount: '',
    description: '',
    moduleId: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (usingMockData) {
      alert('Mock data mode: Changes are not persisted. Start the backend server to save data.');
      setFormData({ amount: '', description: '', moduleId: '' });
      setShowAddForm(false);
      return;
    }
    try {
      await axios.post(`${API_BASE_URL}/costs`, {
        projectId,
        amount: parseFloat(formData.amount),
        description: formData.description,
        moduleId: formData.moduleId || undefined
      });
      setFormData({ amount: '', description: '', moduleId: '' });
      setShowAddForm(false);
      onCostAdded();
    } catch (error) {
      console.error('Error adding cost:', error);
      alert('Failed to add cost entry');
    }
  };

  return (
    <div className="cost-tracker">
      <div className="cost-header">
        <h2>Project Costs</h2>
        <button onClick={() => setShowAddForm(!showAddForm)} className="add-button">
          {showAddForm ? 'Cancel' : '+ Add Cost'}
        </button>
      </div>

      <div className="total-cost">
        <span className="total-label">Total Spent:</span>
        <span className="total-amount">
          ${totalCost.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </span>
      </div>

      {showAddForm && (
        <form onSubmit={handleSubmit} className="cost-form">
          <input
            type="number"
            step="0.01"
            placeholder="Amount"
            value={formData.amount}
            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
            required
            className="form-input"
          />
          <input
            type="text"
            placeholder="Description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            required
            className="form-input"
          />
          <button type="submit" className="submit-button">Add Cost</button>
        </form>
      )}

      <div className="costs-list">
        {costs.length === 0 ? (
          <p className="no-costs">No cost entries yet</p>
        ) : (
          costs
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
            .map(cost => (
              <div key={cost.id} className="cost-item">
                <div className="cost-main">
                  <div className="cost-description">{cost.description}</div>
                  <div className="cost-amount">
                    ${cost.amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </div>
                </div>
                <div className="cost-date">
                  {new Date(cost.date).toLocaleDateString()}
                </div>
              </div>
            ))
        )}
      </div>
    </div>
  );
};

export default CostTracker;

