import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, RotateCcw, Info, Split, Play, CircleDot } from 'lucide-react';

const Sets = () => {
  const [setA, setSetA] = useState(new Set([10, 20, 30]));
  const [inputValue, setInputValue] = useState('');
  const [explainer, setExplainer] = useState('Sets only store unique elements. Adding a duplicate has no effect.');

  const handleAdd = (e) => {
    if (e) e.preventDefault();
    if (inputValue === '') return;
    const val = parseInt(inputValue);
    
    if (setA.has(val)) {
      setExplainer(`Value ${val} is already in the set! Sets only keep unique items.`);
    } else {
      const newSet = new Set(setA);
      newSet.add(val);
      setSetA(newSet);
      setExplainer(`Added ${val} to the set.`);
    }
    setInputValue('');
  };

  const handleRemove = (val) => {
    const newSet = new Set(setA);
    newSet.delete(val);
    setSetA(newSet);
    setExplainer(`Removed ${val} from the set.`);
  };

  const handleReset = () => {
    setSetA(new Set([10, 20, 30]));
    setExplainer('Set reset to default unique values.');
  };

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold mb-2 text-rose-400">Set Visualizer</h1>
        <p className="text-gray-400 text-lg">Collection of Unique Elements</p>
      </header>

      <div className="bg-[#1e293b] p-6 rounded-2xl border border-gray-800 flex flex-wrap gap-4 items-end">
        <form onSubmit={handleAdd} className="flex items-end gap-4">
          <div className="space-y-2">
            <label className="text-sm text-gray-400">Element Value</label>
            <input 
              type="number"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="bg-[#0f172a] border border-gray-700 rounded-lg px-4 py-2 w-32 focus:outline-none focus:border-rose-500 text-lg"
              placeholder="Value"
            />
          </div>
          <button 
            type="submit"
            className="bg-rose-600 hover:bg-rose-500 text-white px-8 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 text-lg"
          >
            <Plus size={20} /> Add to Set
          </button>
        </form>
        <button 
          onClick={handleReset}
          className="bg-gray-700 hover:bg-gray-600 text-white px-8 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 text-lg"
        >
          <RotateCcw size={20} /> Reset
        </button>
      </div>

      <div className="bg-[#0f172a] p-12 rounded-2xl border border-gray-800 min-h-[350px] flex flex-col items-center justify-center relative overflow-hidden">
        {/* The "Set Container" Circle */}
        <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
          <CircleDot size={400} className="text-rose-500" />
        </div>

        <div className="flex flex-wrap justify-center gap-4 max-w-2xl relative z-10">
          <AnimatePresence mode="popLayout">
            {[...setA].map((val) => (
              <motion.div
                key={val}
                layout
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                whileHover={{ scale: 1.1, backgroundColor: '#f43f5e' }}
                className="w-24 h-24 bg-rose-500/20 border-2 border-rose-500/50 rounded-full flex items-center justify-center text-xl font-bold relative group cursor-pointer shadow-lg shadow-rose-500/10"
              >
                {val}
                <button 
                  onClick={() => handleRemove(val)}
                  className="absolute -top-1 -right-1 bg-gray-900 border border-gray-700 p-1.5 rounded-full text-rose-400 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-rose-500 hover:text-white"
                >
                  <Trash2 size={12} />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
          {setA.size === 0 && (
            <span className="text-gray-600 italic">Empty Set</span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-blue-500/10 border border-blue-500/20 p-6 rounded-2xl flex gap-4">
          <Info className="text-blue-400 shrink-0" />
          <div>
            <h4 className="font-bold text-blue-400 mb-1">Set Property</h4>
            <p className="text-gray-300 text-sm leading-relaxed">{explainer}</p>
          </div>
        </div>
        <div className="bg-emerald-500/10 border border-emerald-500/20 p-6 rounded-2xl">
          <h4 className="font-bold text-emerald-400 mb-3 flex items-center gap-2 text-lg">
             Complexity (Hash Set)
          </h4>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between border-b border-white/5 pb-1">
              <span className="text-gray-400">Search / Contains</span>
              <span className="text-emerald-400 font-mono font-bold">O(1)</span>
            </div>
            <div className="flex justify-between border-b border-white/5 pb-1">
              <span className="text-gray-400">Insertion</span>
              <span className="text-emerald-400 font-mono font-bold">O(1)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Deletion</span>
              <span className="text-emerald-400 font-mono font-bold">O(1)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sets;
