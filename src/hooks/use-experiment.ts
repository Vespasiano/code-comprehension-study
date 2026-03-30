import { create } from 'zustand';
import { SNIPPETS, EXPOSURE_TIMES } from '@/lib/constants';

interface ExperimentState {
  phase: string;
  isPractice: boolean;
  currentTrialIndex: number;
  randomizedOrder: number[];
  results: any[];
  setPhase: (phase: string) => void;
  repeatPractice: () => void;
  startRealExperiment: () => void;
  startPhase2: () => void;
  saveResult: (answer: string, timeToAnswerMs: number) => void;
  nextTrial: () => void;
  reset: () => void;
}

export const useExperiment = create<ExperimentState>((set, get) => ({
  phase: 'REQUIREMENTS',
  isPractice: true,
  currentTrialIndex: 0,
  randomizedOrder: [],
  results: [],

  setPhase: (phase) => set({ phase }),

  repeatPractice: () => set({
    phase: 'COUNTDOWN',
    isPractice: true,
    currentTrialIndex: 0,
  }),

  startRealExperiment: () => {
    const order = [0, 1, 2, 3].sort(() => Math.random() - 0.5);
    set({
      randomizedOrder: order,
      isPractice: false,
      currentTrialIndex: 0,
      phase: 'COUNTDOWN',
      results: [],
    });
  },

  startPhase2: () => set({
    currentTrialIndex: 4,
    phase: 'COUNTDOWN',
  }),

  saveResult: (answer, timeToAnswerMs) => {
    const { results, currentTrialIndex, randomizedOrder, isPractice } = get();
    if (isPractice) return;

    const snippetIdx = randomizedOrder[currentTrialIndex % 4];
    const result = {
      trialNumber: currentTrialIndex + 1,
      snippetId: SNIPPETS[snippetIdx].id,
      isDiff: currentTrialIndex >= 4,
      exposureTime: EXPOSURE_TIMES[currentTrialIndex % 4],
      answer,
      timeToAnswerMs,
      timestamp: new Date().toISOString(),
    };
    set({ results: [...results, result] });
  },

  nextTrial: () => {
    const { currentTrialIndex, isPractice } = get();

    if (isPractice) return; // practice flow is handled by QuestionsPage buttons

    if (currentTrialIndex === 3) {
      set({ phase: 'TRANSITION' });
    } else if (currentTrialIndex < 7) {
      set({ currentTrialIndex: currentTrialIndex + 1, phase: 'COUNTDOWN' });
    } else {
      set({ phase: 'SUMMARY' });
    }
  },

  reset: () => set({
    phase: 'REQUIREMENTS',
    isPractice: true,
    currentTrialIndex: 0,
    randomizedOrder: [],
    results: [],
  }),
}));