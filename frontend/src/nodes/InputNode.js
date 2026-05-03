import React, { useState } from 'react';
import { BaseNode, NodeField } from './BaseNode';

export function InputNode({ id, data }) {
  const [name, setName] = useState(data?.name || 'input_1');
  const [type, setType] = useState(data?.inputType || 'Text');

  return (
    <BaseNode
      id={id}
      title="Input"
      icon="⬇"
      accentColor="#6dfacc"
      outputs={[{ id: 'value', label: 'value' }]}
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
