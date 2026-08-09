import React, { createContext, useContext, useState, useEffect } from 'react';
import { getStoredProgress, saveStoredProgress, clearStoredProgress } from '../utils/storage';
import confetti from 'canvas-confetti';

const ProgressContext = createContext();

export const ProgressProvider = ({ children }) => {
  const [progress, setProgress] = useState(getStoredProgress);

  useEffect(() => {
    saveStoredProgress(progress);
  }, [progress]);

  const fireConfetti = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (e) {
      // Ignore if canvas-confetti fails
    }
  };

  const markLessonComplete = (topicId, lessonId) => {
    setProgress(prev => {
      const alreadyDone = prev.completedLessons.includes(lessonId);
      if (alreadyDone) return prev;
      
      const updatedLessons = [...prev.completedLessons, lessonId];
      let updatedBadges = [...prev.unlockedBadges];

      // Auto-unlock topic master badge if 3 lessons completed
      if (updatedLessons.length >= 3 && !updatedBadges.includes('quick_learner')) {
        updatedBadges.push('quick_learner');
        fireConfetti();
      }

      return {
        ...prev,
        completedLessons: updatedLessons,
        unlockedBadges: updatedBadges,
        lastActiveDate: new Date().toISOString()
      };
    });
  };

  const recordQuizScore = (quizId, score, total) => {
    setProgress(prev => {
      const isPerfect = score === total;
      const updatedScores = {
        ...prev.quizScores,
        [quizId]: { score, total, completedAt: new Date().toISOString() }
      };

      let updatedBadges = [...prev.unlockedBadges];
      if (isPerfect && !updatedBadges.includes('quiz_master')) {
        updatedBadges.push('quiz_master');
        fireConfetti();
      }

      return {
        ...prev,
        quizScores: updatedScores,
        unlockedBadges: updatedBadges
      };
    });
  };

  const completeScenario = (scenarioId) => {
    setProgress(prev => {
      if (prev.completedScenarios.includes(scenarioId)) return prev;

      const updatedScenarios = [...prev.completedScenarios, scenarioId];
      let updatedBadges = [...prev.unlockedBadges];

      if (!updatedBadges.includes('detective_badge')) {
        updatedBadges.push('detective_badge');
        fireConfetti();
      }

      return {
        ...prev,
        completedScenarios: updatedScenarios,
        unlockedBadges: updatedBadges
      };
    });
  };

  const toggleChecklistItem = (key) => {
    setProgress(prev => ({
      ...prev,
      checklistState: {
        ...prev.checklistState,
        [key]: !prev.checklistState[key]
      }
    }));
  };

  const resetAllProgress = () => {
    clearStoredProgress();
    setProgress(getStoredProgress());
  };

  return (
    <ProgressContext.Provider
      value={{
        progress,
        markLessonComplete,
        recordQuizScore,
        completeScenario,
        toggleChecklistItem,
        resetAllProgress,
        fireConfetti
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
};

export const useProgress = () => {
  const context = useContext(ProgressContext);
  if (!context) throw new Error('useProgress must be used within ProgressProvider');
  return context;
};
