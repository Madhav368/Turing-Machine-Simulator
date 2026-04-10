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




    "q0,1": { "writeSymbol": "0", "direction": "R", "nextState": "q0" }
  }
}
```
