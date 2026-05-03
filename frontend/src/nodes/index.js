export { InputNode } from './InputNode';
export { OutputNode } from './OutputNode';
export { LLMNode } from './LLMNode';
export { TextNode } from './TextNode';
export { APINode } from './APINode';
export { FilterNode } from './FilterNode';
export { TransformNode } from './TransformNode';
export { MergeNode } from './MergeNode';
export { NoteNode } from './NoteNode';

import { InputNode } from './InputNode';
import { OutputNode } from './OutputNode';
import { LLMNode } from './LLMNode';
import { TextNode } from './TextNode';
import { APINode } from './APINode';
import { FilterNode } from './FilterNode';
import { TransformNode } from './TransformNode';
import { MergeNode } from './MergeNode';
import { NoteNode } from './NoteNode';

export const nodeTypes = {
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

export const NODE_CATALOG = [
  { type: 'customInput', label: 'Input',     icon: '⬇', color: '#6dfacc', description: 'Pipeline entry point' },
  { type: 'customOutput',label: 'Output',    icon: '⬆', color: '#fa6d8c', description: 'Pipeline exit point' },
  { type: 'llm',         label: 'LLM',       icon: '✦', color: '#7c6dfa', description: 'Language model call' },
  { type: 'text',        label: 'Text',      icon: '✎', color: '#facc6d', description: 'Static text with variables' },
  { type: 'api',         label: 'API Call',  icon: '⇄', color: '#6db8fa', description: 'HTTP request' },
  { type: 'filter',      label: 'Filter',    icon: '⊘', color: '#fa9b6d', description: 'Conditional branching' },
  { type: 'transform',   label: 'Transform', icon: '⚙', color: '#c46dfa', description: 'JS transform function' },
  { type: 'merge',       label: 'Merge',     icon: '⊕', color: '#6dfacc', description: 'Combine multiple inputs' },
  { type: 'note',        label: 'Note',      icon: '✐', color: '#fadc6d', description: 'Pipeline annotation' },
];
