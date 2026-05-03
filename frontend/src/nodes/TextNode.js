import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Handle, Position } from 'reactflow';
import { BaseNode, NodeField } from './BaseNode';
import './TextNode.css';

const VAR_REGEX = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;

function extractVariables(text) {
  const vars = [];
  let m;
  const regex = new RegExp(VAR_REGEX.source, 'g');
  while ((m = regex.exec(text)) !== null) {
    if (!vars.includes(m[1])) vars.push(m[1]);
  }
  return vars;
}

export function TextNode({ id, data }) {
  const [text, setText] = useState(data?.text || '');
  const [vars, setVars] = useState([]);
  const textareaRef = useRef(null);

  // Auto-resize textarea
  useEffect(() => {
    const ta = textareaRef.current;
    if (!ta) return;
    ta.style.height = 'auto';
    ta.style.height = `${Math.max(64, ta.scrollHeight)}px`;
  }, [text]);

  // Extract variables from text
  useEffect(() => {
    setVars(extractVariables(text));
  }, [text]);

  const numVars = vars.length;

  return (
    <BaseNode
      id={id}
      title="Text"
      icon="✎"
      accentColor="#facc6d"
      outputs={[{ id: 'output', label: 'output' }]}
      minWidth={260}
    >
      <NodeField label="Content">
        <textarea
          ref={textareaRef}
          className="text-node__textarea"
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Type text… use {{variable}} to create inputs"
          rows={3}
        />
      </NodeField>

      {/* Dynamic variable handles — rendered outside BaseNode flow so we can place them freely */}
      {vars.map((v, i) => {
        const topPct = numVars === 1 ? 60 : 40 + (i / (numVars - 1)) * 40;
        return (
          <React.Fragment key={v}>
            <Handle
              type="target"
              position={Position.Left}
              id={`var-${v}`}
              style={{ top: `${topPct}%` }}
            />
            <span
              className="base-node__handle-label base-node__handle-label--left"
              style={{ top: `calc(${topPct}% - 8px)`, color: 'var(--accent-bright)' }}
            >
              {v}
            </span>
          </React.Fragment>
        );
      })}
    </BaseNode>
  );
}
