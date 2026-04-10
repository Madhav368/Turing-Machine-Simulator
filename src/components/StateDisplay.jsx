import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useMachineStore from '../store/useMachineStore';

export default function StateDisplay() {
  const snapshot = useMachineStore((s) => s.snapshot);
  const runStatus = useMachineStore((s) => s.runStatus);

  if (!snapshot) {
    return (
      <div className="glass-card p-6 flex flex-col items-center justify-center" style={{ minHeight: '100px' }}>
        <div className="text-3xl mb-3">⚙</div>
        <p className="text-sm font-semibold" style={{ color: '#8BB8C9' }}>No machine loaded</p>
      </div>
    );
  }

  const statusLabel = {
    idle: 'READY',
    running: 'RUNNING',
    paused: 'PAUSED',
    halted: snapshot.status === 'accepted' ? 'ACCEPTED' : snapshot.status === 'rejected' ? 'REJECTED' : 'HALTED',
  }[runStatus] || snapshot.status.toUpperCase();

  const statusClass = {
    idle: 'status-idle',
    running: 'status-running',
    paused: 'status-idle',
    halted: snapshot.status === 'accepted' ? 'status-accepted' : snapshot.status === 'rejected' ? 'status-rejected' : 'status-idle',
  }[runStatus] || 'status-idle';

  const statusEmoji = {
    READY: '◉',
    RUNNING: '▶',
    PAUSED: '⏸',
    ACCEPTED: '✓',
    REJECTED: '✗',
    HALTED: '⏹',
  }[statusLabel] || '●';

  const t = snapshot.lastTransition;

  return (
    <div className="glass-card p-5">
      <div className="grid grid-cols-4 gap-4">
        <div className="flex flex-col items-center justify-center p-3 rounded-xl" style={{ background: '#2E5266' }}>
          <span className="text-[10px] uppercase tracking-widest mb-2 font-bold" style={{ color: '#8BB8C9' }}>Current State</span>
          <AnimatePresence mode="wait">
            <motion.div
              key={snapshot.currentState}
              className="text-2xl font-bold font-mono"
              style={{ color: '#FFFFFF' }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.15 }}
            >
              {snapshot.currentState}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex flex-col items-center justify-center p-3 rounded-xl" style={{ background: '#2E5266' }}>
          <span className="text-[10px] uppercase tracking-widest mb-2 font-bold" style={{ color: '#8BB8C9' }}>Status</span>
          <span className={`status-badge ${statusClass}`}>
            <span>{statusEmoji}</span> {statusLabel}
          </span>
        </div>

        <div className="flex flex-col items-center justify-center p-3 rounded-xl" style={{ background: '#2E5266' }}>
          <span className="text-[10px] uppercase tracking-widest mb-2 font-bold" style={{ color: '#8BB8C9' }}>Steps</span>
          <motion.span
            key={snapshot.stepCount}
            className="text-2xl font-bold font-mono"
            style={{ color: '#FFFFFF' }}
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.15 }}
          >
            {snapshot.stepCount}
          </motion.span>
        </div>

        <div className="flex flex-col items-center justify-center p-3 rounded-xl" style={{ background: '#2E5266' }}>
          <span className="text-[10px] uppercase tracking-widest mb-2 font-bold" style={{ color: '#8BB8C9' }}>Transition</span>
          {t && !t.error ? (
            <motion.div
              key={snapshot.stepCount}
              className="text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.1 }}
            >
              <div className="text-xs font-mono font-bold" style={{ color: '#D4C9B5' }}>
                δ(<span style={{ color: '#FFFFFF' }}>{t.from}</span>, <span style={{ color: '#FFFFFF' }}>{t.read}</span>)
              </div>
              <div className="text-sm my-0.5 font-bold" style={{ color: '#8BB8C9' }}>↓</div>
              <div className="text-xs font-mono font-bold" style={{ color: '#D4C9B5' }}>
                (<span style={{ color: '#FFFFFF' }}>{t.write}</span>, <span style={{ color: '#FFFFFF' }}>{t.direction}</span>, <span style={{ color: '#FFFFFF' }}>{t.to}</span>)
              </div>
            </motion.div>
          ) : t && t.error ? (
            <span className="text-xs text-center leading-tight font-semibold" style={{ color: '#D4C9B5' }}>{t.error}</span>
          ) : (
            <span className="text-lg font-bold" style={{ color: '#8BB8C9' }}>—</span>
          )}
        </div>
      </div>
    </div>
  );
}
