import React, { useState, useCallback } from 'react';
import { ReactFlowProvider } from 'reactflow';
import { useStore } from './store';
import { Toolbar } from './Toolbar';
import { PipelineCanvas } from './PipelineCanvas';
import { ResultModal } from './ResultModal';
import { submitPipeline } from './submit';
import { NODE_CATALOG } from './nodes';
import './App.css';

function AppInner() {
  const { nodes, edges, addNode, getNodeId } = useStore();
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleAddNode = useCallback((type) => {
    const catalog = NODE_CATALOG.find(n => n.type === type);
    const id = getNodeId();
    const position = {
      x: 200 + Math.random() * 300,
      y: 100 + Math.random() * 200,
    };
    addNode({ id, type, position, data: { label: catalog?.label || type } });
  }, [addNode, getNodeId]);

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await submitPipeline(nodes, edges);
      setResult(data);
    } catch (err) {
      setError(err.message || 'Failed to connect to backend.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <Toolbar onAddNode={handleAddNode} />

      <div className="app__canvas">
        <PipelineCanvas />

        {/* Top bar */}
        <div className="app__topbar">
          <span className="app__pipeline-label">
            <span className="app__dot" />
            {nodes.length} nodes · {edges.length} edges
          </span>
          <button
            className={`app__submit-btn${loading ? ' app__submit-btn--loading' : ''}`}
            onClick={handleSubmit}
            disabled={loading || nodes.length === 0}
          >
            {loading ? (
              <><span className="app__spinner" /> Analyzing…</>
            ) : (
              <>▶ Run Analysis</>
            )}
          </button>
        </div>

        {error && (
          <div className="app__error">
            ⚠ {error}
            <button onClick={() => setError(null)}>✕</button>
          </div>
        )}
      </div>

      <ResultModal result={result} onClose={() => setResult(null)} />
    </div>
  );
}

export default function App() {
  return (
    <ReactFlowProvider>
      <AppInner />
    </ReactFlowProvider>
  );
}
