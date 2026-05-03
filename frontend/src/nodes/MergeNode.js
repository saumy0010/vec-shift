import React, { useState } from 'react';
import { BaseNode, NodeField } from './BaseNode';

export function MergeNode({ id, data }) {
  const [strategy, setStrategy] = useState(data?.strategy || 'concat');
  const [separator, setSeparator] = useState(data?.separator || '\\n');

  return (
    <BaseNode
      id={id}
      title="Merge"
      icon="⊕"
      accentColor="#6dfacc"
      inputs={[
        { id: 'a', label: 'a' },
        { id: 'b', label: 'b' },
        { id: 'c', label: 'c' },
      ]}
      outputs={[{ id: 'output', label: 'output' }]}
    >
      <NodeField label="Strategy">
        <select value={strategy} onChange={e => setStrategy(e.target.value)}>
          {['concat', 'json array', 'first non-null', 'template'].map(s => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </NodeField>
      {strategy === 'concat' && (
        <NodeField label="Separator">
          <input value={separator} onChange={e => setSeparator(e.target.value)} />
        </NodeField>
      )}
    </BaseNode>
  );
}
