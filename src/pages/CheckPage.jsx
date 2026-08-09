import React from 'react';
import { MessageAnalyzer } from '../components/check/MessageAnalyzer';

export const CheckPage = () => {
  return (
    <div className="container main-content">
      <div className="section-header">
        <span className="badge badge-rose" style={{ marginBottom: '0.75rem' }}>Instant Analysis</span>
        <h1>Suspicious Text & URL Checker</h1>
        <p>Paste suspicious email messages, text messages, or website URLs below to analyze scam indicators, artificial urgency, and phishing warning signs.</p>
      </div>

      <MessageAnalyzer />
    </div>
  );
};
