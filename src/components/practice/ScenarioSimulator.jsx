import React, { useState } from 'react';
import { SCENARIOS } from '../../data/scenarios';
import { AlertTriangle, CheckCircle2, XCircle, Info, RefreshCw, Eye, Sparkles } from 'lucide-react';
import { useProgress } from '../../context/ProgressContext';

export const ScenarioSimulator = () => {
  const [selectedScenarioIdx, setSelectedScenarioIdx] = useState(0);
  const [showRedFlags, setShowRedFlags] = useState(false);
  const [selectedChoiceId, setSelectedChoiceId] = useState(null);
  const { completeScenario } = useProgress();

  const scenario = SCENARIOS[selectedScenarioIdx];

  const handleSelectChoice = (choice) => {
    setSelectedChoiceId(choice.id);
    if (choice.isCorrect) {
      completeScenario(scenario.id);
    }
  };

  const handleNextScenario = () => {
    setSelectedScenarioIdx((prev) => (prev + 1) % SCENARIOS.length);
    setShowRedFlags(false);
    setSelectedChoiceId(null);
  };

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
      {/* Scenario Selector Header */}
      <div style={{ display: 'flex', gap: '0.75rem', overflowX: 'auto', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
        {SCENARIOS.map((sc, idx) => (
          <button
            key={sc.id}
            onClick={() => {
              setSelectedScenarioIdx(idx);
              setShowRedFlags(false);
              setSelectedChoiceId(null);
            }}
            className={`btn ${idx === selectedScenarioIdx ? 'btn-primary' : 'btn-secondary'}`}
            style={{ whiteSpace: 'nowrap' }}
          >
            Scenario {idx + 1}: {sc.title}
          </button>
        ))}
      </div>

      {/* Main Scenario Simulator Card */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ padding: '1.25rem 1.75rem', background: 'var(--bg-subtle)', borderBottom: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <span className="badge badge-amber">{scenario.category}</span>
            <h3 style={{ marginTop: '0.35rem', fontSize: '1.25rem' }}>{scenario.title}</h3>
          </div>
          <button
            className={`btn btn-sm ${showRedFlags ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setShowRedFlags(!showRedFlags)}
          >
            <Eye size={16} /> {showRedFlags ? 'Hide Red Flags' : 'Reveal Red Flags'}
          </button>
        </div>

        {/* Mock Simulated Interface */}
        <div style={{ padding: '2rem', background: 'var(--bg-app)' }}>
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-medium)', borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-md)' }}>
            
            {/* Header bar of simulated window */}
            <div style={{ background: 'var(--bg-secondary)', padding: '0.75rem 1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem', borderBottom: '1px solid var(--border-subtle)' }}>
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ef4444' }} />
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#f59e0b' }} />
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#10b981' }} />
              <span style={{ fontSize: '0.85rem', color: 'var(--text-subtle)', marginLeft: '0.5rem', fontWeight: 600 }}>
                Sender: {scenario.sender}
              </span>
            </div>

            {/* Message Body */}
            <div style={{ padding: '1.75rem', fontSize: '1.05rem', lineHeight: 1.6 }}>
              <div style={{ background: 'var(--bg-subtle)', padding: '1.25rem', borderRadius: 'var(--radius-md)', borderLeft: '4px solid var(--color-primary)' }}>
                {scenario.messageContent}
              </div>
            </div>
          </div>

          {/* Red Flag Inspector List */}
          {showRedFlags && (
            <div style={{ marginTop: '1.5rem', background: 'var(--color-accent-amber-light)', border: '1px solid var(--color-accent-amber)', borderRadius: 'var(--radius-md)', padding: '1.25rem', animation: 'slideDown 200ms ease' }}>
              <h4 style={{ color: 'var(--color-accent-amber)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.05rem', marginBottom: '0.75rem' }}>
                <AlertTriangle size={18} /> Hidden Warning Signs Identified:
              </h4>
              <ul style={{ paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {scenario.redFlags.map((rf) => (
                  <li key={rf.id} style={{ color: 'var(--text-main)', fontSize: '0.95rem' }}>
                    <strong>{rf.element}:</strong> {rf.explanation}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* User Decision Choices */}
          <div style={{ marginTop: '2rem' }}>
            <h4 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>What would you do?</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {scenario.choices.map((choice) => {
                const isSelected = selectedChoiceId === choice.id;
                return (
                  <button
                    key={choice.id}
                    onClick={() => handleSelectChoice(choice)}
                    className="quiz-option"
                    style={{
                      textAlign: 'left',
                      borderColor: isSelected ? (choice.isCorrect ? 'var(--color-success)' : 'var(--color-danger)') : 'var(--border-subtle)',
                      background: isSelected ? (choice.isCorrect ? 'var(--color-success-bg)' : 'var(--color-danger-bg)') : 'var(--bg-card)'
                    }}
                  >
                    <div style={{ flex: 1 }}>{choice.text}</div>
                  </button>
                );
              })}
            </div>

            {/* Selected Feedback Box */}
            {selectedChoiceId && (
              <div style={{ marginTop: '1.5rem' }}>
                {scenario.choices.map((choice) => {
                  if (choice.id !== selectedChoiceId) return null;
                  return (
                    <div
                      key={choice.id}
                      className={`explanation-box ${choice.isCorrect ? 'success' : 'danger'}`}
                    >
                      {choice.isCorrect ? <CheckCircle2 size={24} color="var(--color-success)" style={{ flexShrink: 0 }} /> : <XCircle size={24} color="var(--color-danger)" style={{ flexShrink: 0 }} />}
                      <div>
                        <h4 style={{ margin: 0, marginBottom: '0.25rem' }}>
                          {choice.isCorrect ? 'Great Decision!' : 'Risky Choice'}
                        </h4>
                        <p style={{ margin: 0, fontSize: '0.95rem' }}>{choice.feedback}</p>
                      </div>
                    </div>
                  );
                })}

                <div style={{ marginTop: '1.5rem', textAlign: 'right' }}>
                  <button className="btn btn-primary" onClick={handleNextScenario}>
                    Try Next Scenario <RefreshCw size={16} />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
