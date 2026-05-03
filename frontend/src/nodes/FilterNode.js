import React, { useState } from 'react';
import { BaseNode, NodeField } from './BaseNode';

export function FilterNode({ id, data }) {
  const [condition, setCondition] = useState(data?.condition || '');
  const [operator, setOperator] = useState(data?.operator || 'contains');

  return (
    <BaseNode
      id={id}
      title="Filter"
      icon="⊘"
      accentColor="#fa9b6d"
      inputs={[{ id: 'input', label: 'input' }]}
      outputs={[
        { id: 'true', label: 'true' },
        { id: 'false', label: 'false' },
      ]}
    >
      <NodeField label="Operator">
        <select value={operator} onChange={e => setOperator(e.target.value)}>
          {['contains', 'equals', 'starts with', 'ends with', 'regex match', 'greater than', 'less than'].map(o => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </NodeField>
      <NodeField label="Value">
        <input value={condition} onChange={e => setCondition(e.target.value)} placeholder="value…" />
      </NodeField>
    </BaseNode>
  );
}
