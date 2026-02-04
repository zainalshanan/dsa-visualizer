import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, RotateCcw, Info, ArrowUp, LayoutGrid, ToggleLeft, ToggleRight } from 'lucide-react';

const HeapNode = ({ value, x, y, index, id }) => {
  return (
    <motion.g
      layout
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1, x, y }}
      exit={{ scale: 0, opacity: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
    >
      <circle
        cx={0}
        cy={0}
        r="20"
        fill="#1e293b"
        stroke="#a855f7"
        strokeWidth="2"
        className="drop-shadow-lg"
      />
      <text
        x={0}
        y={0}
        dy="5"
        textAnchor="middle"
        fill="white"
        className="text-xs font-bold select-none"
      >
        {value}
      </text>
      <text
        x={0}
        y={-28}
        textAnchor="middle"
        fill="#64748b"
        className="text-[10px] font-mono"
      >
        [{index}]
      </text>
    </motion.g>
  );
};

const Heaps = () => {
  // Use objects for stable animation tracking
  const [heap, setHeap] = useState([
    { id: 1, val: 90 },
    { id: 2, val: 70 },
    { id: 3, val: 80 },
    { id: 4, val: 40 },
    { id: 5, val: 50 },
    { id: 6, val: 60 }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isMaxHeap, setIsMaxHeap] = useState(true);
  const [explainer, setExplainer] = useState('Max Heap: Every parent is greater than its children.');

  const compare = useCallback((a, b) => {
    return isMaxHeap ? a.val > b.val : a.val < b.val;
  }, [isMaxHeap]);

  const bubbleUp = (arr, index) => {
    while (index > 0) {
      let parentIdx = Math.floor((index - 1) / 2);
      if (compare(arr[parentIdx], arr[index]) || arr[parentIdx].val === arr[index].val) break;
      [arr[index], arr[parentIdx]] = [arr[parentIdx], arr[index]];
      index = parentIdx;
    }
    return arr;
  };

  const bubbleDown = (arr, index) => {
    const length = arr.length;
    while (true) {
      let left = 2 * index + 1;
      let right = 2 * index + 2;
      let swap = null;

      if (left < length) {
        if (compare(arr[left], arr[index])) swap = left;
      }
      if (right < length) {
        if (
          (swap === null && compare(arr[right], arr[index])) ||
          (swap !== null && compare(arr[right], arr[left]))
        ) {
          swap = right;
        }
      }

      if (swap === null) break;
      [arr[index], arr[swap]] = [arr[swap], arr[index]];
      index = swap;
    }
    return arr;
  };

  const handleInsert = (e) => {
    if (e) e.preventDefault();
    if (inputValue === '') return;
    const val = parseInt(inputValue);
    const newItem = { id: Date.now(), val };
    const newHeap = [...heap, newItem];
    bubbleUp(newHeap, newHeap.length - 1);
    setHeap(newHeap);
    setExplainer(`Inserted ${val} and "bubbled up" to maintain ${isMaxHeap ? 'Max' : 'Min'} Heap property.`);
    setInputValue('');
  };

  const handleExtractTop = () => {
    if (heap.length === 0) return;
    const top = heap[0];
    const newHeap = [...heap];
    const last = newHeap.pop();
    
    if (newHeap.length > 0) {
      newHeap[0] = last;
      bubbleDown(newHeap, 0);
    }
    
    setHeap(newHeap);
    setExplainer(`Extracted ${isMaxHeap ? 'max' : 'min'} value ${top.val}. Last element moved to root and "bubbled down".`);
  };

  const handleReset = () => {
    const initial = isMaxHeap 
      ? [{id:1, val:90}, {id:2, val:70}, {id:3, val:80}, {id:4, val:40}, {id:5, val:50}, {id:6, val:60}]
      : [{id:1, val:10}, {id:2, val:30}, {id:3, val:20}, {id:4, val:50}, {id:5, val:40}, {id:6, val:60}];
    setHeap(initial);
    setExplainer(`${isMaxHeap ? 'Max' : 'Min'} Heap reset to default state.`);
  };

  const toggleHeapType = () => {
    setIsMaxHeap(!isMaxHeap);
    setHeap([]); 
    setExplainer(`Switched to ${!isMaxHeap ? 'Max' : 'Min'} Heap. Heap cleared.`);
  };

  const getCoords = (index) => {
    const level = Math.floor(Math.log2(index + 1));
    const posInLevel = index - (Math.pow(2, level) - 1);
    const levelWidth = Math.pow(2, level);
    const x = (posInLevel + 0.5) * (800 / levelWidth);
    const y = 50 + level * 80;
    return { x, y };
  };

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold mb-2 text-violet-400">Heap Visualizer</h1>
          <p className="text-gray-400 text-lg">Priority Queue Implementation ({isMaxHeap ? 'Max' : 'Min'} Heap)</p>
        </div>
        <button 
          onClick={toggleHeapType}
          className="flex items-center gap-2 px-4 py-2 bg-gray-800 rounded-lg border border-gray-700 hover:border-violet-500 transition-colors"
        >
          <span className={isMaxHeap ? 'text-violet-400 font-bold' : 'text-gray-500'}>Max</span>
          {isMaxHeap ? <ToggleRight className="text-violet-500" size={24} /> : <ToggleLeft className="text-gray-500" size={24} />}
          <span className={!isMaxHeap ? 'text-violet-400 font-bold' : 'text-gray-500'}>Min</span>
        </button>
      </header>

      <div className="bg-[#1e293b] p-6 rounded-2xl border border-gray-800 flex flex-wrap gap-4 items-end">
        <form onSubmit={handleInsert} className="flex items-end gap-4">
          <div className="space-y-2">
            <label className="text-sm text-gray-400 text-lg">Value</label>
            <input 
              type="number"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="bg-[#0f172a] border border-gray-700 rounded-lg px-4 py-2 w-32 focus:outline-none focus:border-violet-500 text-lg"
              placeholder="Value"
            />
          </div>
          <button 
            type="submit"
            className="bg-violet-600 hover:bg-violet-500 text-white px-8 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 text-lg"
          >
            <Plus size={20} /> Insert
          </button>
        </form>
        <button 
          onClick={handleExtractTop}
          className="bg-rose-600 hover:bg-rose-500 text-white px-8 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 text-lg"
        >
          <ArrowUp size={20} /> Extract {isMaxHeap ? 'Max' : 'Min'}
        </button>
        <button 
          onClick={handleReset}
          className="bg-gray-700 hover:bg-gray-600 text-white px-8 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 text-lg"
        >
          <RotateCcw size={20} /> Reset
        </button>
      </div>

      <div className="grid grid-cols-1 gap-8">
        <div className="bg-[#0f172a] p-8 rounded-2xl border border-gray-800 min-h-[400px] flex flex-col items-center overflow-auto custom-scrollbar">
          <span className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-8 flex items-center gap-2">
             Logical Tree Structure
          </span>
          <div className="min-w-[800px] flex justify-center">
            <svg width="800" height="350" viewBox="0 0 800 350" className="overflow-visible">
              {/* Edges Pass */}
              {heap.map((_, idx) => {
                const { x, y } = getCoords(idx);
                const leftIdx = 2 * idx + 1;
                const rightIdx = 2 * idx + 2;
                return (
                  <React.Fragment key={`edges-${idx}`}>
                    {leftIdx < heap.length && (
                      <motion.line
                        layout
                        x1={x} y1={y}
                        x2={getCoords(leftIdx).x} y2={getCoords(leftIdx).y}
                        stroke="#4c1d95" strokeWidth="2"
                      />
                    )}
                    {rightIdx < heap.length && (
                      <motion.line
                        layout
                        x1={x} y1={y}
                        x2={getCoords(rightIdx).x} y2={getCoords(rightIdx).y}
                        stroke="#4c1d95" strokeWidth="2"
                      />
                    )}
                  </React.Fragment>
                );
              })}

              {/* Nodes Pass */}
              <AnimatePresence>
                {heap.map((item, idx) => {
                  const { x, y } = getCoords(idx);
                  return (
                    <HeapNode 
                      key={item.id} 
                      value={item.val} 
                      x={x} y={y} 
                      index={idx} 
                      id={item.id}
                    />
                  );
                })}
              </AnimatePresence>
            </svg>
          </div>
        </div>

        {/* Physical Array View */}
        <div className="bg-[#0f172a] p-8 rounded-2xl border border-gray-800">
          <span className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-6 flex items-center gap-2">
            <LayoutGrid size={14} /> Physical Array Storage
          </span>
          <div className="flex flex-wrap gap-2">
            <AnimatePresence mode="popLayout">
              {heap.map((item, idx) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  className="w-14 h-14 bg-violet-500/10 border border-violet-500/30 rounded-lg flex flex-col items-center justify-center font-bold text-lg relative"
                >
                  {item.val}
                  <span className="absolute -bottom-6 text-[10px] text-gray-500">[{idx}]</span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
      {/* Footer info remains same */}
    </div>
  );
};

export default Heaps;
