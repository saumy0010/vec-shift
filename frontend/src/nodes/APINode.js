import React, { useState } from 'react';
import { BaseNode, NodeField } from './BaseNode';

export function APINode({ id, data }) {
  const [url, setUrl] = useState(data?.url || 'https://api.example.com/');
  const [method, setMethod] = useState(data?.method || 'GET');

  return (
    <BaseNode
      id={id}
      title="API Call"
      icon="⇄"
      accentColor="#6db8fa"
      inputs={[
        { id: 'headers', label: 'headers' },
        { id: 'body', label: 'body' },
      ]}
      outputs={[
        { id: 'response', label: 'response' },
        { id: 'status', label: 'status' },
      ]}
    >
      <NodeField label="Method">
        <select value={method} onChange={e => setMethod(e.target.value)}>
          {['GET', 'POST', 'PUT', 'PATCH', 'DELETE'].map(m => <option key={m}>{m}</option>)}
        </select>
      </NodeField>
      <NodeField label="URL">
        <input value={url} onChange={e => setUrl(e.target.value)} placeholder="https://..." />
      </NodeField>
    </BaseNode>
  );
}
