import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, RotateCcw, Info, Share2, Play } from 'lucide-react';

const Graphs = () => {
  const [nodes, setNodes] = useState([
    { id: 'A', x: 200, y: 100 },
    { id: 'B', x: 400, y: 100 },
    { id: 'C', x: 300, y: 250 },
  ]);
  const [edges, setEdges] = useState([
    { from: 'A', to: 'B' },
    { from: 'B', to: 'C' },
    { from: 'C', to: 'A' },
  ]);
  
  const [newNodeId, setNewNodeId] = useState('');
  const [edgeFrom, setEdgeFrom] = useState('');
  const [edgeTo, setEdgeTo] = useState('');
  const [explainer, setExplainer] = useState('Graphs consist of vertices (nodes) and edges (connections).');

  const addNode = () => {
    if (!newNodeId || nodes.find(n => n.id === newNodeId)) return;
    const newNode = {
      id: newNodeId.toUpperCase(),
      x: Math.random() * 600 + 100,
      y: Math.random() * 300 + 50
    };
    setNodes([...nodes, newNode]);
    setExplainer(`Added node ${newNode.id}.`);
    setNewNodeId('');
  };

  const addEdge = () => {
    if (!edgeFrom || !edgeTo || edgeFrom === edgeTo) return;
    if (edges.find(e => (e.from === edgeFrom && e.to === edgeTo) || (e.from === edgeTo && e.to === edgeFrom))) return;
    
    setEdges([...edges, { from: edgeFrom.toUpperCase(), to: edgeTo.toUpperCase() }]);
    setExplainer(`Added edge between ${edgeFrom} and ${edgeTo}.`);
    setEdgeFrom('');
    setEdgeTo('');
  };

  const handleReset = () => {
    setNodes([
      { id: 'A', x: 200, y: 100 },
      { id: 'B', x: 400, y: 100 },
      { id: 'C', x: 300, y: 250 },
    ]);
    setEdges([
      { from: 'A', to: 'B' },
      { from: 'B', to: 'C' },
      { from: 'C', to: 'A' },
    ]);
    setExplainer('Graph reset to default.');
  };

  const getNodePos = (id) => nodes.find(n => n.id === id) || { x: 0, y: 0 };

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold mb-2 text-fuchsia-400">Graph Visualizer</h1>
        <p className="text-gray-400 text-lg">Networks of Vertices and Edges</p>
      </header>

      <div className="bg-[#1e293b] p-6 rounded-2xl border border-gray-800 flex flex-wrap gap-6 items-end">
        {/* Node Controls */}
        <div className="flex items-end gap-2">
          <div className="space-y-2">
            <label className="text-sm text-gray-400">Node ID</label>
            <input 
              type="text"
              maxLength={2}
              value={newNodeId}
              onChange={(e) => setNewNodeId(e.target.value)}
              className="bg-[#0f172a] border border-gray-700 rounded-lg px-3 py-2 w-20 focus:outline-none focus:border-fuchsia-500 uppercase"
              placeholder="D"
            />
          </div>
          <button 
            onClick={addNode}
            className="bg-fuchsia-600 hover:bg-fuchsia-500 text-white px-4 py-2 rounded-lg font-medium transition-colors"
          >
            Add Node
          </button>
        </div>

        {/* Edge Controls */}
        <div className="flex items-end gap-2 border-l border-gray-700 pl-6">
          <div className="space-y-2">
            <label className="text-sm text-gray-400">From</label>
            <input 
              type="text"
              value={edgeFrom}
              onChange={(e) => setEdgeFrom(e.target.value)}
              className="bg-[#0f172a] border border-gray-700 rounded-lg px-3 py-2 w-16 focus:outline-none focus:border-fuchsia-500 uppercase"
              placeholder="A"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm text-gray-400">To</label>
            <input 
              type="text"
              value={edgeTo}
              onChange={(e) => setEdgeTo(e.target.value)}
              className="bg-[#0f172a] border border-gray-700 rounded-lg px-3 py-2 w-16 focus:outline-none focus:border-fuchsia-500 uppercase"
              placeholder="B"
            />
          </div>
          <button 
            onClick={addEdge}
            className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg font-medium transition-colors"
          >
            Connect
          </button>
        </div>

        <button 
          onClick={handleReset}
          className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2"
        >
          <RotateCcw size={18} /> Reset
        </button>
      </div>

      <div className="bg-[#0f172a] rounded-2xl border border-gray-800 h-[500px] relative overflow-hidden">
        <svg width="100%" height="100%" viewBox="0 0 800 500" className="cursor-crosshair">
          {/* Edges */}
          {edges.map((edge, idx) => {
            const start = getNodePos(edge.from);
            const end = getNodePos(edge.to);
            return (
              <motion.line
                key={`edge-${idx}`}
                x1={start.x} y1={start.y}
                x2={end.x} y2={end.y}
                stroke="#475569"
                strokeWidth="2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
              />
            );
          })}

          {/* Nodes */}
          {nodes.map((node) => (
            <motion.g
              key={node.id}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              whileHover={{ scale: 1.1 }}
              className="cursor-pointer"
            >
              <circle
                cx={node.x}
                cy={node.y}
                r="25"
                fill="#1e293b"
                stroke="#d946ef"
                strokeWidth="2"
              />
              <text
                x={node.x}
                y={node.y}
                dy="5"
                textAnchor="middle"
                fill="white"
                className="font-bold text-sm pointer-events-none"
              >
                {node.id}
              </text>
            </motion.g>
          ))}
        </svg>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-fuchsia-500/10 border border-fuchsia-500/20 p-6 rounded-2xl flex gap-4">
          <Info className="text-fuchsia-400 shrink-0" />
          <div>
            <h4 className="font-bold text-fuchsia-400 mb-2">Graph Insight</h4>
            <p className="text-gray-300 text-sm leading-relaxed">{explainer}</p>
          </div>
        </div>
        <div className="bg-emerald-500/10 border border-emerald-500/20 p-6 rounded-2xl">
          <h4 className="font-bold text-emerald-400 mb-3 flex items-center gap-2 text-lg">
             Representations
          </h4>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between border-b border-white/5 pb-1">
              <span className="text-gray-400">Adjacency List</span>
              <span className="text-emerald-400 font-mono font-bold">Space: O(V + E)</span>
            </div>
            <div className="flex justify-between border-b border-white/5 pb-1">
              <span className="text-gray-400">Adjacency Matrix</span>
              <span className="text-emerald-400 font-mono font-bold">Space: O(V²)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Graphs;
