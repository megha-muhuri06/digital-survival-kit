import React, { useState } from 'react';
import { GLOSSARY_ITEMS } from '../data/glossary';
import { Shield, Lock, Search, Heart, CheckCircle2, BookOpen } from 'lucide-react';

export const AboutPage = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredGlossary = GLOSSARY_ITEMS.filter(item =>
    item.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.definition.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container main-content" style={{ maxWidth: '900px' }}>
      <div className="section-header">
        <span className="badge badge-teal" style={{ marginBottom: '0.75rem' }}>About Platform</span>
        <h1>Netwise</h1>
        <p style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--color-accent-teal)', marginBottom: '0.5rem' }}>
          Navigate the digital world with confidence.
        </p>
        <p>A social-impact educational platform dedicated to building digital safety, privacy confidence, and fraud resilience for everyone.</p>
      </div>

      {/* Mission Cards */}
      <div className="grid-2" style={{ marginBottom: '3rem' }}>
        <div className="card">
          <div style={{ width: '42px', height: '42px', borderRadius: 'var(--radius-md)', background: 'var(--color-primary-light)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
            <Shield size={22} />
          </div>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Our Social Impact Mission</h3>
          <p style={{ fontSize: '0.925rem', lineHeight: 1.6 }}>
            The internet should be a safe space for everyone, regardless of technical background. Netwise bridges the digital literacy gap with simple, non-jargon educational tools.
          </p>
        </div>

        <div className="card">
          <div style={{ width: '42px', height: '42px', borderRadius: 'var(--radius-md)', background: 'var(--color-accent-teal-light)', color: 'var(--color-accent-teal)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
            <Lock size={22} />
          </div>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Privacy Pledge</h3>
          <p style={{ fontSize: '0.925rem', lineHeight: 1.6 }}>
            We practice what we teach. Netwise operates 100% locally in your web browser. We never collect, track, or sell your typed messages, links, or progress data.
          </p>
        </div>
      </div>

      {/* Interactive Beginner Glossary */}
      <div className="card" style={{ padding: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h3 style={{ fontSize: '1.35rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <BookOpen size={22} color="var(--color-primary)" /> Beginner Digital Safety Glossary
            </h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-subtle)', marginTop: '0.25rem' }}>
              Quick definitions for common digital security terms without the confusing jargon.
            </p>
          </div>

          <div style={{ position: 'relative', width: '260px' }}>
            <Search size={16} style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-subtle)' }} />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Filter terms..."
              style={{
                width: '100%',
                padding: '0.55rem 0.75rem 0.55rem 2.25rem',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-medium)',
                background: 'var(--bg-input)',
                color: 'var(--text-main)',
                fontSize: '0.875rem',
                outline: 'none'
              }}
            />
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {filteredGlossary.map((item, idx) => (
            <div
              key={idx}
              style={{
                padding: '1.25rem',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-subtle)',
                background: 'var(--bg-subtle)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
                <h4 style={{ fontSize: '1.05rem', color: 'var(--color-primary)' }}>{item.term}</h4>
                <span className="badge badge-teal" style={{ fontSize: '0.75rem' }}>{item.category}</span>
              </div>
              <p style={{ margin: 0, fontSize: '0.925rem', color: 'var(--text-main)', lineHeight: 1.6 }}>
                {item.definition}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
