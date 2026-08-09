import React, { useState } from 'react';
import { TOPICS } from '../data/topics';
import { LessonModal } from '../components/learn/LessonModal';
import { useProgress } from '../context/ProgressContext';
import { Search, BookOpen, KeyRound, ShieldCheck, AlertTriangle, MailWarning, Globe, FileText, Users, Compass, CheckCircle2, ArrowRight } from 'lucide-react';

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

const CATEGORIES = ['All', 'Essential Protection', 'Threat Awareness', 'Browsing Safety', 'Digital Literacy'];

export const LearnPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeTopic, setActiveTopic] = useState(null);
  const { progress } = useProgress();

  const filteredTopics = TOPICS.filter((t) => {
    const matchesCategory = selectedCategory === 'All' || t.category === selectedCategory;
    const matchesSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          t.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="container main-content">
      <div className="section-header">
        <span className="badge badge-teal" style={{ marginBottom: '0.75rem' }}>Learning Hub</span>
        <h1>Digital Safety Curriculum</h1>
        <p>Explore short, practical lessons covering passwords, privacy, scam recognition, and safe browsing habits.</p>
      </div>

      {/* Filter & Search Bar Controls */}
      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', padding: '1.25rem', borderRadius: 'var(--radius-lg)', marginBottom: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        
        {/* Search Input */}
        <div style={{ position: 'relative' }}>
          <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-subtle)' }} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search topics (e.g. Passwords, Phishing, Wi-Fi, 2FA)..."
            style={{
              width: '100%',
              padding: '0.75rem 1rem 0.75rem 2.75rem',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-medium)',
              background: 'var(--bg-input)',
              color: 'var(--text-main)',
              fontSize: '0.95rem',
              outline: 'none'
            }}
          />
        </div>

        {/* Category Tabs */}
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`btn btn-sm ${selectedCategory === cat ? 'btn-primary' : 'btn-secondary'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Topics Grid */}
      <div className="grid-3">
        {filteredTopics.map((topic) => {
          const IconComponent = ICON_MAP[topic.icon] || BookOpen;
          const isCompleted = topic.lessons.every(l => progress.completedLessons.includes(l.id));

          return (
            <div
              key={topic.id}
              className="card card-hover"
              onClick={() => setActiveTopic(topic)}
              style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', position: 'relative' }}
            >
              {isCompleted && (
                <div style={{ position: 'absolute', top: '1.25rem', right: '1.25rem' }}>
                  <span className="badge badge-emerald"><CheckCircle2 size={12} /> Done</span>
                </div>
              )}

              <div
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: 'var(--radius-md)',
                  background: `var(--color-accent-${topic.color}-light)`,
                  color: `var(--color-accent-${topic.color})`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1rem'
                }}
              >
                <IconComponent size={22} />
              </div>

              <span style={{ fontSize: '0.775rem', fontWeight: 600, color: 'var(--text-subtle)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                {topic.category}
              </span>

              <h3 style={{ fontSize: '1.15rem', marginTop: '0.25rem', marginBottom: '0.5rem' }}>
                {topic.title}
              </h3>

              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '1.25rem', flex: 1 }}>
                {topic.summary}
              </p>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '0.85rem', borderTop: '1px solid var(--border-subtle)', fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-primary)' }}>
                <span>{topic.lessons.length} Lessons</span>
                <ArrowRight size={16} />
              </div>
            </div>
          );
        })}
      </div>

      {filteredTopics.length === 0 && (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-subtle)' }}>
          No topics matched your search query. Try searching for different keywords.
        </div>
      )}

      {/* Lesson Reader Modal */}
      {activeTopic && (
        <LessonModal
          topic={activeTopic}
          onClose={() => setActiveTopic(null)}
        />
      )}
    </div>
  );
};
