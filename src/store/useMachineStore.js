import { create } from 'zustand';
import { initializeMachine, step, BLANK } from '../engine/turingMachine';
import { validateMachine } from '../utils/validation';

const defaultDefinition = {
  states: [],
  inputAlphabet: [],
  tapeAlphabet: ['␣'],
  startState: '',
  acceptStates: [],
  rejectStates: [],
  transitions: {},
};

const useMachineStore = create((set, get) => ({
  // Machine definition
  definition: { ...defaultDefinition },

  // Input string
  inputString: '',

  // Simulation state
  snapshot: null,
  history: [],
  runStatus: 'idle', // 'idle' | 'running' | 'paused' | 'halted'
  speed: 300, // ms between steps
  intervalId: null,

  // Validation
  validationErrors: [],

  // Transition history log
  transitionLog: [],

  // --- Actions ---

  setDefinition: (def) => {
    set({ definition: { ...def } });
  },

  updateDefinition: (partial) => {
    set((s) => ({ definition: { ...s.definition, ...partial } }));
  },

  setInputString: (str) => set({ inputString: str }),

  setSpeed: (speed) => set({ speed }),

  // Validate and load machine
  loadMachine: () => {
    const { definition, inputString } = get();
    const result = validateMachine(definition);
    if (!result.valid) {
      set({ validationErrors: result.errors });
      return false;
    }
    const snapshot = initializeMachine(definition, inputString);
    set({
      snapshot,
      history: [],
      runStatus: 'idle',
      validationErrors: [],
      transitionLog: [],
    });
    return true;
  },

  // Single step
  stepOnce: () => {
    const { snapshot, definition, history, transitionLog, runStatus } = get();
    if (!snapshot) return;
    if (['accepted', 'rejected', 'halted'].includes(snapshot.status)) {
      get().stopRun();
      return;
    }

    const newSnapshot = step(snapshot, definition);
    const newLog = newSnapshot.lastTransition
      ? [...transitionLog, { step: newSnapshot.stepCount, ...newSnapshot.lastTransition }]
      : transitionLog;

    set({
      snapshot: newSnapshot,
      history: [...history, snapshot],
      transitionLog: newLog,
      runStatus: ['accepted', 'rejected', 'halted'].includes(newSnapshot.status)
        ? 'halted'
        : (runStatus === 'idle' ? 'paused' : runStatus),
    });
  },

  // Step back
  stepBack: () => {
    const { history, transitionLog } = get();
    if (history.length === 0) return;
    const prevSnapshot = history[history.length - 1];
    set({
      snapshot: prevSnapshot,
      history: history.slice(0, -1),
      transitionLog: transitionLog.slice(0, -1),
      runStatus: 'paused',
    });
  },

  // Auto-run
  startRun: () => {
    const { runStatus, intervalId } = get();
    if (intervalId) clearInterval(intervalId);

    const id = setInterval(() => {
      const { snapshot } = get();
      if (!snapshot || ['accepted', 'rejected', 'halted'].includes(snapshot.status)) {
        get().stopRun();
        return;
      }
      get().stepOnce();
    }, get().speed);

    set({ runStatus: 'running', intervalId: id });
  },

  // Pause
  pauseRun: () => {
    const { intervalId } = get();
    if (intervalId) clearInterval(intervalId);
    set({ runStatus: 'paused', intervalId: null });
  },

  // Stop
  stopRun: () => {
    const { intervalId } = get();
    if (intervalId) clearInterval(intervalId);
    set({ runStatus: 'halted', intervalId: null });
  },

  // Reset
  reset: () => {
    const { intervalId } = get();
    if (intervalId) clearInterval(intervalId);
    set({
      snapshot: null,
      history: [],
      runStatus: 'idle',
      intervalId: null,
      transitionLog: [],
      validationErrors: [],
    });
  },

  // Import machine from JSON
  importMachine: (json) => {
    try {
      const parsed = JSON.parse(json);
      const result = validateMachine(parsed);
      if (!result.valid) {
        set({ validationErrors: result.errors });
        return false;
      }
      set({
        definition: parsed,
        validationErrors: [],
        snapshot: null,
        history: [],
        runStatus: 'idle',
        transitionLog: [],
      });
      return true;
    } catch (e) {
      set({ validationErrors: [`Invalid JSON: ${e.message}`] });
      return false;
    }
  },

  // Export machine as JSON string
  exportMachine: () => {
    return JSON.stringify(get().definition, null, 2);
  },
}));

export default useMachineStore;
