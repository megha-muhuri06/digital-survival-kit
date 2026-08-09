const PRIMARY_STORAGE_KEY = 'netwise_progress_v1';
const LEGACY_STORAGE_KEY = 'digital_survival_kit_progress_v1';

const defaultProgress = {
  completedLessons: [],
  quizScores: {}, // { quizId: { score, total, completedAt } }
  completedScenarios: [],
  unlockedBadges: [],
  streak: 1,
  lastActiveDate: new Date().toISOString(),
  checklistState: {
    enable2FA: false,
    usePasswordManager: false,
    checkAppPermissions: false,
    backupData: false,
    autoUpdatesOn: false,
    verifyLinksBeforeClicking: false
  }
};

export const getStoredProgress = () => {
  try {
    const data = localStorage.getItem(PRIMARY_STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!data) return defaultProgress;
    const parsed = JSON.parse(data);
    return { ...defaultProgress, ...parsed };
  } catch (e) {
    console.error('Error reading LocalStorage progress:', e);
    return defaultProgress;
  }
};

export const saveStoredProgress = (progress) => {
  try {
    localStorage.setItem(PRIMARY_STORAGE_KEY, JSON.stringify(progress));
  } catch (e) {
    console.error('Error saving LocalStorage progress:', e);
  }
};

export const clearStoredProgress = () => {
  try {
    localStorage.removeItem(PRIMARY_STORAGE_KEY);
    localStorage.removeItem(LEGACY_STORAGE_KEY);
  } catch (e) {
    console.error('Error resetting progress:', e);
  }
};
