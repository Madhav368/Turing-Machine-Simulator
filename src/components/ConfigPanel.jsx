import React, { useState, useRef } from 'react';
import useMachineStore from '../store/useMachineStore';
import EXAMPLES from '../data/examples';

const BLANK = '␣';

export default function ConfigPanel() {
  const {
    definition,
    updateDefinition,
    setDefinition,
    inputString,
    setInputString,
    loadMachine,
    validationErrors,
    importMachine,
    exportMachine,
    reset,
    runStatus,
  } = useMachineStore();

  const [newState, setNewState] = useState('');
  const [newInputSym, setNewInputSym] = useState('');
  const [newTapeSym, setNewTapeSym] = useState('');
  const [newRule, setNewRule] = useState({ currentState: '', readSymbol: '', writeSymbol: '', direction: 'R', nextState: '' });
  const [errors, setErrors] = useState([]);
  const fileInputRef = useRef(null);
  const [selectedExample, setSelectedExample] = useState('');

  const isSimulating = runStatus !== 'idle';

  // --- Load Predefined Example ---
  const handleExampleSelect = (index) => {
    if (index === '') return;
    const example = EXAMPLES[Number(index)];
    if (!example) return;
    setDefinition(example.definition);
    setInputString(example.inputPlaceholder || '');
    setSelectedExample(index);
    setErrors([]);
  };

  // --- States Management ---
  const addState = () => {
    const s = newState.trim();
    if (!s) return;
    if (definition.states.includes(s)) return;
    updateDefinition({ states: [...definition.states, s] });
    setNewState('');
  };

  const removeState = (state) => {
    const newStates = definition.states.filter(s => s !== state);
    const updates = { states: newStates };
    if (definition.startState === state) updates.startState = '';
    if (definition.acceptStates.includes(state)) updates.acceptStates = definition.acceptStates.filter(s => s !== state);
    if (definition.rejectStates.includes(state)) updates.rejectStates = definition.rejectStates.filter(s => s !== state);
    // Remove transitions referencing this state
    const newTransitions = {};
    for (const [key, val] of Object.entries(definition.transitions)) {
      const [st] = key.split(',');
      if (st !== state && val.nextState !== state) {
        newTransitions[key] = val;
      }
    }
    updates.transitions = newTransitions;
    updateDefinition(updates);
  };

  // --- Alphabet Management ---
  const addInputSymbol = () => {
    const s = newInputSym.trim();
    if (!s || s === BLANK) return;
    if (definition.inputAlphabet.includes(s)) return;
    const updates = { inputAlphabet: [...definition.inputAlphabet, s] };
    if (!definition.tapeAlphabet.includes(s)) {
      updates.tapeAlphabet = [...definition.tapeAlphabet, s];
    }
    updateDefinition(updates);
    setNewInputSym('');
  };

  const removeInputSymbol = (sym) => {
    updateDefinition({ inputAlphabet: definition.inputAlphabet.filter(s => s !== sym) });
  };

  const addTapeSymbol = () => {
    const s = newTapeSym.trim();
    if (!s) return;
    if (definition.tapeAlphabet.includes(s)) return;
    updateDefinition({ tapeAlphabet: [...definition.tapeAlphabet, s] });
    setNewTapeSym('');
  };

  const removeTapeSymbol = (sym) => {
    if (sym === BLANK) return;
    if (definition.inputAlphabet.includes(sym)) return; // can't remove if it's in input alphabet
    updateDefinition({ tapeAlphabet: definition.tapeAlphabet.filter(s => s !== sym) });
  };

  // --- Transition Rules ---
  const addRule = () => {
    const { currentState, readSymbol, writeSymbol, direction, nextState } = newRule;
    if (!currentState || !readSymbol || !writeSymbol || !direction || !nextState) {
      setErrors(['All fields are required to add a transition rule.']);
      return;
    }
    const key = `${currentState},${readSymbol}`;
    const newTransitions = {
      ...definition.transitions,
      [key]: { writeSymbol, direction, nextState },
    };
    updateDefinition({ transitions: newTransitions });
    setNewRule({ currentState: '', readSymbol: '', writeSymbol: '', direction: 'R', nextState: '' });
    setErrors([]);
  };

  const removeRule = (key) => {
    const newTransitions = { ...definition.transitions };
    delete newTransitions[key];
    updateDefinition({ transitions: newTransitions });
  };

  // --- Load Machine ---
  const handleLoad = () => {
    const success = loadMachine();
    if (!success) {
      // errors will be set in the store
    }
  };

  // --- Import/Export ---
  const handleExport = () => {
    const json = exportMachine();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'turing-machine.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      importMachine(evt.target.result);
    };
    reader.readAsText(file);
  };

  const transitionEntries = Object.entries(definition.transitions);

  return (
    <div className="h-full overflow-y-auto p-5 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-vanilla">Machine Configuration</h2>
        <div className="flex gap-2">
          <button onClick={handleExport} className="btn-secondary text-xs px-3 py-1.5" title="Export JSON">
            ↓ Export
          </button>
          <button onClick={() => fileInputRef.current?.click()} className="btn-secondary text-xs px-3 py-1.5" title="Import JSON">
            ↑ Import
          </button>
          <input ref={fileInputRef} type="file" accept=".json" className="hidden" onChange={handleImport} />
        </div>
      </div>

      {/* Predefined Machines */}
      {!isSimulating && (
        <div>
          <label className="section-title">Quick Start — Load Predefined Machine</label>
          <select
            className="input-field"
            value={selectedExample}
            onChange={(e) => handleExampleSelect(e.target.value)}
          >
            <option value="">Choose a predefined machine...</option>
            {EXAMPLES.map((ex, i) => (
              <option key={i} value={i}>{ex.name}</option>
            ))}
          </select>
          {selectedExample !== '' && EXAMPLES[Number(selectedExample)] && (
            <p className="text-xs text-vanilla-400 mt-1.5">
              {EXAMPLES[Number(selectedExample)].description}
            </p>
          )}
        </div>
      )}

      {/* Validation Errors */}
      {(validationErrors.length > 0 || errors.length > 0) && (
        <div className="p-3 rounded-xl text-xs space-y-1" style={{ background: '#34556A', border: '1px solid #4A7289' }}>
          {[...validationErrors, ...errors].map((err, i) => (
            <p key={i} className="text-vanilla-300">⚠ {err}</p>
          ))}
        </div>
      )}

      {/* States */}
      <div>
        <label className="section-title">States</label>
        <div className="flex flex-wrap gap-1.5 mb-2">
          {definition.states.map((s) => (
            <span key={s} className="tag group">
              {s}
              {!isSimulating && (
                <button onClick={() => removeState(s)} className="ml-1 opacity-50 hover:opacity-100 text-xs">×</button>
              )}
            </span>
          ))}
        </div>
        {!isSimulating && (
          <div className="flex gap-2">
            <input
              className="input-field flex-1"
              placeholder="e.g. q0, q1, q_accept..."
              value={newState}
              onChange={(e) => setNewState(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addState()}
            />
            <button onClick={addState} className="btn-secondary text-xs px-3">+ Add</button>
          </div>
        )}
      </div>

      {/* Input Alphabet */}
      <div>
        <label className="section-title">Input Alphabet (Σ)</label>
        <div className="flex flex-wrap gap-1.5 mb-2">
          {definition.inputAlphabet.map((s) => (
            <span key={s} className="tag">
              {s}
              {!isSimulating && (
                <button onClick={() => removeInputSymbol(s)} className="ml-1 opacity-50 hover:opacity-100 text-xs">×</button>
              )}
            </span>
          ))}
        </div>
        {!isSimulating && (
          <div className="flex gap-2">
            <input
              className="input-field flex-1"
              placeholder="e.g. 0, 1, a, b..."
              value={newInputSym}
              onChange={(e) => setNewInputSym(e.target.value)}
              maxLength={3}
              onKeyDown={(e) => e.key === 'Enter' && addInputSymbol()}
            />
            <button onClick={addInputSymbol} className="btn-secondary text-xs px-3">+ Add</button>
          </div>
        )}
      </div>

      {/* Tape Alphabet */}
      <div>
        <label className="section-title">Tape Alphabet (Γ)</label>
        <div className="flex flex-wrap gap-1.5 mb-2">
          {definition.tapeAlphabet.map((s) => (
            <span key={s} className="tag">
              {s}
              {s !== BLANK && !definition.inputAlphabet.includes(s) && !isSimulating && (
                <button onClick={() => removeTapeSymbol(s)} className="ml-1 opacity-50 hover:opacity-100 text-xs">×</button>
              )}
            </span>
          ))}
        </div>
        {!isSimulating && (
          <div className="flex gap-2">
            <input
              className="input-field flex-1"
              placeholder="Extra tape symbols..."
              value={newTapeSym}
              onChange={(e) => setNewTapeSym(e.target.value)}
              maxLength={3}
              onKeyDown={(e) => e.key === 'Enter' && addTapeSymbol()}
            />
            <button onClick={addTapeSymbol} className="btn-secondary text-xs px-3">+ Add</button>
          </div>
        )}
      </div>

      {/* Start / Accept / Reject States */}
      <div className="grid grid-cols-3 gap-3">
        <div>
          <label className="section-title">Start State</label>
          <select
            className="input-field"
            value={definition.startState}
            onChange={(e) => updateDefinition({ startState: e.target.value })}
            disabled={isSimulating}
          >
            <option value="">Select...</option>
            {definition.states.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label className="section-title">Accept States</label>
          <select
            className="input-field"
            value=""
            onChange={(e) => {
              const val = e.target.value;
              if (val && !definition.acceptStates.includes(val)) {
                updateDefinition({ acceptStates: [...definition.acceptStates, val] });
              }
            }}
            disabled={isSimulating}
          >
            <option value="">Add...</option>
            {definition.states.filter(s => !definition.acceptStates.includes(s)).map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <div className="flex flex-wrap gap-1 mt-1">
            {definition.acceptStates.map(s => (
              <span key={s} className="tag text-xs" style={{ background: '#4A7289' }}>
                {s}
                {!isSimulating && (
                  <button onClick={() => updateDefinition({ acceptStates: definition.acceptStates.filter(x => x !== s) })} className="ml-1 opacity-50 hover:opacity-100">×</button>
                )}
              </span>
            ))}
          </div>
        </div>
        <div>
          <label className="section-title">Reject States</label>
          <select
            className="input-field"
            value=""
            onChange={(e) => {
              const val = e.target.value;
              if (val && !definition.rejectStates.includes(val)) {
                updateDefinition({ rejectStates: [...definition.rejectStates, val] });
              }
            }}
            disabled={isSimulating}
          >
            <option value="">Add...</option>
            {definition.states.filter(s => !definition.rejectStates.includes(s)).map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <div className="flex flex-wrap gap-1 mt-1">
            {definition.rejectStates.map(s => (
              <span key={s} className="tag text-xs" style={{ background: '#4A7289' }}>
                {s}
                {!isSimulating && (
                  <button onClick={() => updateDefinition({ rejectStates: definition.rejectStates.filter(x => x !== s) })} className="ml-1 opacity-50 hover:opacity-100">×</button>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Transition Rules Table */}
      <div>
        <label className="section-title">Transition Rules δ</label>
        <div className="overflow-x-auto rounded-xl" style={{ border: '1px solid #4A7289' }}>
          <table className="w-full text-xs">
            <thead>
              <tr style={{ background: '#34556A' }}>
                <th className="px-3 py-2 text-left text-vanilla-300 font-medium">State</th>
                <th className="px-3 py-2 text-left text-vanilla-300 font-medium">Read</th>
                <th className="px-3 py-2 text-center text-vanilla-300 font-medium">→</th>
                <th className="px-3 py-2 text-left text-vanilla-300 font-medium">Write</th>
                <th className="px-3 py-2 text-left text-vanilla-300 font-medium">Dir</th>
                <th className="px-3 py-2 text-left text-vanilla-300 font-medium">Next</th>
                {!isSimulating && <th className="px-3 py-2 w-8"></th>}
              </tr>
            </thead>
            <tbody>
              {transitionEntries.map(([key, val]) => {
                const [state, readSym] = key.split(',');
                return (
                  <tr key={key} className="border-t" style={{ borderColor: '#3D5F73' }}>
                    <td className="px-3 py-2 font-mono text-vanilla">{state}</td>
                    <td className="px-3 py-2 font-mono text-vanilla">{readSym}</td>
                    <td className="px-3 py-2 text-center text-vanilla-400">→</td>
                    <td className="px-3 py-2 font-mono text-vanilla">{val.writeSymbol}</td>
                    <td className="px-3 py-2 font-mono text-vanilla">{val.direction}</td>
                    <td className="px-3 py-2 font-mono text-vanilla">{val.nextState}</td>
                    {!isSimulating && (
                      <td className="px-3 py-2">
                        <button onClick={() => removeRule(key)} className="text-vanilla-400 hover:text-vanilla text-sm">×</button>
                      </td>
                    )}
                  </tr>
                );
              })}
              {transitionEntries.length === 0 && (
                <tr>
                  <td colSpan={isSimulating ? 6 : 7} className="px-3 py-4 text-center text-vanilla-400 text-xs">
                    No transition rules defined yet. Add rules below.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Add Rule Form */}
        {!isSimulating && (
          <div className="mt-3 grid grid-cols-6 gap-2 items-end">
            <div>
              <label className="text-xs text-vanilla-400 mb-1 block">State</label>
              <select className="input-field text-xs" value={newRule.currentState} onChange={e => setNewRule({ ...newRule, currentState: e.target.value })}>
                <option value="">...</option>
                {definition.states.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs text-vanilla-400 mb-1 block">Read</label>
              <select className="input-field text-xs" value={newRule.readSymbol} onChange={e => setNewRule({ ...newRule, readSymbol: e.target.value })}>
                <option value="">...</option>
                {definition.tapeAlphabet.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs text-vanilla-400 mb-1 block">Write</label>
              <select className="input-field text-xs" value={newRule.writeSymbol} onChange={e => setNewRule({ ...newRule, writeSymbol: e.target.value })}>
                <option value="">...</option>
                {definition.tapeAlphabet.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs text-vanilla-400 mb-1 block">Dir</label>
              <select className="input-field text-xs" value={newRule.direction} onChange={e => setNewRule({ ...newRule, direction: e.target.value })}>
                <option value="R">R</option>
                <option value="L">L</option>
                <option value="S">S</option>
              </select>
            </div>
            <div>
              <label className="text-xs text-vanilla-400 mb-1 block">Next</label>
              <select className="input-field text-xs" value={newRule.nextState} onChange={e => setNewRule({ ...newRule, nextState: e.target.value })}>
                <option value="">...</option>
                {definition.states.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <button onClick={addRule} className="btn-primary text-xs py-2">+ Add</button>
          </div>
        )}
      </div>

      {/* Initial Tape Input */}
      <div>
        <label className="section-title">Initial Tape Input</label>
        <input
          className="input-field"
          placeholder="Enter input string (e.g. 1011, aabba...)"
          value={inputString}
          onChange={(e) => setInputString(e.target.value)}
          disabled={isSimulating}
        />
        <p className="text-xs text-vanilla-400 mt-1">Only use symbols from your input alphabet</p>
      </div>

      {/* Load Button */}
      <button
        onClick={isSimulating ? reset : handleLoad}
        className={isSimulating ? 'btn-secondary w-full py-3' : 'btn-primary w-full py-3'}
        id="load-machine-btn"
      >
        {isSimulating ? '↺ Reset Machine' : '▶ Load Machine'}
      </button>
    </div>
  );
}
