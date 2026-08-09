import React from 'react';
import { Shield, Lock, Heart, ExternalLink } from 'lucide-react';

export const Footer = ({ setActivePage }) => {
  const handleNav = (page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand-logo" onClick={() => handleNav('home')} style={{ cursor: 'pointer' }}>
              <div className="brand-icon-wrap">
                <Shield size={20} />
              </div>
              <span>Netwise</span>
            </div>
            <p className="footer-brand-desc">
              Navigate the digital world with confidence. Empowering everyday internet users with practical safety skills, privacy confidence, and fraud awareness.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '1rem', color: 'var(--color-accent-teal)', fontSize: '0.875rem', fontWeight: 600 }}>
              <Lock size={16} /> 100% Private & Free Educational Tool
            </div>
          </div>

          <div>
            <h4 className="footer-heading">Learning Core</h4>
            <ul className="footer-links">
              <li><button onClick={() => handleNav('learn')} className="footer-link" style={{ background: 'none', border: 'none', cursor: 'pointer' }}>Topic Directory</button></li>
              <li><button onClick={() => handleNav('practice')} className="footer-link" style={{ background: 'none', border: 'none', cursor: 'pointer' }}>Practice Scenarios</button></li>
              <li><button onClick={() => handleNav('check')} className="footer-link" style={{ background: 'none', border: 'none', cursor: 'pointer' }}>Safety Checker</button></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Your Hub</h4>
            <ul className="footer-links">
              <li><button onClick={() => handleNav('progress')} className="footer-link" style={{ background: 'none', border: 'none', cursor: 'pointer' }}>My Progress & Badges</button></li>
              <li><button onClick={() => handleNav('about')} className="footer-link" style={{ background: 'none', border: 'none', cursor: 'pointer' }}>Safety Glossary</button></li>
              <li><button onClick={() => handleNav('about')} className="footer-link" style={{ background: 'none', border: 'none', cursor: 'pointer' }}>About Mission</button></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Impact & Ethics</h4>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-subtle)', lineHeight: 1.6 }}>
              Built for social impact. Non-commercial, open learning resource for digital literacy.
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <div>
            © {new Date().getFullYear()} Netwise. Empowering safe digital citizens everywhere.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            Designed with <Heart size={14} color="var(--color-accent-rose)" fill="var(--color-accent-rose)" /> for digital safety.
          </div>
        </div>
      </div>
    </footer>
  );
};
