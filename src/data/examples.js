/**
 * Predefined Turing Machine configurations
 * Each machine is a complete definition ready to load.
 */

const EXAMPLES = [
  {
    name: 'Turing Machine — aⁿbⁿ Recognizer',
    description: 'Classic TM that accepts strings with equal number of a\'s followed by b\'s (e.g. aabb ✓, aab ✗)',
    inputPlaceholder: 'aabb',
    definition: {
      states: ['q0', 'q1', 'q2', 'q3', 'q_accept', 'q_reject'],
      inputAlphabet: ['a', 'b'],
      tapeAlphabet: ['a', 'b', 'X', 'Y', '␣'],
      startState: 'q0',
      acceptStates: ['q_accept'],
      rejectStates: ['q_reject'],
      transitions: {
        'q0,a': { writeSymbol: 'X', direction: 'R', nextState: 'q1' },
        'q0,Y': { writeSymbol: 'Y', direction: 'R', nextState: 'q3' },
        'q0,␣': { writeSymbol: '␣', direction: 'R', nextState: 'q_accept' },
        'q0,b': { writeSymbol: 'b', direction: 'R', nextState: 'q_reject' },
        'q1,a': { writeSymbol: 'a', direction: 'R', nextState: 'q1' },
        'q1,Y': { writeSymbol: 'Y', direction: 'R', nextState: 'q1' },
        'q1,b': { writeSymbol: 'Y', direction: 'L', nextState: 'q2' },
        'q1,␣': { writeSymbol: '␣', direction: 'R', nextState: 'q_reject' },
        'q2,a': { writeSymbol: 'a', direction: 'L', nextState: 'q2' },
        'q2,Y': { writeSymbol: 'Y', direction: 'L', nextState: 'q2' },
        'q2,X': { writeSymbol: 'X', direction: 'R', nextState: 'q0' },
        'q3,Y': { writeSymbol: 'Y', direction: 'R', nextState: 'q3' },
        'q3,␣': { writeSymbol: '␣', direction: 'R', nextState: 'q_accept' },
        'q3,a': { writeSymbol: 'a', direction: 'R', nextState: 'q_reject' },
        'q3,b': { writeSymbol: 'b', direction: 'R', nextState: 'q_reject' },
      },
    },
  },
  {
    name: 'Binary Incrementer',
    description: 'Increments a binary number by 1 (e.g. 1011 → 1100)',
    inputPlaceholder: '1011',
    definition: {
      states: ['q0', 'q_carry', 'q_done', 'q_accept'],
      inputAlphabet: ['0', '1'],
      tapeAlphabet: ['0', '1', '␣'],
      startState: 'q0',
      acceptStates: ['q_accept'],
      rejectStates: [],
      transitions: {
        'q0,0': { writeSymbol: '0', direction: 'R', nextState: 'q0' },
        'q0,1': { writeSymbol: '1', direction: 'R', nextState: 'q0' },
        'q0,␣': { writeSymbol: '␣', direction: 'L', nextState: 'q_carry' },
        'q_carry,1': { writeSymbol: '0', direction: 'L', nextState: 'q_carry' },
        'q_carry,0': { writeSymbol: '1', direction: 'L', nextState: 'q_done' },
        'q_carry,␣': { writeSymbol: '1', direction: 'L', nextState: 'q_done' },
        'q_done,0': { writeSymbol: '0', direction: 'L', nextState: 'q_done' },
        'q_done,1': { writeSymbol: '1', direction: 'L', nextState: 'q_done' },
        'q_done,␣': { writeSymbol: '␣', direction: 'R', nextState: 'q_accept' },
      },
    },
  },
];

export default EXAMPLES;
