import React from 'react';
import './ResultModal.css';

export function ResultModal({ result, onClose }) {
  if (!result) return null;
  const { num_nodes, num_edges, is_dag } = result;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal__header">
          <span className="modal__title">Pipeline Analysis</span>
          <button className="modal__close" onClick={onClose}>✕</button>
        </div>

        <div className="modal__body">
          <div className="modal__stat">
            <span className="modal__stat-value">{num_nodes}</span>
            <span className="modal__stat-label">Nodes</span>
          </div>
          <div className="modal__divider" />
          <div className="modal__stat">
            <span className="modal__stat-value">{num_edges}</span>
            <span className="modal__stat-label">Edges</span>
          </div>
          <div className="modal__divider" />
          <div className="modal__stat">
            <span
              className="modal__stat-value"
              style={{ color: is_dag ? '#6dfacc' : '#fa6d8c' }}
            >
              {is_dag ? '✓ Yes' : '✗ No'}
            </span>
            <span className="modal__stat-label">Valid DAG</span>
          </div>
        </div>

        <p className="modal__hint">
          {is_dag
            ? 'Your pipeline is a valid directed acyclic graph and can be executed.'
            : 'Your pipeline contains a cycle. Remove cycles to make it executable.'}
        </p>

        <button className="modal__btn" onClick={onClose}>Close</button>
      </div>
    </div>
  );
}
