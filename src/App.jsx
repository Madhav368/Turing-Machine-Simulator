import React, { useState } from 'react';
import ConfigPanel from './components/ConfigPanel';
import Tape from './components/Tape';
import Controls from './components/Controls';
import StateDisplay from './components/StateDisplay';
import DebugPanel from './components/DebugPanel';
import StateGraph from './components/StateGraph';
import useMachineStore from './store/useMachineStore';

export default function App() {
  const [activeTab, setActiveTab] = useState('visualization');
  const snapshot = useMachineStore((s) => s.snapshot);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-3" style={{ borderBottom: '2px solid #5A8DA3', background: '#2E5266' }}>
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
            style={{
              background: '#F5F0E8',
              color: '#2E5266',
              fontWeight: 800,
              boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
            }}
          >
            T
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight" style={{ color: '#FFFFFF' }}>Turing Machine Simulator</h1>
          </div>
        </div>

        {/* Tab switcher */}
        <div className="flex gap-1 p-1 rounded-xl" style={{ background: '#3B6478' }}>
          <button
            onClick={() => setActiveTab('visualization')}
            className="px-4 py-1.5 rounded-lg text-sm font-bold transition-all"
            style={{
              background: activeTab === 'visualization' ? '#F5F0E8' : 'transparent',
              color: activeTab === 'visualization' ? '#2E5266' : '#D4C9B5',
            }}
          >
            ▶ Simulation
          </button>
          <button
            onClick={() => setActiveTab('graph')}
            className="px-4 py-1.5 rounded-lg text-sm font-bold transition-all"
            style={{
              background: activeTab === 'graph' ? '#F5F0E8' : 'transparent',
              color: activeTab === 'graph' ? '#2E5266' : '#D4C9B5',
            }}
          >
            ◈ State Diagram
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel — Config */}
        <aside
          className="w-[400px] flex-shrink-0 overflow-hidden flex flex-col"
          style={{ borderRight: '2px solid #5A8DA3' }}
        >
          <ConfigPanel />
        </aside>

        {/* Right Panel — Visualization */}
        <main className="flex-1 overflow-y-auto p-5">
          {activeTab === 'visualization' ? (
            <div className="space-y-4 max-w-4xl mx-auto">
              <StateDisplay />
              <Tape />
              <Controls />
              {snapshot ? (
                <div className="grid grid-cols-2 gap-4">
                  <DebugPanel />
                  <div className="glass-card overflow-hidden" style={{ height: '280px' }}>
                    <StateGraph mini />
                  </div>
                </div>
              ) : (
                <DebugPanel />
              )}
            </div>
          ) : (
            <div className="max-w-4xl mx-auto">
              <StateGraph />
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
