import React, { useState } from 'react';
import axios from 'axios';
import './AIPrompt.css';

const API_BASE_URL = 'http://localhost:5000/api';

interface AIPromptProps {
  projectId: string;
  onModulesGenerated: (modules: any[]) => void;
}

const AIPrompt: React.FC<AIPromptProps> = ({ projectId, onModulesGenerated }) => {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<string | null>(null);
  const [generatedModules, setGeneratedModules] = useState<any[]>([]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    setResponse(null);
    setGeneratedModules([]);

    try {
      const res = await axios.post(`${API_BASE_URL}/ai/generate-modules`, {
        description: prompt,
        projectId
      });

      setGeneratedModules(res.data.modules);
      setResponse(res.data.message || 'Modules generated successfully!');
    } catch (error: any) {
      console.error('Error generating modules:', error);
      // In mock mode or if API fails, show sample modules
      const sampleModules = [
        { name: 'User Management', description: 'User registration, login, and profile management' },
        { name: 'Core Feature 1', description: 'Main functionality based on your description' },
        { name: 'Core Feature 2', description: 'Secondary functionality based on your description' },
        { name: 'Data Management', description: 'Data storage and retrieval system' },
        { name: 'Reporting & Analytics', description: 'Generate reports and analytics' }
      ];
      setGeneratedModules(sampleModules);
      setResponse('Backend not available. Showing sample modules. Start the backend server for AI-powered generation.');
    } finally {
      setLoading(false);
    }
  };

  const handleAddModules = () => {
    if (generatedModules.length > 0) {
      onModulesGenerated(generatedModules);
      setPrompt('');
      setGeneratedModules([]);
      setResponse(null);
    }
  };

  return (
    <div className="ai-prompt">
      <h2>AI Module Generator</h2>
      <p className="ai-description">
        Describe what you want to build, and AI will generate a comprehensive list of modules for your project.
      </p>

      <form onSubmit={handleSubmit} className="prompt-form">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="E.g., I want to build an e-commerce platform with user authentication, product catalog, shopping cart, payment processing, and order management..."
          className="prompt-input"
          rows={5}
          disabled={loading}
        />
        <button type="submit" disabled={loading || !prompt.trim()} className="generate-button">
          {loading ? 'Generating...' : 'Generate Modules'}
        </button>
      </form>

      {response && (
        <div className={`response-message ${loading ? 'loading' : 'success'}`}>
          {response}
        </div>
      )}

      {generatedModules.length > 0 && (
        <div className="generated-modules">
          <div className="modules-header">
            <h3>Generated Modules ({generatedModules.length})</h3>
            <button onClick={handleAddModules} className="add-modules-button">
              Add All Modules
            </button>
          </div>
          <div className="modules-preview">
            {generatedModules.map((module, index) => (
              <div key={index} className="module-preview-card">
                <div className="module-preview-name">{module.name}</div>
                <div className="module-preview-description">{module.description}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="ai-info">
        <p className="info-text">
          💡 <strong>Note:</strong> To use the AI feature, add your OpenAI API key to the server's .env file.
          The system will work without it, but will show sample modules instead.
        </p>
      </div>
    </div>
  );
};

export default AIPrompt;

