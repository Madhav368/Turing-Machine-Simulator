/**
 * Turing Machine Engine — Pure-function simulation
 * 
 * A snapshot represents the full machine state at one point in time:
 * { tape: string[], headPos: number, currentState: string, status: string, stepCount: number, lastTransition: object|null }
 * 
 * Status values: 'idle' | 'running' | 'accepted' | 'rejected' | 'halted'
 */

const BLANK = '␣';

/**
 * Create the initial machine snapshot from a definition and input string.
 */
export function initializeMachine(definition, input) {
  const padding = 10;
  const inputChars = input.length > 0 ? input.split('') : [];
  const tape = [
    ...Array(padding).fill(BLANK),
    ...inputChars,
    ...Array(padding).fill(BLANK),
  ];

  return {
    tape,
    headPos: padding, // head starts at first input character
    currentState: definition.startState,
    status: 'idle',
    stepCount: 0,
    lastTransition: null,
  };
}

/**
 * Execute one step of the Turing Machine.
 * Returns a new snapshot (immutable).
 */
export function step(snapshot, definition) {
  const { tape, headPos, currentState, status } = snapshot;

  // If already halted, return as-is
  if (status === 'accepted' || status === 'rejected' || status === 'halted') {
    return snapshot;
  }

  // Check if current state is accept/reject
  if (definition.acceptStates.includes(currentState)) {
    return { ...snapshot, status: 'accepted' };
  }
  if (definition.rejectStates.includes(currentState)) {
    return { ...snapshot, status: 'rejected' };
  }

  // Read symbol under head
  const readSymbol = tape[headPos] ?? BLANK;

  // Look up transition
  const key = `${currentState},${readSymbol}`;
  const transition = definition.transitions[key];

  if (!transition) {
    // Undefined transition → halt
    return {
      ...snapshot,
      status: 'halted',
      lastTransition: {
        from: currentState,
        read: readSymbol,
        write: null,
        direction: null,
        to: null,
        error: `No transition defined for (${currentState}, ${readSymbol})`,
      },
    };
  }

  const { writeSymbol, direction, nextState } = transition;

  // Write symbol
  const newTape = [...tape];
  newTape[headPos] = writeSymbol;

  // Move head
  let newHeadPos = headPos;
  if (direction === 'R') newHeadPos++;
  else if (direction === 'L') newHeadPos--;
  // 'S' = stay

  // Expand tape if needed
  if (newHeadPos < 0) {
    newTape.unshift(...Array(10).fill(BLANK));
    newHeadPos += 10;
  }
  if (newHeadPos >= newTape.length) {
    newTape.push(...Array(10).fill(BLANK));
  }

  const newSnapshot = {
    tape: newTape,
    headPos: newHeadPos,
    currentState: nextState,
    status: 'running',
    stepCount: snapshot.stepCount + 1,
    lastTransition: {
      from: currentState,
      read: readSymbol,
      write: writeSymbol,
      direction,
      to: nextState,
      error: null,
    },
  };

  // Check if new state is accept/reject
  if (definition.acceptStates.includes(nextState)) {
    newSnapshot.status = 'accepted';
  } else if (definition.rejectStates.includes(nextState)) {
    newSnapshot.status = 'rejected';
  }

  return newSnapshot;
}

export { BLANK };
