# Turing Machine Simulator

An interactive, educational Turing Machine Simulator built with React, Tailwind CSS, Framer Motion, and ReactFlow. Define custom machines, watch them execute step-by-step, and visualize state transitions.

## Features

- **Table-based rule editor** — define transitions visually with dropdowns (no raw JSON editing)
- **Animated infinite tape** — smooth Framer Motion animations, auto-scrolling head, glow effects
- **State transition diagram** — interactive ReactFlow graph with draggable nodes
- **Step-by-step execution** — step forward, step back, auto-run with speed control
- **Validation** — real-time error messages for invalid configurations
- **Import/Export** — save and load machine definitions as JSON files
- **Mocha & Vanilla theme** — warm, elegant dark-mode UI

## Setup

```bash
# Navigate to project directory
cd "TAFL NEW"

# Install dependencies
npm install

# Start development server
npm run dev
# Opens at http://localhost:5173/

# Production build
npm run build
```

## How to Use

### 1. Define Your Machine
1. **Add States** — Type state names (e.g. `q0`, `q1`, `q_accept`) and click "+ Add"
2. **Add Input Alphabet** — Add symbols your machine reads (e.g. `0`, `1`)
3. **Add Tape Alphabet** — Extra symbols the machine can write (blank `␣` is included automatically)
4. **Set Special States** — Choose start, accept, and reject states from dropdowns
5. **Add Transition Rules** — Use the table form:
   - Select current state, read symbol, write symbol, direction (L/R/S), and next state
   - Click "+ Add" to add the rule to the table

### 2. Load and Run
1. Enter your initial tape input string
2. Click **"Load Machine"**
3. Use controls:
   - **Run** — execute until halt
   - **Step** — execute one transition
   - **Back** — revert one step
   - **Pause** — pause auto-run
   - **Reset** — clear simulation
4. Adjust the speed slider (50ms–1000ms)

### 3. Visualize
- **Visualization tab** — Watch the tape, current state, and transition history
- **State Diagram tab** — See the interactive state transition graph

## Sample Machine: Binary Incrementer

Add this configuration to test:

| Setting | Value |
|---------|-------|
| States | `q0`, `q_carry`, `q_done`, `q_accept` |
| Input Alphabet | `0`, `1` |
| Start State | `q0` |
| Accept States | `q_accept` |

**Transition Rules:**

| State | Read | Write | Dir | Next |
|-------|------|-------|-----|------|
| q0 | 0 | 0 | R | q0 |
| q0 | 1 | 1 | R | q0 |
| q0 | ␣ | ␣ | L | q_carry |
| q_carry | 1 | 0 | L | q_carry |
| q_carry | 0 | 1 | L | q_done |
| q_carry | ␣ | 1 | L | q_done |
| q_done | 0 | 0 | L | q_done |
| q_done | 1 | 1 | L | q_done |
| q_done | ␣ | ␣ | R | q_accept |

**Input:** `1011` → **Output:** `1100` (increments 11 to 12 in binary)

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| Vite 8 | Build tool |
| React 19 | UI framework |
| Tailwind CSS 3 | Styling |
| Framer Motion | Animations |
| Zustand | State management |
| ReactFlow (@xyflow/react) | State diagram |

## Project Structure

```
src/
├── main.jsx                    # Entry point
├── App.jsx                     # Root layout (split panel + tabs)
├── index.css                   # Tailwind + mocha/vanilla theme
├── engine/turingMachine.js     # Pure-function TM simulation engine
├── store/useMachineStore.js    # Zustand state management
├── utils/validation.js         # Machine definition validator
└── components/
    ├── ConfigPanel.jsx         # Table-based rule editor + config
    ├── Tape.jsx                # Animated tape visualization
    ├── Controls.jsx            # Run/Step/Back/Pause/Reset + speed
    ├── StateDisplay.jsx        # Current state + status + transition
    ├── DebugPanel.jsx          # Transition history log
    └── StateGraph.jsx          # Interactive state diagram
```

## Data Format

Machine definitions use this JSON format:

```json
{
  "states": ["q0", "q1", "q_accept"],
  "inputAlphabet": ["0", "1"],
  "tapeAlphabet": ["0", "1", "␣"],
  "startState": "q0",
  "acceptStates": ["q_accept"],
  "rejectStates": [],
  "transitions": {
    "q0,0": { "writeSymbol": "1", "direction": "R", "nextState": "q1" },
    "q0,1": { "writeSymbol": "0", "direction": "R", "nextState": "q0" }
  }
}
```
