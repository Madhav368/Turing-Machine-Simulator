/**
 * Validates a Turing Machine definition object.
 * Returns { valid: boolean, errors: string[] }
 */
export function validateMachine(def) {
  const errors = [];

  if (!def) {
    return { valid: false, errors: ['Machine definition is empty.'] };
  }

  // Required fields
  if (!Array.isArray(def.states) || def.states.length === 0) {
    errors.push('At least one state is required.');
  }

  if (!def.startState) {
    errors.push('Start state is required.');
  } else if (Array.isArray(def.states) && !def.states.includes(def.startState)) {
    errors.push(`Start state "${def.startState}" is not in the states list.`);
  }

  if (!Array.isArray(def.acceptStates) || def.acceptStates.length === 0) {
    errors.push('At least one accept state is required.');
  } else if (Array.isArray(def.states)) {
    for (const s of def.acceptStates) {
      if (!def.states.includes(s)) {
        errors.push(`Accept state "${s}" is not in the states list.`);
      }
    }
  }

  if (!Array.isArray(def.rejectStates)) {
    // reject states are optional but should be an array if present
    // we'll allow empty
  } else if (Array.isArray(def.states)) {
    for (const s of def.rejectStates) {
      if (!def.states.includes(s)) {
        errors.push(`Reject state "${s}" is not in the states list.`);
      }
    }
  }

  if (!Array.isArray(def.inputAlphabet) || def.inputAlphabet.length === 0) {
    errors.push('Input alphabet must have at least one symbol.');
  }

  if (!Array.isArray(def.tapeAlphabet) || def.tapeAlphabet.length === 0) {
    errors.push('Tape alphabet must have at least one symbol.');
  }

  // Input alphabet should be subset of tape alphabet
  if (Array.isArray(def.inputAlphabet) && Array.isArray(def.tapeAlphabet)) {
    for (const sym of def.inputAlphabet) {
      if (!def.tapeAlphabet.includes(sym)) {
        errors.push(`Input symbol "${sym}" is not in the tape alphabet.`);
      }
    }
  }

  // Validate transitions
  if (!def.transitions || typeof def.transitions !== 'object') {
    errors.push('Transitions must be defined.');
  } else {
    for (const [key, val] of Object.entries(def.transitions)) {
      const parts = key.split(',');
      if (parts.length !== 2) {
        errors.push(`Invalid transition key "${key}". Expected format: "state,symbol".`);
        continue;
      }
      const [state, readSym] = parts;

      if (Array.isArray(def.states) && !def.states.includes(state)) {
        errors.push(`Transition references unknown state "${state}".`);
      }
      if (Array.isArray(def.tapeAlphabet) && !def.tapeAlphabet.includes(readSym)) {
        errors.push(`Transition reads unknown symbol "${readSym}".`);
      }
      if (!val.writeSymbol) {
        errors.push(`Transition (${key}) is missing write symbol.`);
      } else if (Array.isArray(def.tapeAlphabet) && !def.tapeAlphabet.includes(val.writeSymbol)) {
        errors.push(`Transition (${key}) writes unknown symbol "${val.writeSymbol}".`);
      }
      if (!['L', 'R', 'S'].includes(val.direction)) {
        errors.push(`Transition (${key}) has invalid direction "${val.direction}". Use L, R, or S.`);
      }
      if (!val.nextState) {
        errors.push(`Transition (${key}) is missing next state.`);
      } else if (Array.isArray(def.states) && !def.states.includes(val.nextState)) {
        errors.push(`Transition (${key}) goes to unknown state "${val.nextState}".`);
      }
    }
  }

  return { valid: errors.length === 0, errors };
}
