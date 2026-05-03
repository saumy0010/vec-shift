import React, { useState } from 'react';
import { BaseNode, NodeField } from './BaseNode';

export function OutputNode({ id, data }) {
  const [name, setName] = useState(data?.name || 'output_1');
  const [type, setType] = useState(data?.outputType || 'Text');

  return (
    <BaseNode
      id={id}
      title="Output"
      icon="⬆"
      accentColor="#fa6d8c"
      inputs={[{ id: 'value', label: 'value' }]}
    >
      <NodeField label="Name">
        <input value={name} onChange={e => setName(e.target.value)} />
      </NodeField>
      <NodeField label="Type">
        <select value={type} onChange={e => setType(e.target.value)}>
          {['Text', 'File', 'Image', 'Number'].map(t => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </NodeField>
    </BaseNode>
  );
}
