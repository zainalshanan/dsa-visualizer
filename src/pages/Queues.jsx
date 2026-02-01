import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, RotateCcw, Info, Play, ArrowLeft } from 'lucide-react';

const Queues = () => {
  const [queue, setQueue] = useState([
    { id: 1, val: 10 },
    { id: 2, val: 20 },
    { id: 3, val: 30 }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [explainer, setExplainer] = useState('Queue is a FIFO (First-In-First-Out) structure.');

  const handleEnqueue = () => {
    if (inputValue === '') return;
    const val = parseInt(inputValue);
    const newItem = { id: Date.now(), val };
    setQueue([...queue, newItem]);
    setExplainer(`Enqueued ${val} at the Rear. It will be the last to leave.`);
    setInputValue('');
  };

  const handleDequeue = () => {
    if (queue.length === 0) {
      setExplainer('Queue Underflow! Nothing to dequeue.');
      return;
    }
    const item = queue[0];
    setQueue(queue.slice(1));
    setExplainer(`Dequeued ${item.val} from the Front.`);
  };

  const handleReset = () => {
    setQueue([
      { id: 1, val: 10 },
      { id: 2, val: 20 },
      { id: 3, val: 30 }
    ]);
    setExplainer('Queue reset to default.');
  };

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold mb-2 text-emerald-400">Queue Visualizer</h1>
        <p className="text-gray-400 text-lg">FIFO (First-In, First-Out) Principle</p>
      </header>

      <div className="bg-[#1e293b] p-6 rounded-2xl border border-gray-800 flex flex-wrap gap-4 items-end">
        <div className="space-y-2">
          <label className="text-sm text-gray-400 text-lg">Value</label>
          <input 
            type="number"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="bg-[#0f172a] border border-gray-700 rounded-lg px-4 py-2 w-32 focus:outline-none focus:border-emerald-500 text-lg"
            placeholder="Value"
          />
        </div>
        <button 
          onClick={handleEnqueue}
          className="bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 text-lg"
        >
          <Plus size={20} /> Enqueue
        </button>
        <button 
          onClick={handleDequeue}
          className="bg-rose-600 hover:bg-rose-500 text-white px-8 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 text-lg"
        >
          <Trash2 size={20} /> Dequeue
        </button>
        <button 
          onClick={handleReset}
          className="bg-gray-700 hover:bg-gray-600 text-white px-8 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 text-lg"
        >
          <RotateCcw size={20} /> Reset
        </button>
      </div>

      {/* Visualizer */}
      <div className="bg-[#0f172a] p-12 rounded-2xl border border-gray-800 min-h-[400px] flex flex-col items-center justify-center relative overflow-hidden">
        <div className="flex items-center gap-4">
          <div className="flex flex-col items-center gap-2 text-rose-400">
            <span className="text-xs font-bold uppercase tracking-tighter">Front (Exit)</span>
            <ArrowLeft className="animate-pulse" />
          </div>

          <div className="flex border-y-4 border-gray-700 py-12 px-4 gap-2 min-w-[400px] bg-gray-900/50 rounded-lg items-center justify-center">
            <AnimatePresence mode='popLayout'>
              {queue.map((item, idx) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, x: 50, scale: 0.8 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -50, scale: 0.5 }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  className="w-20 h-20 bg-emerald-500/20 border-2 border-emerald-500/50 rounded-lg flex items-center justify-center font-bold text-xl relative shrink-0"
                >
                  {item.val}
                  <span className="absolute -bottom-8 text-[10px] text-gray-400 font-mono">
                    POS: {idx}
                  </span>
                </motion.div>
              ))}
            </AnimatePresence>
            {queue.length === 0 && (
              <div className="text-gray-600 italic">Queue is empty</div>
            )}
          </div>

          <div className="flex flex-col items-center gap-2 text-emerald-400">
            <span className="text-xs font-bold uppercase tracking-tighter">Rear (Entry)</span>
            <ArrowLeft className="rotate-180 animate-pulse" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-blue-500/10 border border-blue-500/20 p-6 rounded-2xl flex gap-4">
          <Info className="text-blue-400 shrink-0" />
          <div>
            <h4 className="font-bold text-blue-400 mb-1">Queue Concept</h4>
            <p className="text-gray-300 text-sm leading-relaxed">{explainer}</p>
          </div>
        </div>
        <div className="bg-emerald-500/10 border border-emerald-500/20 p-6 rounded-2xl">
          <h4 className="font-bold text-emerald-400 mb-3 flex items-center gap-2">
            <Play size={16} /> Time Complexity
          </h4>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex justify-between border-b border-white/5 pb-1">
              <span className="text-gray-400">Enqueue</span>
              <span className="text-emerald-400 font-mono font-bold">O(1)</span>
            </div>
            <div className="flex justify-between border-b border-white/5 pb-1">
              <span className="text-gray-400">Dequeue</span>
              <span className="text-emerald-400 font-mono font-bold">O(1)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Queues;