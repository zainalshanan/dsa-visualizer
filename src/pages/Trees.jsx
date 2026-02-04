import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, RotateCcw, Info, Play } from 'lucide-react';

// Tree Node Component
const TreeNode = ({ node, x, y, level, parentX, parentY }) => {
  if (!node) return null;

  const spread = 200 / Math.pow(2, level);
  const nextY = y + 80;

  return (
    <>
      {parentX !== null && (
        <motion.line
          layout
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1, x1: parentX, y1: parentY, x2: x, y2: y }}
          stroke="#3b82f6"
          strokeWidth="2"
        />
      )}

      <TreeNode 
        node={node.left} 
        x={x - spread} 
        y={nextY} 
        level={level + 1} 
        parentX={x}
        parentY={y}
      />
      <TreeNode 
        node={node.right} 
        x={x + spread} 
        y={nextY} 
        level={level + 1} 
        parentX={x}
        parentY={y}
      />

      <motion.g
        layout
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1, x, y }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        <circle
          cx={0}
          cy={0}
          r="22"
          fill="#1e293b"
          stroke="#3b82f6"
          strokeWidth="2"
          className="drop-shadow-lg"
        />
        <text
          x={0}
          y={0}
          dy="5"
          textAnchor="middle"
          fill="white"
          className="text-sm font-bold select-none"
        >
          {node.value}
        </text>
      </motion.g>
    </>
  );
};

const Trees = () => {
  const [root, setRoot] = useState({
    id: 1,
    value: 50,
    left: { 
      id: 2, value: 30, 
      left: { id: 3, value: 20, left: null, right: null }, 
      right: { id: 4, value: 40, left: null, right: null } 
    },
    right: { 
      id: 5, value: 70, 
      left: { id: 6, value: 60, left: null, right: null }, 
      right: { id: 7, value: 80, left: null, right: null } 
    }
  });
  const [inputValue, setInputValue] = useState('');
  const [explainer, setExplainer] = useState('Binary Search Trees keep left children smaller and right children larger.');

  const insertNode = (current, value) => {
    if (!current) return { id: Date.now(), value, left: null, right: null };
    
    if (value < current.value) {
      current.left = insertNode(current.left, value);
    } else if (value > current.value) {
      current.right = insertNode(current.right, value);
    }
    return { ...current };
  };

  const handleInsert = (e) => {
    if (e) e.preventDefault();
    if (inputValue === '') return;
    const val = parseInt(inputValue);
    setRoot(prev => insertNode(prev, val));
    setExplainer(`Inserted ${val}. Found its correct spot following BST rules.`);
    setInputValue('');
  };

  const handleReset = () => {
    setRoot({ id: Date.now(), value: 50, left: null, right: null });
    setExplainer('Tree reset to root node.');
  };

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold mb-2 text-blue-400">Binary Search Tree</h1>
        <p className="text-gray-400 text-lg">Hierarchical data representation</p>
      </header>

      <div className="bg-[#1e293b] p-6 rounded-2xl border border-gray-800 flex flex-wrap gap-4 items-end">
        <form onSubmit={handleInsert} className="flex items-end gap-4">
          <div className="space-y-2">
            <label className="text-sm text-gray-400">Node Value</label>
            <input 
              type="number"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="bg-[#0f172a] border border-gray-700 rounded-lg px-4 py-2 w-32 focus:outline-none focus:border-blue-500 text-lg"
              placeholder="Val"
            />
          </div>
          <button 
            type="submit"
            className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 text-lg"
          >
            <Plus size={20} /> Insert
          </button>
        </form>
        <button 
          onClick={handleReset}
          className="bg-gray-700 hover:bg-gray-600 text-white px-8 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 text-lg"
        >
          <RotateCcw size={20} /> Reset
        </button>
      </div>

      <div className="bg-[#0f172a] p-4 rounded-2xl border border-gray-800 min-h-[500px] flex items-center justify-center overflow-auto custom-scrollbar">
        <div className="min-w-[800px] min-h-[500px] flex items-center justify-center">
          <svg width="800" height="500" viewBox="0 0 800 500" className="overflow-visible">
            <TreeNode node={root} x={400} y={50} level={0} parentX={null} parentY={null} />
          </svg>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-blue-500/10 border border-blue-500/20 p-6 rounded-2xl flex gap-4">
          <Info className="text-blue-400 shrink-0" />
          <div>
            <h4 className="font-bold text-blue-400 mb-1">BST Property</h4>
            <p className="text-gray-300 text-sm leading-relaxed">{explainer}</p>
          </div>
        </div>
        <div className="bg-emerald-500/10 border border-emerald-500/20 p-6 rounded-2xl">
          <h4 className="font-bold text-emerald-400 mb-3 flex items-center gap-2 text-lg">
             Complexity
          </h4>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between border-b border-white/5 pb-1">
              <span className="text-gray-400">Search</span>
              <span className="text-emerald-400 font-mono font-bold">O(log n)</span>
            </div>
            <div className="flex justify-between border-b border-white/5 pb-1">
              <span className="text-gray-400">Insertion</span>
              <span className="text-emerald-400 font-mono font-bold">O(log n)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Deletion</span>
              <span className="text-emerald-400 font-mono font-bold">O(log n)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Trees;