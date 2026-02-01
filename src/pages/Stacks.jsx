import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, RotateCcw, Info, Play, ArrowDown } from 'lucide-react';

const Stacks = () => {
  const [stack, setStack] = useState([
    { id: 1, val: 70 },
    { id: 2, val: 55 },
    { id: 3, val: 40 }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [explainer, setExplainer] = useState('Stack is a LIFO (Last-In-First-Out) structure.');

  const handlePush = () => {
    if (inputValue === '') return;
    const val = parseInt(inputValue);
    const newItem = { id: Date.now(), val };
    setStack([newItem, ...stack]);
    setExplainer(`Pushed ${val} onto the stack. It's now at the top.`);
    setInputValue('');
  };

  const handlePop = () => {
    if (stack.length === 0) {
      setExplainer('Stack Underflow! Nothing to pop.');
      return;
    }
    const item = stack[0];
    setStack(stack.slice(1));
    setExplainer(`Popped ${item.val} from the top of the stack.`);
  };

  const handleReset = () => {
    setStack([
      { id: 1, val: 70 },
      { id: 2, val: 55 },
      { id: 3, val: 40 }
    ]);
    setExplainer('Stack reset to default.');
  };

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold mb-2 text-amber-400">Stack Visualizer</h1>
        <p className="text-gray-400 text-lg">LIFO (Last-In, First-Out) Principle</p>
      </header>

      <div className="bg-[#1e293b] p-6 rounded-2xl border border-gray-800 flex flex-wrap gap-4 items-end">
        <div className="space-y-2">
          <label className="text-sm text-gray-400 text-lg">Value</label>
          <input 
            type="number"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="bg-[#0f172a] border border-gray-700 rounded-lg px-4 py-2 w-32 focus:outline-none focus:border-amber-500 text-lg"
            placeholder="Value"
          />
        </div>
        <button 
          onClick={handlePush}
          className="bg-amber-600 hover:bg-amber-500 text-white px-8 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 text-lg"
        >
          <Plus size={20} /> Push
        </button>
        <button 
          onClick={handlePop}
          className="bg-rose-600 hover:bg-rose-500 text-white px-8 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 text-lg"
        >
          <Trash2 size={20} /> Pop
        </button>
        <button 
          onClick={handleReset}
          className="bg-gray-700 hover:bg-gray-600 text-white px-8 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 text-lg"
        >
          <RotateCcw size={20} /> Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-[500px]">
        {/* Visualizer */}
        <div className="bg-[#0f172a] p-8 rounded-2xl border border-gray-800 flex flex-col items-center justify-end relative overflow-hidden">
          <div className="absolute top-10 flex flex-col items-center text-amber-500/50">
            <ArrowDown className="animate-bounce" />
            <span className="text-xs uppercase tracking-widest font-bold">Top of Stack</span>
          </div>
          
          <div className="w-48 border-x-4 border-b-4 border-gray-700 rounded-b-xl flex flex-col-reverse p-4 gap-2 min-h-[400px]">
            <AnimatePresence mode='popLayout'>
              {stack.slice().reverse().map((item, idx) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: -50, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 100, scale: 0.5 }}
                  transition={{ type: "spring", damping: 15 }}
                  className="h-16 bg-amber-500/20 border-2 border-amber-500/50 rounded-lg flex items-center justify-center font-bold text-xl relative group"
                >
                  {item.val}
                  <span className="absolute -left-12 text-xs text-gray-500">
                    [{stack.length - 1 - idx}]
                  </span>
                </motion.div>
              ))}
            </AnimatePresence>
            {stack.length === 0 && (
              <div className="h-full flex items-center justify-center text-gray-600 italic text-sm">
                Stack is empty
              </div>
            )}
          </div>
        </div>

        {/* Info Area */}
        <div className="space-y-6">
          <div className="bg-amber-500/10 border border-amber-500/20 p-6 rounded-2xl flex gap-4">
            <Info className="text-amber-400 shrink-0" />
            <div>
              <h4 className="font-bold text-amber-400 mb-2 text-lg">Stack Operations</h4>
              <p className="text-gray-300 leading-relaxed text-lg">{explainer}</p>
            </div>
          </div>

          <div className="bg-gray-800/30 border border-gray-700 p-6 rounded-2xl">
            <h4 className="font-bold text-white mb-4 flex items-center gap-2">
              <Play size={16} /> Pseudo-code
            </h4>
            <pre className="text-sm font-mono text-gray-400 space-y-1">
              <div className="text-blue-400">push(value):</div>
              <div className="pl-4">stack[top++] = value</div>
              <div className="text-rose-400 mt-2">pop():</div>
              <div className="pl-4">return stack[--top]</div>
            </pre>
          </div>

          <div className="bg-emerald-500/10 border border-emerald-500/20 p-6 rounded-2xl">
            <h4 className="font-bold text-emerald-400 mb-3 text-lg">Complexity</h4>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-gray-400">Push</span>
                <span className="text-emerald-400 font-mono">O(1)</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-gray-400">Pop</span>
                <span className="text-emerald-400 font-mono">O(1)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Search</span>
                <span className="text-amber-400 font-mono">O(n)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Access</span>
                <span className="text-amber-400 font-mono">O(n)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Stacks;