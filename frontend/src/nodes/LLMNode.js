import React, { useState } from 'react';
import { BaseNode, NodeField } from './BaseNode';

export function LLMNode({ id, data }) {
  const [model, setModel] = useState(data?.model || 'gpt-4o');

  return (
    <BaseNode
      id={id}
      title="LLM"
      icon="✦"
      accentColor="#7c6dfa"
      inputs={[
        { id: 'system', label: 'system' },
        { id: 'prompt', label: 'prompt' },
      ]}
      outputs={[{ id: 'response', label: 'response' }]}
    >
      <NodeField label="Model">
        <select value={model} onChange={e => setModel(e.target.value)}>
          {['gpt-4o', 'gpt-4-turbo', 'gpt-3.5-turbo', 'claude-3-5-sonnet', 'claude-3-haiku', 'gemini-1.5-pro'].map(m => (
            <option key={m}>{m}</option>
          ))}
        </select>
      </NodeField>
    </BaseNode>
  );
}
