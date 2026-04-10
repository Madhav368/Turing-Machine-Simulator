import React, { useRef, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import useMachineStore from '../store/useMachineStore';

export default function Tape() {
  const snapshot = useMachineStore((s) => s.snapshot);
  const containerRef = useRef(null);

  const visibleRange = useMemo(() => {
    if (!snapshot) return { cells: [], offset: 0 };
    const { tape, headPos } = snapshot;
    const windowSize = 21;
    const half = Math.floor(windowSize / 2);
    let start = headPos - half;
    let end = headPos + half;

    if (start < 0) { start = 0; end = Math.min(tape.length - 1, windowSize - 1); }
    if (end >= tape.length) { end = tape.length - 1; start = Math.max(0, end - windowSize + 1); }

    const cells = [];
    for (let i = start; i <= end; i++) {
      cells.push({ index: i, symbol: tape[i], isHead: i === headPos });
    }
    return { cells, offset: start };
  }, [snapshot?.tape, snapshot?.headPos]);

  if (!snapshot) {
    return (
      <div className="glass-card p-8 flex flex-col items-center justify-center" style={{ minHeight: '160px' }}>
        <div className="text-3xl mb-3">📼</div>
        <p className="text-sm font-semibold" style={{ color: '#8BB8C9' }}>Load a machine to see the tape</p>
      </div>
    );
  }

  const { cells } = visibleRange;

  return (
    <div className="glass-card p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xs font-bold uppercase tracking-widest flex items-center gap-2" style={{ color: '#D4C9B5' }}>
          <span style={{ color: '#F5F0E8' }}>◆</span> Tape
        </h3>
        <div className="flex items-center gap-4">
          <span className="text-xs font-mono font-bold" style={{ color: '#8BB8C9' }}>
            Position: <span style={{ color: '#FFFFFF' }}>{snapshot.headPos}</span>
          </span>
          <span className="text-xs font-mono font-bold" style={{ color: '#8BB8C9' }}>
            Step: <span style={{ color: '#FFFFFF' }}>{snapshot.stepCount}</span>
          </span>
        </div>
      </div>

      <div className="flex justify-center mb-1">
        <motion.div
          className="flex flex-col items-center"
          animate={{ y: [0, 3, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <span className="text-[10px] font-extrabold uppercase tracking-widest mb-0.5" style={{ color: '#D4C9B5' }}>HEAD</span>
          <span className="text-sm font-bold" style={{ color: '#F5F0E8' }}>▼</span>
        </motion.div>
      </div>

      <div ref={containerRef} className="flex justify-center gap-1.5 py-2">
        {cells.map(({ index, symbol, isHead }) => (
          <motion.div
            key={index}
            className="relative flex flex-col items-center"
            layout
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          >
            <motion.div
              className={`tape-cell ${isHead ? 'tape-cell-active' : ''}`}
              animate={{ scale: isHead ? 1.15 : 1 }}
              transition={{ type: 'spring', stiffness: 350, damping: 25 }}
            >
              <motion.span
                key={`${index}-${symbol}`}
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.12 }}
                className="select-none"
              >
                {symbol}
              </motion.span>
            </motion.div>
            <span
              className="text-[9px] mt-1 font-mono font-bold"
              style={{ color: isHead ? '#FFFFFF' : '#5A8DA3' }}
            >
              {index}
            </span>
          </motion.div>
        ))}
      </div>

      <div className="flex justify-between mt-2 px-2">
        <span className="text-[10px] font-bold" style={{ color: '#5A8DA3' }}>← L</span>
        <div className="flex-1 mx-4 border-t-2 border-dashed" style={{ borderColor: '#4A7B94', marginTop: '6px' }} />
        <span className="text-[10px] font-bold" style={{ color: '#5A8DA3' }}>R →</span>
      </div>
    </div>
  );
}
