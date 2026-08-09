import React from 'react';
import { useProgress } from '../../context/ProgressContext';
import { TOPICS } from '../../data/topics';
import { Award, Flame, CheckCircle2, BookOpen, Target, Shield, RotateCcw, Printer, Sparkles, Lock } from 'lucide-react';

const BADGES = [
  { id: 'quick_learner', title: 'Quick Learner', description: 'Completed 3 safety topics', icon: 'BookOpen', color: 'teal' },
  { id: 'quiz_master', title: 'Quiz Master', description: 'Scored 100% on a topic quiz', icon: 'Award', color: 'purple' },
  { id: 'detective_badge', title: 'Scam Detective', description: 'Completed a practice scenario', icon: 'Target', color: 'amber' },
  { id: 'shield_hero', title: 'Digital Guardian', description: 'Completed all 9 core topics', icon: 'Shield', color: 'emerald' },
];

export const ProgressDashboard = ({ setActivePage }) => {
  const { progress, toggleChecklistItem, resetAllProgress } = useProgress();

  const completedCount = progress.completedLessons.length;
  const totalLessons = TOPICS.reduce((acc, t) => acc + t.lessons.length, 0);
  const completionPercentage = Math.round((completedCount / Math.max(1, totalLessons)) * 100);

  const checklistItems = [
    { id: 'enable2FA', title: 'Enable Two-Factor Authentication (2FA)', desc: 'Set up 2FA on primary email and banking accounts.' },
    { id: 'usePasswordManager', title: 'Start Using a Password Manager', desc: 'Create a master vault passphrase and store unique passwords.' },
    { id: 'checkAppPermissions', title: 'Audit Mobile App Permissions', desc: 'Revoke camera, microphone, and location access for non-essential apps.' },
    { id: 'backupData', title: 'Set Up Offline Data Backup', desc: 'Back up photos and important documents to an external drive or cloud.' },
    { id: 'autoUpdatesOn', title: 'Enable Automatic Security Updates', desc: 'Keep operating systems and web browsers updated automatically.' },
    { id: 'verifyLinksBeforeClicking', title: 'Inspect Links Before Clicking', desc: 'Always hover over URLs to preview the true domain destination.' }
  ];

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
      
      {/* Top Stat Cards Grid */}
      <div className="grid-3" style={{ marginBottom: '2.5rem' }}>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <div style={{ width: '52px', height: '52px', borderRadius: 'var(--radius-md)', background: 'var(--color-primary-light)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <BookOpen size={26} />
          </div>
          <div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-subtle)', fontWeight: 600 }}>Lessons Completed</div>
            <div style={{ fontSize: '1.65rem', fontWeight: 800, color: 'var(--text-main)' }}>
              {completedCount} / {totalLessons}
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--color-accent-teal)', fontWeight: 600 }}>
              {completionPercentage}% Total Mastery
            </div>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <div style={{ width: '52px', height: '52px', borderRadius: 'var(--radius-md)', background: 'var(--color-accent-amber-light)', color: 'var(--color-accent-amber)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Flame size={26} />
          </div>
          <div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-subtle)', fontWeight: 600 }}>Learning Streak</div>
            <div style={{ fontSize: '1.65rem', fontWeight: 800, color: 'var(--text-main)' }}>
              {progress.streak} Day{progress.streak > 1 ? 's' : ''}
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--color-accent-amber)', fontWeight: 600 }}>
              Active Learning Streak
            </div>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <div style={{ width: '52px', height: '52px', borderRadius: 'var(--radius-md)', background: 'var(--color-accent-purple-light)', color: 'var(--color-accent-purple)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Award size={26} />
          </div>
          <div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-subtle)', fontWeight: 600 }}>Badges Unlocked</div>
            <div style={{ fontSize: '1.65rem', fontWeight: 800, color: 'var(--text-main)' }}>
              {progress.unlockedBadges.length} / {BADGES.length}
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--color-accent-purple)', fontWeight: 600 }}>
              Achievements Earned
            </div>
          </div>
        </div>
      </div>

      {/* Badges Locker Section */}
      <div className="card" style={{ marginBottom: '2.5rem' }}>
        <h3 style={{ marginBottom: '1.25rem', fontSize: '1.35rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Award size={22} color="var(--color-accent-purple)" /> Unlocked Safety Badges
        </h3>

        <div className="grid-2">
          {BADGES.map((b) => {
            const isUnlocked = progress.unlockedBadges.includes(b.id);
            return (
              <div
                key={b.id}
                style={{
                  padding: '1.25rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-subtle)',
                  background: isUnlocked ? 'var(--bg-card)' : 'var(--bg-subtle)',
                  opacity: isUnlocked ? 1 : 0.6,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  transition: 'all 200ms ease'
                }}
              >
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: 'var(--radius-full)',
                    background: isUnlocked ? `var(--color-accent-${b.color}-light)` : 'var(--border-subtle)',
                    color: isUnlocked ? `var(--color-accent-${b.color})` : 'var(--text-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}
                >
                  {isUnlocked ? <Award size={24} /> : <Lock size={22} />}
                </div>

                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <h4 style={{ fontSize: '1rem', color: 'var(--text-main)' }}>{b.title}</h4>
                    {isUnlocked && <span className="badge badge-emerald">Unlocked</span>}
                  </div>
                  <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-subtle)' }}>
                    {b.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Personal Safety Checklist */}
      <div className="card" style={{ marginBottom: '2.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h3 style={{ fontSize: '1.35rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <CheckCircle2 size={22} color="var(--color-accent-teal)" /> Personal Digital Security Checklist
            </h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-subtle)', marginTop: '0.25rem' }}>
              Complete these 6 essential cybersecurity habits to maximize your personal safety score.
            </p>
          </div>

          <button className="btn btn-secondary btn-sm" onClick={() => window.print()}>
            <Printer size={16} /> Print Checklist
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {checklistItems.map((item) => {
            const isChecked = !!progress.checklistState[item.id];
            return (
              <div
                key={item.id}
                onClick={() => toggleChecklistItem(item.id)}
                style={{
                  padding: '1.15rem 1.25rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-subtle)',
                  background: isChecked ? 'var(--color-success-bg)' : 'var(--bg-card)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '1rem',
                  transition: 'all 150ms ease'
                }}
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => {}}
                  style={{ width: '20px', height: '20px', accentColor: 'var(--color-success)', cursor: 'pointer', marginTop: '2px' }}
                />
                <div>
                  <h4 style={{ fontSize: '1rem', color: 'var(--text-main)', textDecoration: isChecked ? 'line-through' : 'none' }}>
                    {item.title}
                  </h4>
                  <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-subtle)' }}>
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Reset Progress Actions */}
      <div style={{ textAlign: 'center', paddingTop: '1rem' }}>
        <button
          className="btn btn-secondary btn-sm"
          onClick={() => {
            if (window.confirm('Reset all completed lessons and quiz scores?')) {
              resetAllProgress();
            }
          }}
          style={{ color: 'var(--color-accent-rose)' }}
        >
          <RotateCcw size={14} /> Reset Progress Data
        </button>
      </div>

    </div>
  );
};
