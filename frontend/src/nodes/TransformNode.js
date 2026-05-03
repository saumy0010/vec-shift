import React, { useState } from 'react';
import { BaseNode, NodeField } from './BaseNode';

export function TransformNode({ id, data }) {
  const [code, setCode] = useState(data?.code || 'return input.trim();');

  return (
    <BaseNode
      id={id}
      title="Transform"
      icon="⚙"
      accentColor="#c46dfa"
      inputs={[{ id: 'input', label: 'input' }]}
      outputs={[{ id: 'output', label: 'output' }]}
      minWidth={260}
    >
      <NodeField label="JavaScript">
        <textarea
          style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', minHeight: '72px', resize: 'none' }}
          value={code}
          onChange={e => setCode(e.target.value)}
          spellCheck={false}
        />
      </NodeField>
    </BaseNode>
  );
}
