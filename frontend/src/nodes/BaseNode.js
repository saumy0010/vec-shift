import React, { useState } from 'react';
import { Handle, Position } from 'reactflow';
import './BaseNode.css';

export function BaseNode({
  id,
  title,
  icon = '⬡',
  accentColor = 'var(--accent)',
  inputs = [],
  outputs = [],
  children,
  minWidth = 240,
  style = {},
}) {
  const [hovered, setHovered] = useState(false);
  const maxHandles = Math.max(inputs.length, outputs.length, 1);
  const minHeight = 80 + maxHandles * 28;

  return (
    <div
      className={`base-node${hovered ? ' base-node--hovered' : ''}`}
      style={{ '--node-accent': accentColor, minWidth, minHeight, ...style }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="base-node__accent-bar" />

      <div className="base-node__header">
        <span className="base-node__icon">{icon}</span>
        <span className="base-node__title">{title}</span>
      </div>

      <div className="base-node__body nodrag nowheel">{children}</div>

      {inputs.map((handle, i) => {
        const topPct = inputs.length === 1 ? 50 : 20 + (i / (inputs.length - 1)) * 60;
        return (
          <React.Fragment key={handle.id}>
            <Handle
              type="target"
              position={Position.Left}
              id={handle.id}
              style={{ top: `${topPct}%` }}
            />
            <span
              className="base-node__handle-label base-node__handle-label--left"
              style={{ top: `calc(${topPct}% - 8px)` }}
            >
              {handle.label}
            </span>
          </React.Fragment>
        );
      })}

      {outputs.map((handle, i) => {
        const topPct = outputs.length === 1 ? 50 : 20 + (i / (outputs.length - 1)) * 60;
        return (
          <React.Fragment key={handle.id}>
            <Handle
              type="source"
              position={Position.Right}
              id={handle.id}
              style={{ top: `${topPct}%` }}
            />
            <span
              className="base-node__handle-label base-node__handle-label--right"
              style={{ top: `calc(${topPct}% - 8px)` }}
            >
              {handle.label}
            </span>
          </React.Fragment>
        );
      })}
    </div>
  );
}

export function NodeField({ label, children }) {
  return (
    <div className="node-field">
      {label && <label className="node-field__label">{label}</label>}
      {children}
    </div>
  );
}