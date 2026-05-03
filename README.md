# VectorShift Pipeline Builder

A full-stack pipeline editor built with React + ReactFlow (frontend) and FastAPI (backend).

## Features

- **Node Abstraction** — all 9 nodes share a single `BaseNode` component; adding new nodes is as simple as providing a title, icon, color, and handle definitions
- **9 Node Types** — Input, Output, LLM, Text, API Call, Filter, Transform, Merge, Note
- **Dynamic Text Node** — auto-resizes as you type; `{{variable}}` syntax auto-creates input handles
- **Pipeline Analysis** — submit to backend to get node/edge count and DAG validation
- **Dark UI** — cohesive futuristic design system with per-node accent colors

## Setup

### Frontend
```bash
cd frontend
npm install
npm start
```
Runs on http://localhost:3000

### Backend
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```
Runs on http://localhost:8000

## Architecture

### Node Abstraction (Part 1)

`BaseNode.js` accepts:
| Prop | Description |
|------|-------------|
| `title` | Header label |
| `icon` | Emoji/symbol |
| `accentColor` | CSS color for top bar + glow |
| `inputs[]` | `{id, label}` → left-side handles |
| `outputs[]` | `{id, label}` → right-side handles |
| `children` | Node body (fields, selects, etc.) |

Creating a new node:
```jsx
export function MyNode({ id }) {
  return (
    <BaseNode id={id} title="My Node" icon="★" accentColor="#ff0080"
      inputs={[{ id: 'in', label: 'input' }]}
      outputs={[{ id: 'out', label: 'output' }]}
    >
      <NodeField label="Config">
        <input placeholder="value" />
      </NodeField>
    </BaseNode>
  );
}
```

### DAG Detection (Part 4)
Uses Kahn's algorithm (topological sort via in-degree). If all nodes are visited during the sort, the graph has no cycles → is a DAG.
