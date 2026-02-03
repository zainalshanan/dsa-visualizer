import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, RotateCcw, Info, ArrowRight, Play } from 'lucide-react';

const Node = ({ value, isLast }) => (
  <div className="flex items-center">
    <motion.div
      layout
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0, opacity: 0 }}
      className="w-20 h-20 bg-emerald-500/20 border-2 border-emerald-500/50 rounded-xl flex flex-col overflow-hidden shadow-lg shadow-emerald-500/10"
    >
      <div className="flex-1 flex items-center justify-center font-bold text-xl border-b border-emerald-500/30">
        {value}
      </div>
      <div className="h-6 bg-emerald-950/50 text-[10px] flex items-center justify-center uppercase tracking-widest text-emerald-400 font-bold">
        Next
      </div>
    </motion.div>
    
    {!isLast && (
      <motion.div 
        layout
        initial={{ width: 0, opacity: 0 }}
        animate={{ width: 48, opacity: 1 }}
        exit={{ width: 0, opacity: 0 }}
        className="flex items-center justify-center overflow-hidden"
      >
        <ArrowRight className="text-emerald-500 shrink-0" size={32} />
      </motion.div>
    )}
  </div>
);

const LinkedLists = () => {
  const [list, setList] = useState([
    { id: 1, val: 10 },
    { id: 2, val: 20 },
    { id: 3, val: 30 }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [explainer, setExplainer] = useState('Linked List nodes are connected via pointers.');

  const addHead = () => {
    if (inputValue === '') return;
    const newItem = { id: Date.now(), val: parseInt(inputValue) };
    setList([newItem, ...list]);
    setExplainer(`Added ${inputValue} to the Head. The new node now points to the previous head.`);
    setInputValue('');
  };

  const addTail = () => {
    if (inputValue === '') return;
    const newItem = { id: Date.now(), val: parseInt(inputValue) };
    setList([...list, newItem]);
    setExplainer(`Added ${inputValue} to the Tail. The previous tail node now points to this new node.`);
    setInputValue('');
  };

  const deleteNode = (index) => {
    const item = list[index];
    setList(list.filter((_, i) => i !== index));
    setExplainer(`Deleted node with value ${item.val}. The pointers have been updated to skip this node.`);
  };

  const handleReset = () => {
    setList([
      { id: 1, val: 10 },
      { id: 2, val: 20 },
      { id: 3, val: 30 }
    ]);
    setExplainer('List reset to default.');
  };

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold mb-2 text-emerald-400">Linked List Visualizer</h1>
        <p className="text-gray-400 text-lg">Linear collection of data elements (nodes)</p>
      </header>

      <div className="bg-[#1e293b] p-6 rounded-2xl border border-gray-800 flex flex-wrap gap-4 items-end">
        <div className="space-y-2">
          <label className="text-sm text-gray-400 text-lg">Node Value</label>
          <input 
            type="number"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="bg-[#0f172a] border border-gray-700 rounded-lg px-4 py-2 w-32 focus:outline-none focus:border-emerald-500 text-lg"
            placeholder="Value"
          />
        </div>
        <button 
          onClick={addHead}
          className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 text-lg"
        >
          <Plus size={20} /> Add Head
        </button>
        <button 
          onClick={addTail}
          className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 text-lg"
        >
          <Plus size={20} /> Add Tail
        </button>
        <button 
          onClick={handleReset}
          className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 text-lg"
        >
          <RotateCcw size={20} /> Reset
        </button>
      </div>

      <div className="bg-[#0f172a] p-12 rounded-2xl border border-gray-800 min-h-[300px] flex items-center justify-center overflow-x-auto custom-scrollbar">
        <div className="flex items-center min-w-max p-8">
          <div className="flex items-center gap-0">
            <div className="flex flex-col items-center mr-8 text-rose-400">
               <span className="text-[10px] font-bold uppercase mb-2">Head</span>
               <ArrowRight className="rotate-90" size={20} />
            </div>
            
            <AnimatePresence mode='popLayout'>
              {list.map((item, idx) => (
                <motion.div 
                  key={item.id} 
                  layout
                  className="flex items-center group relative"
                >
                  <Node 
                    value={item.val} 
                    isLast={idx === list.length - 1} 
                  />
                  <button 
                    onClick={() => deleteNode(idx)}
                    className="absolute -top-10 left-10 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all bg-rose-500/20 text-rose-500 p-1 rounded-md hover:bg-rose-500 hover:text-white"
                  >
                    <Trash2 size={14} />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>

            {list.length > 0 && (
              <motion.div layout className="flex flex-col items-center ml-8 text-blue-400">
                <span className="text-[10px] font-bold uppercase mb-2">Null</span>
                <div className="w-8 h-1 bg-blue-500/50 rounded-full" />
              </motion.div>
            )}
            
            {list.length === 0 && (
              <span className="text-gray-600 italic">Empty List</span>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-blue-500/10 border border-blue-500/20 p-6 rounded-2xl flex gap-4">
          <Info className="text-blue-400 shrink-0" />
          <div>
            <h4 className="font-bold text-blue-400 mb-1">Visual Guide</h4>
            <p className="text-gray-300 text-sm leading-relaxed">{explainer}</p>
          </div>
        </div>
        <div className="bg-emerald-500/10 border border-emerald-500/20 p-6 rounded-2xl">
          <h4 className="font-bold text-emerald-400 mb-3 flex items-center gap-2">
            <Play size={16} /> Operations Complexity
          </h4>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between border-b border-white/5 pb-1">
              <span className="text-gray-400">Insert/Delete at Head</span>
              <span className="text-emerald-400 font-mono font-bold">O(1)</span>
            </div>
            <div className="flex justify-between border-b border-white/5 pb-1">
              <span className="text-gray-400">Search / Access</span>
              <span className="text-amber-400 font-mono font-bold">O(n)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Insert/Delete at Tail</span>
              <span className="text-emerald-400 font-mono font-bold">O(1)*</span>
            </div>
            <p className="text-[10px] text-gray-500 mt-1">*With tail pointer</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LinkedLists;