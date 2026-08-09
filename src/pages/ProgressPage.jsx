import React from 'react';
import { ProgressDashboard } from '../components/progress/ProgressDashboard';

export const ProgressPage = ({ setActivePage }) => {
  return (
    <div className="container main-content">
      <div className="section-header">
        <span className="badge badge-purple" style={{ marginBottom: '0.75rem' }}>Personal Dashboard</span>
        <h1>My Learning Progress & Badges</h1>
        <p>Track your digital safety mastery, view unlocked achievement badges, and manage your personal security checklist.</p>
      </div>

      <ProgressDashboard setActivePage={setActivePage} />
    </div>
  );
};
