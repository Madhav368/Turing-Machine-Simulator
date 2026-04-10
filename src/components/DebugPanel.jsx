import React, { useRef, useEffect } from 'react';
import useMachineStore from '../store/useMachineStore';

export default function DebugPanel() {
  const transitionLog = useMachineStore((s) => s.transitionLog);
  const scrollContainerRef = useRef(null);

  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight;
    }
  }, [transitionLog.length]);

  return (
    <div className="glass-card p-4">
      <h3 className="text-sm font-bold uppercase tracking-wider mb-3" style={{ color: '#D4C9B5' }}>
        Transition History
        {transitionLog.length > 0 && (
          <span className="ml-2 text-xs font-semibold" style={{ color: '#8BB8C9' }}>({transitionLog.length} steps)</span>
        )}
      </h3>
      <div ref={scrollContainerRef} className="overflow-y-auto max-h-48 rounded-lg" style={{ border: '2px solid #4A7B94' }}>
        <table className="w-full text-xs">
          <thead className="sticky top-0" style={{ background: '#2E5266' }}>
            <tr>
              <th className="px-3 py-2 text-left font-bold" style={{ color: '#8BB8C9' }}>#</th>
              <th className="px-3 py-2 text-left font-bold" style={{ color: '#8BB8C9' }}>State</th>
              <th className="px-3 py-2 text-left font-bold" style={{ color: '#8BB8C9' }}>Read</th>
              <th className="px-3 py-2 text-left font-bold" style={{ color: '#8BB8C9' }}>Write</th>
              <th className="px-3 py-2 text-left font-bold" style={{ color: '#8BB8C9' }}>Dir</th>
              <th className="px-3 py-2 text-left font-bold" style={{ color: '#8BB8C9' }}>Next</th>
            </tr>
          </thead>
          <tbody>
            {transitionLog.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-3 py-4 text-center font-semibold" style={{ color: '#8BB8C9' }}>
                  No transitions executed yet
                </td>
              </tr>
            ) : (
              transitionLog.map((t, i) => (
                <tr
                  key={i}
                  className="border-t"
                  style={{
                    borderColor: '#3B6478',
                    background: i === transitionLog.length - 1 ? '#2E5266' : '#3B6478',
                  }}
                >
                  <td className="px-3 py-1.5 font-mono font-bold" style={{ color: '#8BB8C9' }}>{t.step}</td>
                  <td className="px-3 py-1.5 font-mono font-bold" style={{ color: '#FFFFFF' }}>{t.from}</td>
                  <td className="px-3 py-1.5 font-mono font-bold" style={{ color: '#FFFFFF' }}>{t.read}</td>
                  <td className="px-3 py-1.5 font-mono font-bold" style={{ color: '#FFFFFF' }}>{t.write ?? '—'}</td>
                  <td className="px-3 py-1.5 font-mono font-bold" style={{ color: '#FFFFFF' }}>{t.direction ?? '—'}</td>
                  <td className="px-3 py-1.5 font-mono font-bold" style={{ color: '#FFFFFF' }}>{t.to ?? '—'}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
