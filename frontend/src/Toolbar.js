import React from 'react';
import { NODE_CATALOG } from './nodes';
import './Toolbar.css';

export function Toolbar({ onAddNode }) {
  return (
    <aside className="toolbar">
      <div className="toolbar__header">
        <span className="toolbar__logo">VS</span>
        <span className="toolbar__title">Pipeline<br />Builder</span>
      </div>

      <p className="toolbar__section-label">Nodes</p>

      <div className="toolbar__nodes">
        {NODE_CATALOG.map(node => (
          <button
            key={node.type}
            className="toolbar__node-btn"
            style={{ '--btn-color': node.color }}
            onClick={() => onAddNode(node.type)}
            title={node.description}
          >
            <span className="toolbar__node-icon">{node.icon}</span>
            <span className="toolbar__node-label">{node.label}</span>
          </button>
        ))}
      </div>
    </aside>
  );
}
