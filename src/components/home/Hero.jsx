import React, { useState } from 'react';
import { Shield, Sparkles, BookOpen, CheckCircle2, Target, ArrowRight, Lightbulb, RefreshCw } from 'lucide-react';

const QUICK_TIPS = [
  "Passphrases beat short complex passwords! Use 4+ random words like 'purple-tacos-dancing-ocean'.",
  "Enable 2FA (Two-Factor Authentication) on your email and banking accounts today.",
  "Hover over email links to preview the REAL website URL before clicking.",
  "Never pay upfront fees via gift cards, Zelle, or Crypto to claim unexpected prizes.",
  "If a text claims your account is locked, open your browser and navigate to the official website directly."
];

export const Hero = ({ setActivePage }) => {
  const [tipIndex, setTipIndex] = useState(0);

  const nextTip = () => {
    setTipIndex((prev) => (prev + 1) % QUICK_TIPS.length);
  };

  return (
    <section className="hero-section">
      <div className="container">
        <div className="hero-content">
          <div>
            <div className="badge badge-teal" style={{ marginBottom: '1.25rem' }}>
              <Sparkles size={14} /> 100% Free & Accessible Digital Safety Platform
            </div>

            <h1>Netwise</h1>
            <p style={{ fontSize: '1.2rem', fontWeight: 600, color: 'var(--color-accent-teal)', marginBottom: '0.75rem' }}>
              Navigate the digital world with confidence.
            </p>

            <p className="hero-subtitle">
              Learn practical digital safety skills, spot online scams, practice realistic security scenarios, and analyze suspicious messages in seconds.
            </p>

            <div className="hero-actions">
              <button className="btn btn-primary btn-lg" onClick={() => setActivePage('learn')}>
                <BookOpen size={20} /> Start Learning Now
              </button>

              <button className="btn btn-secondary btn-lg" onClick={() => setActivePage('check')}>
                <CheckCircle2 size={20} /> Check Suspicious Link
              </button>

              <button className="btn btn-outline btn-lg" onClick={() => setActivePage('practice')}>
                <Target size={20} /> Practice Scenarios
              </button>
            </div>
          </div>

          <div className="hero-card-preview">
            <div className="hero-floating-card">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ width: '38px', height: '38px', borderRadius: 'var(--radius-md)', background: 'var(--color-primary-light)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Shield size={20} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1rem' }}>Safety Status: Protected</h4>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-subtle)' }}>Your Netwise Hub</span>
                  </div>
                </div>
                <span className="badge badge-emerald">Active</span>
              </div>

              <div style={{ background: 'var(--bg-subtle)', padding: '1rem', borderRadius: 'var(--radius-md)', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.5rem' }}>
                  <span>Core Topics Mastered</span>
                  <span style={{ color: 'var(--color-primary)' }}>9 Core Skills Available</span>
                </div>
                <div style={{ height: '8px', background: 'var(--border-subtle)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: '100%', background: 'var(--grad-shield)' }} />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', fontSize: '0.85rem' }}>
                <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', padding: '0.75rem', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                  <div style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--color-accent-teal)' }}>Zero Cost</div>
                  <div style={{ color: 'var(--text-subtle)' }}>No sign-up required</div>
                </div>
                <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', padding: '0.75rem', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                  <div style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--color-accent-purple)' }}>100% Private</div>
                  <div style={{ color: 'var(--text-subtle)' }}>No tracking of data</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Daily Safety Tip Banner */}
        <div className="tip-widget" style={{ marginTop: '3.5rem' }}>
          <div className="tip-icon-wrap">
            <Lightbulb size={24} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <h4 style={{ fontSize: '1rem', color: 'var(--color-accent-teal)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Daily Safety Tip
              </h4>
              <button 
                onClick={nextTip}
                style={{ background: 'none', border: 'none', color: 'var(--text-subtle)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.85rem', fontWeight: 600 }}
              >
                <RefreshCw size={14} /> Next Tip
              </button>
            </div>
            <p style={{ marginTop: '0.35rem', color: 'var(--text-main)', fontWeight: 500, fontSize: '1.05rem' }}>
              "{QUICK_TIPS[tipIndex]}"
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
