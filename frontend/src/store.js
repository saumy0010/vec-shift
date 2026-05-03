import { create } from 'zustand';
import { addEdge, applyNodeChanges, applyEdgeChanges } from 'reactflow';

export const useStore = create((set, get) => ({
    nodes: [],
    edges: [],
    nodeId: 0,

    getNodeId: () => {
        const id = `node_${get().nodeId}`;
        set(s => ({ nodeId: s.nodeId + 1 }));
        return id;
    },

    onNodesChange: (changes) => {
        set({ nodes: applyNodeChanges(changes, get().nodes) });
    },

    onEdgesChange: (changes) => {
        set({ edges: applyEdgeChanges(changes, get().edges) });
    },

    onConnect: (connection) => {
        console.log('Store onConnect fired:', connection);
        const newEdges = addEdge({...connection, type: 'smoothstep', animated: true }, get().edges);
        console.log('New edges:', newEdges);
        set({ edges: newEdges });
    },

    addNode: (nodeData) => {
        set(s => ({ nodes: [...s.nodes, nodeData] }));
    },

    updateNodeData: (nodeId, data) => {
        set(s => ({
            nodes: s.nodes.map(n => n.id === nodeId ? {...n, data: {...n.data, ...data } } : n)
        }));
    },
}));