import React, { useMemo } from 'react';
import {
  ReactFlow,
  Background,
  Controls as FlowControls,
  MarkerType,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import useMachineStore from '../store/useMachineStore';

export default function StateGraph({ mini = false }) {
  const definition = useMachineStore((s) => s.definition);
  const snapshot = useMachineStore((s) => s.snapshot);

  const { nodes, edges } = useMemo(() => {
    if (!definition.states || definition.states.length === 0) {
      return { nodes: [], edges: [] };
    }

    const count = definition.states.length;
    const radius = Math.max(100, count * 35);
    const centerX = 200;
    const centerY = 170;

    const nodes = definition.states.map((state, i) => {
      const angle = (2 * Math.PI * i) / count - Math.PI / 2;
      const x = centerX + radius * Math.cos(angle);
      const y = centerY + radius * Math.sin(angle);

      const isStart = state === definition.startState;
      const isAccept = definition.acceptStates.includes(state);
      const isReject = definition.rejectStates.includes(state);
      const isActive = snapshot?.currentState === state;

      let bgColor = '#4A7B94';
      let borderColor = '#5A8DA3';
      let textColor = '#FFFFFF';

      if (isActive) {
        bgColor = '#F5F0E8';
        borderColor = '#F5F0E8';
        textColor = '#2E5266';
      } else if (isAccept) {
        bgColor = '#5A8DA3';
        borderColor = '#F5F0E8';
      } else if (isReject) {
        bgColor = '#2E5266';
        borderColor = '#5A8DA3';
      } else if (isStart) {
        bgColor = '#5A8DA3';
        borderColor = '#D4C9B5';
      }

      const fontSize = mini ? '11px' : '13px';
      const padding = mini ? '6px 10px' : '10px 16px';

      return {
        id: state,
        position: { x, y },
        data: { label: state },
        style: {
          background: bgColor,
          border: `2px solid ${borderColor}`,
          borderRadius: isAccept ? '50%' : '12px',
          color: textColor,
          padding,
          fontSize,
          fontWeight: 700,
          fontFamily: "'JetBrains Mono', monospace",
          minWidth: mini ? '40px' : '50px',
          textAlign: 'center',
          boxShadow: isActive ? '0 0 20px rgba(245, 240, 232, 0.5)' : '0 2px 6px rgba(0,0,0,0.15)',
          outline: isAccept ? '3px solid #8BB8C9' : 'none',
          outlineOffset: '3px',
        },
        draggable: !mini,
      };
    });

    const edgeMap = {};
    for (const [key, val] of Object.entries(definition.transitions)) {
      const [fromState, readSym] = key.split(',');
      const toState = val.nextState;
      const edgeKey = `${fromState}->${toState}`;
      if (!edgeMap[edgeKey]) {
        edgeMap[edgeKey] = { from: fromState, to: toState, labels: [] };
      }
      edgeMap[edgeKey].labels.push(`${readSym}/${val.writeSymbol},${val.direction}`);
    }

    const edges = Object.values(edgeMap).map((e, i) => {
      const isActiveEdge = snapshot?.lastTransition?.from === e.from && snapshot?.lastTransition?.to === e.to;
      return {
        id: `edge-${i}`,
        source: e.from,
        target: e.to,
        label: mini ? '' : e.labels.join('\n'),
        animated: isActiveEdge,
        markerEnd: { type: MarkerType.ArrowClosed, color: '#D4C9B5' },
        style: {
          stroke: isActiveEdge ? '#F5F0E8' : '#5A8DA3',
          strokeWidth: isActiveEdge ? 3 : 2,
        },
        labelStyle: {
          fill: '#FFFFFF',
          fontSize: '10px',
          fontWeight: 700,
          fontFamily: "'JetBrains Mono', monospace",
        },
        labelBgStyle: { fill: '#2E5266', fillOpacity: 1 },
        labelBgPadding: [6, 4],
        labelBgBorderRadius: 6,
      };
    });

    return { nodes, edges };
  }, [definition, snapshot?.currentState, snapshot?.lastTransition, mini]);

  if (definition.states.length === 0) {
    return (
      <div className={`${mini ? '' : 'glass-card'} p-4 flex items-center justify-center`} style={{ height: mini ? '100%' : '400px' }}>
        <p className="text-sm font-semibold" style={{ color: '#8BB8C9' }}>Add states to see the diagram</p>
      </div>
    );
  }

  return (
    <div className={`${mini ? '' : 'glass-card'} overflow-hidden`} style={{ height: mini ? '100%' : '400px' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        fitView
        fitViewOptions={{ padding: 0.3 }}
        proOptions={{ hideAttribution: true }}
        style={{ background: 'transparent' }}
        nodesDraggable={!mini}
        nodesConnectable={false}
        elementsSelectable={false}
        panOnDrag={!mini}
        zoomOnScroll={!mini}
        zoomOnPinch={!mini}
        zoomOnDoubleClick={false}
        minZoom={0.3}
        maxZoom={2}
      >
        <Background color="#4A7B94" gap={20} />
        {!mini && (
          <FlowControls
            showInteractive={false}
            style={{
              background: '#2E5266',
              border: '2px solid #4A7B94',
              borderRadius: '10px',
            }}
          />
        )}
      </ReactFlow>
    </div>
  );
}
