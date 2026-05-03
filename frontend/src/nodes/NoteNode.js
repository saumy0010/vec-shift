import React, { useState } from 'react';
import { BaseNode, NodeField } from './BaseNode';

export function NoteNode({ id, data }) {
  const [note, setNote] = useState(data?.note || 'Add a comment…');

  return (
    <BaseNode
      id={id}
      title="Note"
      icon="✐"
      accentColor="#fadc6d"
      inputs={[]}
      outputs={[]}
      minWidth={200}
    >
      <NodeField>
        <textarea
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '12px',
            minHeight: '80px',
            resize: 'none',
            background: 'rgba(250,220,109,0.06)',
            borderColor: 'rgba(250,220,109,0.25)',
            color: '#e8e0c0',
            lineHeight: 1.6,
          }}
          value={note}
          onChange={e => setNote(e.target.value)}
        />
      </NodeField>
    </BaseNode>
  );
}
