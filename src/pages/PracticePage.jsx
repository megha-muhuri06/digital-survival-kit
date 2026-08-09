import React from 'react';
import { ScenarioSimulator } from '../components/practice/ScenarioSimulator';
import { Target } from 'lucide-react';

export const PracticePage = () => {
  return (
    <div className="container main-content">
      <div className="section-header">
        <span className="badge badge-amber" style={{ marginBottom: '0.75rem' }}>Hands-On Simulator</span>
        <h1>Practice Safety Scenarios</h1>
        <p>Experience realistic, fictional digital safety situations in a safe sandbox environment. Practice identifying red flags before encountering them in real life.</p>
      </div>

      <ScenarioSimulator />
    </div>
  );
};
