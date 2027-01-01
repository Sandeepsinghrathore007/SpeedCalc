import { create } from 'zustand';
import { ModuleTab, WeakSpotRecord } from '../types';
import { audioEngine } from '../utils/audioEngine';

interface GameState {
  // Navigation & UI
  activeView: 'home' | 'practice';
  activeTab: ModuleTab;
  sidebarOpen: boolean;
  soundEnabled: boolean;
  showMobileNumpad: boolean;

  // Modals
  activeModal: 'hint' | 'audit' | 'redrill' | 'shortcuts' | null;
  hintData: {
    heading: string;
    tag: string;
    formula: string;
    explanation: string;
  } | null;

  // Practice Metrics
  totalAttempts: number;
  totalErrors: number;
  responseTimes: number[];
  errorLog: WeakSpotRecord[];

  // Session Timer
  timerDuration: number; // in seconds (0 = Stopwatch)
  timerRemaining: number;
  timerElapsed: number;
  isTimerRunning: boolean;

  // Actions
  setActiveTab: (tab: ModuleTab) => void;
  showPracticeChooser: () => void;
  toggleSidebar: () => void;
  closeSidebar: () => void;
  toggleSound: () => void;
  setShowMobileNumpad: (show: boolean) => void;
  openModal: (modal: 'hint' | 'audit' | 'redrill' | 'shortcuts', hintPayload?: any) => void;
  closeModal: () => void;

  // Practice Tracking Actions
  recordAttempt: (isCorrect: boolean, responseTime: number, weakSpotData?: Omit<WeakSpotRecord, 'id' | 'timestamp'>) => void;

  // Timer Actions
  setTimerDuration: (seconds: number) => void;
  startTimer: () => void;
  pauseTimer: () => void;
  tickTimer: () => void;
  resetTimer: () => void;

  // Reset Progress
  resetAllProgress: () => void;
}

const STORAGE_KEY = 'speedmath_pro_gamestate_v2';

function loadInitialState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        totalAttempts: parsed.totalAttempts || 0,
        totalErrors: parsed.totalErrors || 0,
        responseTimes: Array.isArray(parsed.responseTimes) ? parsed.responseTimes : [],
        errorLog: Array.isArray(parsed.errorLog) ? parsed.errorLog : [],
        timerDuration: typeof parsed.timerDuration === 'number' ? parsed.timerDuration : 300,
        timerRemaining: typeof parsed.timerRemaining === 'number' ? parsed.timerRemaining : 300,
        timerElapsed: parsed.timerElapsed || 0,
        activeTab: parsed.activeTab || 'tables',
      };
    }
  } catch (err) {
    console.error('Failed to parse saved game state:', err);
  }
  return null;
}

const initialPersisted = loadInitialState();

