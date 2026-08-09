import React, { useState } from 'react';
import { Hero } from '../components/home/Hero';
import { TOPICS } from '../data/topics';
import { LessonModal } from '../components/learn/LessonModal';
import { useProgress } from '../context/ProgressContext';
import { KeyRound, ShieldCheck, AlertTriangle, MailWarning, Globe, FileText, Users, Compass, BookOpen, ArrowRight, CheckCircle2, Target, Shield } from 'lucide-react';

const ICON_MAP = {
  KeyRound,
  ShieldCheck,
  AlertTriangle,
  MailWarning,
  Globe,
  FileText,
  Users,
  Compass,
  BookOpen
};

export const HomePage = ({ setActivePage }) => {
  const [selectedTopic, setSelectedTopic] = useState(null);
  const { progress } = useProgress();

  return (
    <div>
      <Hero setActivePage={setActivePage} />

      {/* 9 Core Topics Section */}
      <section style={{ padding: '3rem 0 4rem' }}>
        <div className="container">
          <div className="section-header">
            <span className="badge badge-teal" style={{ marginBottom: '0.75rem' }}>Essential Digital Skills</span>
            <h2>Master the 9 Core Safety Topics</h2>
            <p>Select any topic to start reading short lessons and taking interactive quizzes.</p>
          </div>

          <div className="grid-3">
            {TOPICS.map((topic) => {
              const IconComponent = ICON_MAP[topic.icon] || Shield;
              const isCompleted = topic.lessons.every(l => progress.completedLessons.includes(l.id));

              return (
                <div
                  key={topic.id}
                  className="card card-hover"
                  onClick={() => setSelectedTopic(topic)}
                  style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', position: 'relative' }}
                >
                  {isCompleted && (
                    <div style={{ position: 'absolute', top: '1.25rem', right: '1.25rem' }}>
                      <span className="badge badge-emerald"><CheckCircle2 size={12} /> Done</span>
                    </div>
                  )}

                  <div
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: 'var(--radius-md)',
                      background: `var(--color-accent-${topic.color}-light)`,
                      color: `var(--color-accent-${topic.color})`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '1.25rem'
                    }}
                  >
                    <IconComponent size={24} />
                  </div>

                  <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-subtle)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    {topic.category}
                  </span>

                  <h3 style={{ fontSize: '1.2rem', marginTop: '0.25rem', marginBottom: '0.5rem' }}>
                    {topic.title}
                  </h3>

                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.5rem', flex: 1 }}>
                    {topic.summary}
                  </p>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)', fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-primary)' }}>
                    <span>{topic.lessons.length} Lessons ({topic.estimatedMinutes} mins)</span>
                    <ArrowRight size={16} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Feature Highlights Grid */}
      <section style={{ padding: '3.5rem 0', background: 'var(--bg-subtle)', borderTop: '1px solid var(--border-subtle)', borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="container">
          <div className="grid-2">
            
            {/* Practice Spotlight */}
            <div className="card card-hover" onClick={() => setActivePage('practice')} style={{ cursor: 'pointer' }}>
              <div className="badge badge-amber" style={{ marginBottom: '1rem' }}>Interactive Simulator</div>
              <h3 style={{ fontSize: '1.4rem', marginBottom: '0.5rem' }}>Practice Realistic Scenarios</h3>
              <p style={{ marginBottom: '1.5rem' }}>
                Test your skills with simulated phishing emails, suspicious text messages, and fake virus popups. Reveal red flags and learn non-judgmental safety habits.
              </p>
              <button className="btn btn-secondary">
                <Target size={18} /> Launch Practice Mode
              </button>
            </div>

            {/* Checker Spotlight */}
            <div className="card card-hover" onClick={() => setActivePage('check')} style={{ cursor: 'pointer' }}>
              <div className="badge badge-rose" style={{ marginBottom: '1rem' }}>Instant Safety Tool</div>
              <h3 style={{ fontSize: '1.4rem', marginBottom: '0.5rem' }}>Check Suspicious Messages</h3>
              <p style={{ marginBottom: '1.5rem' }}>
                Received a weird text or link? Paste it into our privacy-first checker to detect urgency triggers, fake domains, and scam indicators instantly.
              </p>
              <button className="btn btn-secondary">
                <CheckCircle2 size={18} /> Open Safety Checker
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* Lesson Reader Modal */}
      {selectedTopic && (
        <LessonModal
          topic={selectedTopic}
          onClose={() => setSelectedTopic(null)}
        />
      )}
    </div>
  );
};
