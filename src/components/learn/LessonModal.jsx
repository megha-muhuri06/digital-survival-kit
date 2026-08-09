import React, { useState } from 'react';
import { X, CheckCircle2, AlertCircle, ArrowRight, ArrowLeft, Award, HelpCircle, Lightbulb, Sparkles } from 'lucide-react';
import { QUIZZES } from '../../data/quizzes';
import { useProgress } from '../../context/ProgressContext';

export const LessonModal = ({ topic, onClose }) => {
  const [activeLessonIdx, setActiveLessonIdx] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState(null);
  const [submittedAnswer, setSubmittedAnswer] = useState(false);
  const { markLessonComplete, recordQuizScore, fireConfetti } = useProgress();

  if (!topic) return null;

  const currentLesson = topic.lessons[activeLessonIdx];
  const topicQuizzes = QUIZZES[topic.id] || [];
  const currentQuiz = topicQuizzes[activeLessonIdx] || topicQuizzes[0];

  const handleSelectOption = (optId) => {
    if (submittedAnswer) return;
    setSelectedOptionId(optId);
  };

  const handleSubmitQuiz = () => {
    if (!selectedOptionId) return;
    setSubmittedAnswer(true);

    const selectedOpt = currentQuiz.options.find(o => o.id === selectedOptionId);
    if (selectedOpt && selectedOpt.isCorrect) {
      markLessonComplete(topic.id, currentLesson.id);
      recordQuizScore(topic.id, 1, 1);
      fireConfetti();
    }
  };

  const handleNextLesson = () => {
    if (activeLessonIdx < topic.lessons.length - 1) {
      setActiveLessonIdx(prev => prev + 1);
      setSelectedOptionId(null);
      setSubmittedAnswer(false);
    } else {
      onClose();
    }
  };

  const handlePrevLesson = () => {
    if (activeLessonIdx > 0) {
      setActiveLessonIdx(prev => prev - 1);
      setSelectedOptionId(null);
      setSubmittedAnswer(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close lesson modal">
          <X size={20} />
        </button>

        {/* Header */}
        <div style={{ marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border-subtle)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
            <span className="badge badge-teal">{topic.category}</span>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-subtle)' }}>
              Lesson {activeLessonIdx + 1} of {topic.lessons.length}
            </span>
          </div>
          <h2>{topic.title}</h2>
        </div>

        {/* Lesson Body */}
        <div style={{ marginBottom: '2rem' }}>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--color-primary)' }}>
            {currentLesson.title}
          </h3>
          <p style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-subtle)', marginBottom: '1.25rem' }}>
            {currentLesson.subtitle}
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', lineHeight: 1.7, fontSize: '1.025rem' }}>
            {currentLesson.content.map((pText, i) => (
              <p key={i}>{pText}</p>
            ))}
          </div>

          {/* Key Takeaway */}
          <div className="callout-box" style={{ marginTop: '1.5rem', borderColor: 'var(--color-accent-teal)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, color: 'var(--color-accent-teal)', marginBottom: '0.35rem' }}>
              <CheckCircle2 size={18} /> Key Takeaway
            </div>
            <p style={{ margin: 0, color: 'var(--text-main)', fontWeight: 500 }}>
              {currentLesson.keyTakeaway}
            </p>
          </div>

          {/* Pro Tip */}
          {currentLesson.proTip && (
            <div className="callout-box" style={{ borderColor: 'var(--color-accent-amber)', background: 'var(--color-accent-amber-light)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, color: 'var(--color-accent-amber)', marginBottom: '0.35rem' }}>
                <Lightbulb size={18} /> Pro Tip
              </div>
              <p style={{ margin: 0, color: 'var(--text-main)', fontWeight: 500 }}>
                {currentLesson.proTip}
              </p>
            </div>
          )}
        </div>

        {/* Interactive End-of-Lesson Quiz */}
        {currentQuiz && (
          <div style={{ background: 'var(--bg-subtle)', padding: '1.75rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-subtle)', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <HelpCircle size={20} color="var(--color-primary)" />
              <h4 style={{ fontSize: '1.1rem' }}>Knowledge Check Quiz</h4>
            </div>

            <p style={{ fontWeight: 600, fontSize: '1.05rem', marginBottom: '1.25rem', color: 'var(--text-main)' }}>
              {currentQuiz.question}
            </p>

            <div>
              {currentQuiz.options.map((opt) => {
                let statusClass = '';
                if (selectedOptionId === opt.id) statusClass = 'selected';
                if (submittedAnswer) {
                  if (opt.isCorrect) statusClass = 'correct';
                  else if (selectedOptionId === opt.id && !opt.isCorrect) statusClass = 'incorrect';
                }

                return (
                  <div
                    key={opt.id}
                    className={`quiz-option ${statusClass} ${submittedAnswer ? 'disabled' : ''}`}
                    onClick={() => handleSelectOption(opt.id)}
                  >
                    <div style={{ width: '22px', height: '22px', borderRadius: 'var(--radius-full)', border: '2px solid var(--border-medium)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 700 }}>
                      {opt.id.slice(-1)}
                    </div>
                    <div style={{ flex: 1 }}>{opt.text}</div>
                  </div>
                );
              })}
            </div>

            {!submittedAnswer ? (
              <button
                className="btn btn-primary"
                onClick={handleSubmitQuiz}
                disabled={!selectedOptionId}
                style={{ marginTop: '1rem', opacity: selectedOptionId ? 1 : 0.6 }}
              >
                Submit Answer
              </button>
            ) : (
              <div>
                {currentQuiz.options.map((opt) => {
                  if (selectedOptionId !== opt.id && !opt.isCorrect) return null;
                  const isCorrectAnswer = opt.isCorrect;
                  if (selectedOptionId === opt.id || opt.isCorrect) {
                    return (
                      <div
                        key={opt.id}
                        className={`explanation-box ${isCorrectAnswer ? 'success' : 'danger'}`}
                      >
                        {isCorrectAnswer ? <CheckCircle2 size={22} color="var(--color-success)" style={{ flexShrink: 0 }} /> : <AlertCircle size={22} color="var(--color-danger)" style={{ flexShrink: 0 }} />}
                        <div>
                          <div style={{ fontWeight: 700, marginBottom: '0.25rem' }}>
                            {isCorrectAnswer ? 'Correct!' : 'Not Quite Right'}
                          </div>
                          <p style={{ fontSize: '0.925rem', color: 'var(--text-main)', margin: 0 }}>
                            {opt.explanation}
                          </p>
                        </div>
                      </div>
                    );
                  }
                  return null;
                })}
              </div>
            )}
          </div>
        )}

        {/* Modal Navigation Buttons */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)' }}>
          <button
            className="btn btn-secondary"
            onClick={handlePrevLesson}
            disabled={activeLessonIdx === 0}
            style={{ opacity: activeLessonIdx === 0 ? 0.5 : 1 }}
          >
            <ArrowLeft size={18} /> Previous
          </button>

          <button className="btn btn-primary" onClick={handleNextLesson}>
            {activeLessonIdx < topic.lessons.length - 1 ? (
              <>Next Lesson <ArrowRight size={18} /></>
            ) : (
              <>Finish Topic <CheckCircle2 size={18} /></>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
