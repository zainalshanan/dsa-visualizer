import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, RotateCcw, Info, Play } from 'lucide-react';

const Arrays = () => {
  const [array, setArray] = useState([
    { id: 1, val: 10 },
    { id: 2, val: 25 },
    { id: 3, val: 40 },
    { id: 4, val: 55 },
    { id: 5, val: 70 }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [indexValue, setIndexValue] = useState('');
  const [highlightedIndex, setHighlightedIndex] = useState(null);
  const [explainer, setExplainer] = useState('Welcome! Arrays are contiguous blocks of memory.');

  const handleAdd = () => {
    if (inputValue === '') return;
    const val = parseInt(inputValue);
    const idx = indexValue !== '' ? parseInt(indexValue) : array.length;
    
    if (idx < 0 || idx > array.length) {
      setExplainer('Index out of bounds!');
      return;
    }

    const newItem = { id: Date.now(), val };
    const newArray = [...array];
    newArray.splice(idx, 0, newItem);
    setArray(newArray);
    setHighlightedIndex(idx);
    setExplainer(`Inserted ${val} at index ${idx}.`);
    setInputValue('');
    setIndexValue('');
    
    // Reset highlight after animation
    setTimeout(() => setHighlightedIndex(null), 1000);
  };

  const handleDelete = (index) => {
    const item = array[index];
    const newArray = array.filter((_, i) => i !== index);
    setArray(newArray);
    setExplainer(`Deleted ${item.val} from index ${index}.`);
  };

  const handleReset = () => {
    setArray([
      { id: 1, val: 10 },
      { id: 2, val: 25 },
      { id: 3, val: 40 },
      { id: 4, val: 55 },
      { id: 5, val: 70 }
    ]);
    setHighlightedIndex(null);
    setExplainer('Reset to default array.');
  };

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold mb-2">Array Visualizer</h1>
        <p className="text-gray-400">Manage elements in a contiguous memory structure.</p>
      </header>

      {/* Control Panel */}
      <div className="bg-[#1e293b] p-6 rounded-2xl border border-gray-800 flex flex-wrap gap-4 items-end">
        <div className="space-y-2">
          <label className="text-sm text-gray-400">Value</label>
          <input 
            type="number"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="bg-[#0f172a] border border-gray-700 rounded-lg px-4 py-2 w-24 focus:outline-none focus:border-blue-500"
            placeholder="Val"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm text-gray-400">Index (Optional)</label>
          <input 
            type="number"
            value={indexValue}
            onChange={(e) => setIndexValue(e.target.value)}
            className="bg-[#0f172a] border border-gray-700 rounded-lg px-4 py-2 w-24 focus:outline-none focus:border-blue-500"
            placeholder="End"
          />
        </div>
        <button 
          onClick={handleAdd}
          className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center gap-2"
        >
          <Plus size={18} /> Insert
        </button>
        <button 
          onClick={handleReset}
          className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center gap-2"
        >
          <RotateCcw size={18} /> Reset
        </button>
      </div>

      {/* Visualizer Area */}
      <div className="bg-[#0f172a] p-12 rounded-2xl border border-gray-800 min-h-[300px] flex items-center justify-center relative overflow-hidden">
        <div className="flex flex-wrap justify-center gap-2">
          <AnimatePresence mode='popLayout'>
            {array.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20, scale: 0.8 }}
                animate={{ 
                  opacity: 1, 
                  y: 0, 
                  scale: 1,
                  backgroundColor: highlightedIndex === idx ? '#3b82f6' : '#1e293b'
                }}
                exit={{ opacity: 0, scale: 0, y: -20 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className="w-16 h-16 border border-gray-700 rounded-lg flex flex-col items-center justify-center relative group cursor-pointer"
              >
                <span className="text-lg font-bold">{item.val}</span>
                <span className="text-[10px] text-gray-500 absolute -top-6">Index: {idx}</span>
                <button 
                  onClick={() => handleDelete(idx)}
                  className="absolute -bottom-8 opacity-0 group-hover:opacity-100 transition-opacity text-rose-500 hover:text-rose-400"
                >
                  <Trash2 size={16} />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
          {array.length === 0 && (
            <p className="text-gray-500 italic">Array is empty. Add elements to begin.</p>
          )}
        </div>
      </div>

      {/* Info & Complexity */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-blue-500/10 border border-blue-500/20 p-6 rounded-2xl flex gap-4">
          <Info className="text-blue-400 shrink-0" />
          <div>
            <h4 className="font-bold text-blue-400 mb-1">How it works</h4>
            <p className="text-gray-300 text-sm">{explainer}</p>
          </div>
        </div>
        <div className="bg-amber-500/10 border border-amber-500/20 p-6 rounded-2xl">
          <h4 className="font-bold text-amber-400 mb-3 flex items-center gap-2">
            <Play size={16} /> Complexity
          </h4>
          <div className="space-y-2 text-sm text-gray-300">
            <div className="flex justify-between">
              <span>Access</span>
              <span className="text-emerald-400 font-mono">O(1)</span>
            </div>
            <div className="flex justify-between">
              <span>Search</span>
              <span className="text-amber-400 font-mono">O(n)</span>
            </div>
            <div className="flex justify-between">
              <span>Insertion</span>
              <span className="text-amber-400 font-mono">O(n)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Arrays;