import React, { useState } from 'react';
import { SAMPLE_CHECKER_INPUTS } from '../../data/checkerRules';
import { analyzeTextOrUrl } from '../../utils/analyzer';
import { Search, ShieldAlert, ShieldCheck, AlertTriangle, Lock, RefreshCw, Sparkles, CheckCircle2 } from 'lucide-react';

export const MessageAnalyzer = () => {
  const [inputText, setInputText] = useState('');
  const [analysisResult, setAnalysisResult] = useState(null);

  const handleAnalyze = (textToTest) => {
    const text = textToTest !== undefined ? textToTest : inputText;
    if (!text.trim()) {
      setAnalysisResult(null);
      return;
    }
    const result = analyzeTextOrUrl(text);
    setAnalysisResult(result);
  };

  const handleSampleClick = (sampleText) => {
    setInputText(sampleText);
    handleAnalyze(sampleText);
  };

  const handleClear = () => {
    setInputText('');
    setAnalysisResult(null);
  };

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
      {/* Privacy Guarantee Header */}
      <div style={{ background: 'var(--color-info-bg)', border: '1px solid var(--color-info)', borderRadius: 'var(--radius-lg)', padding: '1.25rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <div style={{ width: '42px', height: '42px', borderRadius: 'var(--radius-md)', background: 'var(--bg-card)', color: 'var(--color-info)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <Lock size={22} />
        </div>
        <div>
          <h4 style={{ color: 'var(--color-info)', fontSize: '1rem' }}>100% Private Client-Side Analysis</h4>
          <p style={{ fontSize: '0.9rem', margin: 0, color: 'var(--text-main)' }}>
            Your pasted text or link is analyzed completely inside your browser. No messages or links are ever sent to external servers or stored anywhere.
          </p>
        </div>
      </div>

      {/* Main Analyzer Card */}
      <div className="card">
        <h3 style={{ marginBottom: '0.5rem', fontSize: '1.35rem' }}>Suspicious Text & URL Safety Checker</h3>
        <p style={{ color: 'var(--text-subtle)', marginBottom: '1.5rem', fontSize: '0.95rem' }}>
          Paste an email, SMS text message, or web link below to analyze scam indicators, artificial urgency, and phishing red flags.
        </p>

        {/* Quick Sample Buttons */}
        <div style={{ marginBottom: '1.5rem' }}>
          <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-subtle)', display: 'block', marginBottom: '0.5rem' }}>
            Or try a quick test sample:
          </span>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {SAMPLE_CHECKER_INPUTS.map((samp) => (
              <button
                key={samp.id}
                onClick={() => handleSampleClick(samp.text)}
                className="btn btn-sm btn-secondary"
                style={{ fontSize: '0.825rem' }}
              >
                {samp.label}
              </button>
            ))}
          </div>
        </div>

        {/* Text Input Area */}
        <div style={{ position: 'relative', marginBottom: '1.25rem' }}>
          <textarea
            value={inputText}
            onChange={(e) => {
              setInputText(e.target.value);
              handleAnalyze(e.target.value);
            }}
            placeholder="Paste suspicious text or website link here... e.g. 'URGENT: Your account has been suspended. Click http://bank-verify.xyz'"
            rows={5}
            style={{
              width: '100%',
              padding: '1.25rem',
              borderRadius: 'var(--radius-md)',
              border: '2px solid var(--border-medium)',
              background: 'var(--bg-input)',
              color: 'var(--text-main)',
              fontFamily: 'var(--font-sans)',
              fontSize: '1rem',
              resize: 'vertical',
              outline: 'none',
              transition: 'border-color var(--transition-fast)'
            }}
          />

          {inputText && (
            <button
              onClick={handleClear}
              style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'var(--bg-secondary)', border: 'none', borderRadius: 'var(--radius-full)', width: '28px', height: '28px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.85rem' }}
            >
              ✕
            </button>
          )}
        </div>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
          <button className="btn btn-primary btn-lg" onClick={() => handleAnalyze()}>
            <Search size={18} /> Analyze Content
          </button>
        </div>
      </div>

      {/* Analysis Results Display */}
      {analysisResult && (
        <div style={{ marginTop: '2rem', animation: 'slideDown 250ms ease' }}>
          <div className="card" style={{ padding: '2rem' }}>
            
            {/* Risk Gauge Header */}
            <div className="risk-meter-container">
              {analysisResult.riskLevel === 'HIGH_RISK' && <ShieldAlert size={54} color="var(--color-accent-rose)" />}
              {analysisResult.riskLevel === 'SUSPICIOUS' && <AlertTriangle size={54} color="var(--color-accent-amber)" />}
              {analysisResult.riskLevel === 'SAFE' && <ShieldCheck size={54} color="var(--color-accent-emerald)" />}

              <div className={`risk-badge-big ${
                analysisResult.riskLevel === 'HIGH_RISK' ? 'risk-badge-high' :
                analysisResult.riskLevel === 'SUSPICIOUS' ? 'risk-badge-medium' : 'risk-badge-low'
              }`}>
                {analysisResult.riskLevel.replace('_', ' ')} (Risk Score: {analysisResult.score}/100)
              </div>

              <p style={{ marginTop: '1.25rem', fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-main)', maxWidth: '650px' }}>
                {analysisResult.recommendation}
              </p>
            </div>

            {/* Warning Flags Breakdown */}
            {analysisResult.detectedFlags.length > 0 ? (
              <div style={{ marginTop: '2rem' }}>
                <h4 style={{ marginBottom: '1rem', fontSize: '1.1rem', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <AlertTriangle size={18} color="var(--color-warning)" /> Detected Warning Indicators ({analysisResult.detectedFlags.length})
                </h4>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                  {analysisResult.detectedFlags.map((flag, idx) => (
                    <div
                      key={idx}
                      style={{
                        padding: '1.15rem',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--border-subtle)',
                        background: flag.severity === 'HIGH' ? 'var(--color-danger-bg)' : 'var(--color-warning-bg)',
                        display: 'flex',
                        gap: '1rem'
                      }}
                    >
                      <AlertTriangle size={20} color={flag.severity === 'HIGH' ? 'var(--color-accent-rose)' : 'var(--color-accent-amber)'} style={{ flexShrink: 0, marginTop: '2px' }} />
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                          <span style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-main)' }}>{flag.title}</span>
                          <span className={`badge ${flag.severity === 'HIGH' ? 'badge-rose' : 'badge-amber'}`}>
                            {flag.severity} RISK
                          </span>
                        </div>
                        <p style={{ margin: 0, fontSize: '0.925rem', color: 'var(--text-muted)' }}>
                          {flag.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div style={{ marginTop: '2rem', padding: '1.25rem', background: 'var(--color-success-bg)', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <CheckCircle2 size={24} color="var(--color-success)" />
                <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>No obvious high-risk scam triggers or phishing indicators were identified.</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