export const useGameStore = create<GameState>((set, get) => ({
  activeView: 'home',
  activeTab: initialPersisted?.activeTab || 'tables',
  sidebarOpen: false,
  soundEnabled: audioEngine.isEnabled(),
  showMobileNumpad: true,
  activeModal: null,
  hintData: null,

  totalAttempts: initialPersisted?.totalAttempts || 0,
  totalErrors: initialPersisted?.totalErrors || 0,
  responseTimes: initialPersisted?.responseTimes || [],
  errorLog: initialPersisted?.errorLog || [],

  timerDuration: initialPersisted?.timerDuration ?? 300,
  timerRemaining: initialPersisted?.timerRemaining ?? 300,
  timerElapsed: initialPersisted?.timerElapsed || 0,
  isTimerRunning: false,

  setActiveTab: (tab) => {
    set({
      activeTab: tab,
      activeView: 'practice',
      activeModal: null,
      showMobileNumpad: tab !== 'primes' && tab !== 'trigonometry',
    });
    get().closeSidebar();
    saveState();
    if (
      typeof document !== 'undefined' &&
      !document.fullscreenElement &&
      !window.matchMedia?.('(display-mode: standalone)').matches &&
      document.documentElement.requestFullscreen
    ) {
      document.documentElement.requestFullscreen().catch(() => {});
    }
  },

  showPracticeChooser: () => {
    set({ activeView: 'home', activeModal: null });
    get().closeSidebar();
    if (
      typeof document !== 'undefined' &&
      document.fullscreenElement &&
      document.exitFullscreen
    ) {
      document.exitFullscreen().catch(() => {});
    }
  },

  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  closeSidebar: () => set({ sidebarOpen: false }),

  toggleSound: () => {
    const next = !get().soundEnabled;
    audioEngine.setSoundEnabled(next);
    set({ soundEnabled: next });
    if (next) audioEngine.playSuccess();
  },

  setShowMobileNumpad: (show) => set({ showMobileNumpad: show }),

  openModal: (modal, hintPayload) => set({ activeModal: modal, hintData: hintPayload || null }),
  closeModal: () => set({ activeModal: null }),

  recordAttempt: (isCorrect, responseTime, weakSpotData) => {
    const state = get();
    const newTotalAttempts = state.totalAttempts + 1;
    const newResponseTimes = [...state.responseTimes.slice(-199), responseTime];

    if (isCorrect) {
      audioEngine.playSuccess();
      set({
        totalAttempts: newTotalAttempts,
        responseTimes: newResponseTimes,
      });
    } else {
      audioEngine.playError();
      const newErrors = state.totalErrors + 1;
      let newLog = [...state.errorLog];

      if (weakSpotData) {
        newLog.unshift({
          ...weakSpotData,
          id: `${Date.now()}-${Math.random()}`,
          timestamp: Date.now(),
        });
        if (newLog.length > 100) newLog = newLog.slice(0, 100);
      }

      set({
        totalAttempts: newTotalAttempts,
        totalErrors: newErrors,
        responseTimes: newResponseTimes,
        errorLog: newLog,
      });
    }

    saveState();
  },

  setTimerDuration: (seconds) => {
    set({
      timerDuration: seconds,
      timerRemaining: seconds,
      timerElapsed: 0,
      isTimerRunning: false,
    });
    saveState();
  },

  startTimer: () => set({ isTimerRunning: true }),
  pauseTimer: () => set({ isTimerRunning: false }),

  tickTimer: () => {
    const { timerDuration, timerRemaining, timerElapsed, isTimerRunning } = get();
    if (!isTimerRunning) return;

    if (timerDuration === 0) {
      // Stopwatch mode
      set({ timerElapsed: timerElapsed + 1 });
    } else {
      // Countdown mode
      if (timerRemaining > 1) {
        set({
          timerRemaining: timerRemaining - 1,
          timerElapsed: timerElapsed + 1,
        });
      } else {
        // Timer Finished
        set({
          timerRemaining: 0,
          timerElapsed: timerElapsed + 1,
          isTimerRunning: false,
          activeModal: 'audit',
        });
        audioEngine.playSuccess();
      }
    }
  },

  resetTimer: () => {
    const duration = get().timerDuration;
    set({
      timerRemaining: duration,
      timerElapsed: 0,
      isTimerRunning: false,
    });
  },

  resetAllProgress: () => {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem('speedmath_sound');
    set({
      totalAttempts: 0,
      totalErrors: 0,
      responseTimes: [],
      errorLog: [],
      timerRemaining: 300,
      timerElapsed: 0,
      isTimerRunning: false,
    });
  },
}));

function saveState() {
  try {
    const s = useGameStore.getState();
    const data = {
      totalAttempts: s.totalAttempts,
      totalErrors: s.totalErrors,
      responseTimes: s.responseTimes.slice(-50),
      errorLog: s.errorLog.slice(0, 50),
      timerDuration: s.timerDuration,
      timerRemaining: s.timerRemaining,
      timerElapsed: s.timerElapsed,
      activeTab: s.activeTab,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.warn('LocalStorage error:', e);
  }
}
