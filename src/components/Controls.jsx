import React from 'react';
import useMachineStore from '../store/useMachineStore';

export default function Controls() {
  const { snapshot, runStatus, speed, setSpeed, stepOnce, stepBack, startRun, pauseRun, reset, history } = useMachineStore();

  const isLoaded = snapshot !== null;
  const isHalted = snapshot && ['accepted', 'rejected', 'halted'].includes(snapshot.status);
  const isRunning = runStatus === 'running';
  const canStep = isLoaded && !isHalted && !isRunning;
  const canStepBack = history.length > 0 && !isRunning;

  return (
    <div className="glass-card p-4">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        {/* Control Buttons */}
        <div className="flex items-center gap-2">
          {/* Run / Pause */}
          {isRunning ? (
            <button onClick={pauseRun} className="btn-primary flex items-center gap-2" id="pause-btn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
              Pause
            </button>
          ) : (
            <button onClick={startRun} disabled={!canStep} className="btn-primary flex items-center gap-2" id="run-btn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="5,3 19,12 5,21"/></svg>
              Run
            </button>
          )}

          {/* Step */}
          <button onClick={stepOnce} disabled={!canStep} className="btn-secondary flex items-center gap-2" id="step-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="5,3 13,12 5,21"/><rect x="14" y="3" width="3" height="18"/></svg>
            Step
          </button>

          {/* Step Back */}
          <button onClick={stepBack} disabled={!canStepBack} className="btn-secondary flex items-center gap-2" id="step-back-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style={{ transform: 'scaleX(-1)' }}><polygon points="5,3 13,12 5,21"/><rect x="14" y="3" width="3" height="18"/></svg>
            Back
          </button>

          {/* Reset */}
          <button onClick={reset} disabled={!isLoaded} className="btn-secondary flex items-center gap-2" id="reset-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>
            Reset
          </button>
        </div>

        {/* Speed Slider */}
        <div className="flex items-center gap-3">
          <span className="text-xs text-vanilla-400">🐢</span>
          <input
            type="range"
            min="50"
            max="1000"
            step="50"
            value={1050 - speed}
            onChange={(e) => setSpeed(1050 - Number(e.target.value))}
            className="w-28 accent-vanilla"
            id="speed-slider"
          />
          <span className="text-xs text-vanilla-400">🐇</span>
          <span className="text-xs text-vanilla-400 font-mono w-16 text-right">{speed}ms</span>
        </div>
      </div>
    </div>
  );
}
