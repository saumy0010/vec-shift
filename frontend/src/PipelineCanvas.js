import React, { useCallback } from 'react';
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  BackgroundVariant,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { useStore } from './store';

import {
  InputNode, OutputNode, LLMNode, TextNode,
  APINode, FilterNode, TransformNode, MergeNode, NoteNode
} from './nodes';

const NODE_TYPES = {
  customInput: InputNode,
  customOutput: OutputNode,
  llm: LLMNode,
  text: TextNode,
  api: APINode,
  filter: FilterNode,
  transform: TransformNode,
  merge: MergeNode,
  note: NoteNode,
};

const MINIMAP_COLORS = {
  customInput: '#6dfacc', customOutput: '#fa6d8c',
  llm: '#7c6dfa', text: '#facc6d', api: '#6db8fa',
  filter: '#fa9b6d', transform: '#c46dfa', merge: '#6dfacc', note: '#fadc6d',
};

export function PipelineCanvas() {
  const { nodes, edges, onNodesChange, onEdgesChange, onConnect } = useStore();

  const handleConnect = useCallback((params) => {
    console.log('onConnect fired!', params);
    onConnect(params);
  }, [onConnect]);

  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      onNodesChange={onNodesChange}
      onEdgesChange={onEdgesChange}
      onConnect={handleConnect}
      nodeTypes={NODE_TYPES}
      fitView
      snapToGrid
      snapGrid={[16, 16]}
      defaultEdgeOptions={{ type: 'smoothstep', animated: true }}
      style={{ background: 'var(--bg-primary)' }}
    >
      <Background
        variant={BackgroundVariant.Dots}
        gap={24}
        size={1.2}
        color="#2a2a3d"
      />
      <Controls />
      <MiniMap
        nodeColor={(n) => MINIMAP_COLORS[n.type] || '#7c6dfa'}
        maskColor="rgba(10,10,15,0.7)"
      />
    </ReactFlow>
  );
}