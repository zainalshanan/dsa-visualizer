import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, RotateCcw, Pause, RefreshCw, Info, ChevronRight } from 'lucide-react';

const ALGORITHMS = {
  bubble: {
    name: 'Bubble Sort',
    description: 'Repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order.',
    complexity: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)' },
    code: [
      'for i from 0 to n-1:',
      '  for j from 0 to n-i-1:',
      '    if array[j] > array[j+1]:',
      '      swap(array[j], array[j+1])'
    ]
  },
  selection: {
    name: 'Selection Sort',
    description: 'Finds the minimum element from the unsorted part and puts it at the beginning.',
    complexity: { best: 'O(n²)', average: 'O(n²)', worst: 'O(n²)' },
    code: [
      'for i from 0 to n-1:',
      '  min_idx = i',
      '  for j from i+1 to n:',
      '    if array[j] < array[min_idx]:',
      '      min_idx = j',
      '  swap(array[i], array[min_idx])'
    ]
  },
  insertion: {
    name: 'Insertion Sort',
    description: 'Builds the sorted array one item at a time by repeatedly moving the current element to its correct position.',
    complexity: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)' },
    code: [
      'for i from 1 to n:',
      '  key = array[i]',
      '  j = i - 1',
      '  while j >= 0 and array[j] > key:',
      '    array[j+1] = array[j]',
      '    j = j - 1',
      '  array[j+1] = key'
    ]
  }
};

const Sorting = () => {
  const [array, setArray] = useState([]);
  const [algorithm, setAlgorithm] = useState('bubble');
  const [sorting, setSorting] = useState(false);
  const [currentLine, setCurrentLine] = useState(-1);
  const [pointers, setPointers] = useState({ i: -1, j: -1, min: -1 });
  const [log, setLog] = useState('Click Start to visualize');
  const [speed, setSpeed] = useState(50);
  
  const sortingRef = useRef(false);
  const speedRef = useRef(50);

  useEffect(() => {
    generateArray();
    sortingRef.current = false;
  }, []);

  useEffect(() => {
    speedRef.current = speed;
  }, [speed]);

  const generateArray = () => {
    if (sorting) return;
    const newArray = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      value: Math.floor(Math.random() * 80) + 10,
      state: 'default'
    }));
    setArray(newArray);
    setPointers({ i: -1, j: -1, min: -1 });
    setCurrentLine(-1);
    setLog('New array generated');
  };

  const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms / (speedRef.current / 50)));

  // --- Algorithms ---

  const runBubbleSort = async () => {
    let arr = [...array];
    const n = arr.length;
    
    setCurrentLine(0); // for i from 0 to n-1
    await sleep(1000);

    for (let i = 0; i < n; i++) {
      setPointers(p => ({ ...p, i }));
      for (let j = 0; j < n - i - 1; j++) {
        if (!sortingRef.current) return;
        
        setPointers(p => ({ ...p, j }));
        setCurrentLine(1); // for j from 0 to n-i-1
        arr[j].state = 'compare';
        arr[j+1].state = 'compare';
        setArray([...arr]);
        setLog(`Comparing ${arr[j].value} and ${arr[j+1].value}`);
        await sleep(1000);

        setCurrentLine(2); // if array[j] > array[j+1]
        if (arr[j].value > arr[j+1].value) {
          setLog(`${arr[j].value} > ${arr[j+1].value}, need to swap`);
          arr[j].state = 'swap';
          arr[j+1].state = 'swap';
          setArray([...arr]);
          await sleep(1000);

          setCurrentLine(3); // swap
          let temp = arr[j];
          arr[j] = arr[j+1];
          arr[j+1] = temp;
          setArray([...arr]);
          await sleep(1000);
        }

        arr[j].state = 'default';
        arr[j+1].state = 'default';
        setArray([...arr]);
      }
      arr[n-i-1].state = 'sorted';
      setArray([...arr]);
    }
    finishSort();
  };

  const runSelectionSort = async () => {
    let arr = [...array];
    const n = arr.length;

    for (let i = 0; i < n; i++) {
      setCurrentLine(0);
      setPointers(p => ({ ...p, i, min: i }));
      let minIdx = i;
      arr[i].state = 'compare';
      setArray([...arr]);
      setLog(`Assume index ${i} is the minimum`);
      await sleep(1000);

      setCurrentLine(1); // min_idx = i
      await sleep(500);

      for (let j = i + 1; j < n; j++) {
        if (!sortingRef.current) return;
        setPointers(p => ({ ...p, j }));
        setCurrentLine(2); // for j from i+1 to n
        arr[j].state = 'compare';
        setArray([...arr]);
        setLog(`Checking if ${arr[j].value} is smaller than ${arr[minIdx].value}`);
        await sleep(1000);

        setCurrentLine(3); // if array[j] < array[min_idx]
        if (arr[j].value < arr[minIdx].value) {
          setLog(`Found new minimum: ${arr[j].value}`);
          arr[minIdx].state = 'default';
          minIdx = j;
          setPointers(p => ({ ...p, min: j }));
          arr[minIdx].state = 'swap';
          setArray([...arr]);
          setCurrentLine(4); // min_idx = j
          await sleep(1000);
        } else {
          arr[j].state = 'default';
          setArray([...arr]);
        }
      }

      setCurrentLine(5); // swap
      if (minIdx !== i) {
        setLog(`Swapping initial element ${arr[i].value} with minimum ${arr[minIdx].value}`);
        let temp = arr[i];
        arr[i] = arr[minIdx];
        arr[minIdx] = temp;
      }
      
      arr[minIdx].state = 'default';
      arr[i].state = 'sorted';
      setArray([...arr]);
      await sleep(1000);
    }
    finishSort();
  };

  const runInsertionSort = async () => {
    let arr = [...array];
    const n = arr.length;

    for (let i = 1; i < n; i++) {
      if (!sortingRef.current) return;
      setCurrentLine(0); // for i from 1 to n
      setPointers(p => ({ ...p, i }));
      let key = arr[i];
      let j = i - 1;
      
      arr[i].state = 'swap';
      setArray([...arr]);
      setLog(`Picking ${key.value} as key to insert`);
      setCurrentLine(1); // key = array[i]
      await sleep(1000);

      setCurrentLine(2); // j = i - 1
      await sleep(500);

      while (j >= 0 && arr[j].value > key.value) {
        if (!sortingRef.current) return;
        setCurrentLine(3); // while j >= 0 and array[j] > key
        setPointers(p => ({ ...p, j }));
        arr[j].state = 'compare';
        setArray([...arr]);
        setLog(`${arr[j].value} > ${key.value}, moving ${arr[j].value} forward`);
        await sleep(1000);

        setCurrentLine(4); // array[j+1] = array[j]
        arr[j+1] = arr[j];
        setArray([...arr]);
        await sleep(1000);

        setCurrentLine(5); // j = j - 1
        arr[j].state = 'default';
        j--;
        setPointers(p => ({ ...p, j }));
        await sleep(500);
      }
      
      setCurrentLine(6); // array[j+1] = key
      setLog(`Inserting ${key.value} at index ${j + 1}`);
      arr[j + 1] = key;
      arr.forEach((item, idx) => { if(idx <= i) item.state = 'sorted'; });
      setArray([...arr]);
      await sleep(1000);
    }
    finishSort();
  };

  const finishSort = () => {
    setSorting(false);
    sortingRef.current = false;
    setCurrentLine(-1);
    setPointers({ i: -1, j: -1, min: -1 });
    setLog('Sorting complete!');
    setArray(prev => prev.map(item => ({ ...item, state: 'sorted' })));
  };

  const handleStart = () => {
    if (sorting) return;
    setSorting(true);
    sortingRef.current = true;
    switch(algorithm) {
      case 'bubble': runBubbleSort(); break;
      case 'selection': runSelectionSort(); break;
      case 'insertion': runInsertionSort(); break;
      default: break;
    }
  };

  const handleStop = () => {
    setSorting(false);
    sortingRef.current = false;
    setLog('Stopped');
  };

  return (
    <div className="space-y-6">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold mb-2 text-indigo-400">Algorithm Visualizer</h1>
          <p className="text-gray-400">Step-by-step execution with pseudocode</p>
        </div>
        <div className="flex gap-2">
          {!sorting ? (
            <button onClick={handleStart} className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2 rounded-lg font-bold flex items-center gap-2">
              <Play size={20} fill="currentColor" /> Start
            </button>
          ) : (
            <button onClick={handleStop} className="bg-rose-600 hover:bg-rose-500 text-white px-6 py-2 rounded-lg font-bold flex items-center gap-2">
              <Pause size={20} fill="currentColor" /> Stop
            </button>
          )}
          <button onClick={generateArray} disabled={sorting} className="bg-gray-800 text-white px-4 py-2 rounded-lg border border-gray-700 hover:bg-gray-700">
            <RefreshCw size={20} />
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Visualizer */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-[#0f172a] rounded-2xl border border-gray-800 p-8 h-[400px] flex items-end justify-center gap-2 relative overflow-hidden">
            <AnimatePresence mode="popLayout">
              {array.map((item, idx) => (
                <div key={item.id} className="flex flex-col items-center flex-1 max-w-[50px]">
                  <motion.div
                    layout
                    initial={{ height: 0 }}
                    animate={{ 
                      height: `${item.value * 3}px`,
                      backgroundColor: 
                        item.state === 'sorted' ? '#10b981' : 
                        item.state === 'compare' ? '#fbbf24' : 
                        item.state === 'swap' ? '#f43f5e' : '#334155'
                    }}
                    className="w-full rounded-t-lg relative group flex items-end justify-center pb-2"
                  >
                    <span className="text-[10px] font-bold text-white/50">{item.value}</span>
                  </motion.div>
                  
                  {/* Pointers */}
                  <div className="h-12 w-full relative mt-2 flex justify-center">
                    {pointers.i === idx && (
                      <motion.div initial={{ y: 10 }} animate={{ y: 0 }} className="absolute text-indigo-400 flex flex-col items-center">
                        <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[8px] border-b-indigo-400 mb-1" />
                        <span className="text-xs font-bold">i</span>
                      </motion.div>
                    )}
                    {pointers.j === idx && (
                      <motion.div initial={{ y: 10 }} animate={{ y: 0 }} className="absolute text-amber-400 flex flex-col items-center translate-y-4">
                        <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[8px] border-b-amber-400 mb-1" />
                        <span className="text-xs font-bold">j</span>
                      </motion.div>
                    )}
                    {pointers.min === idx && (
                      <motion.div initial={{ y: 10 }} animate={{ y: 0 }} className="absolute text-rose-400 flex flex-col items-center translate-y-8">
                        <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[8px] border-b-rose-400 mb-1" />
                        <span className="text-xs font-bold">min</span>
                      </motion.div>
                    )}
                  </div>
                </div>
              ))}
            </AnimatePresence>
            
            <div className="absolute top-4 left-6 flex items-center gap-2 bg-gray-900/80 px-4 py-2 rounded-full border border-gray-800 backdrop-blur-sm">
              <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
              <span className="text-xs font-mono text-gray-300">{log}</span>
            </div>
          </div>

          <div className="bg-[#1e293b] p-6 rounded-2xl border border-gray-800 flex gap-6 items-center">
            <div className="space-y-2 flex-1">
              <div className="flex justify-between text-xs text-gray-400 uppercase font-bold tracking-widest">
                <span>Animation Speed</span>
                <span>{speed}%</span>
              </div>
              <input 
                type="range" min="1" max="100" value={speed} 
                onChange={(e) => setSpeed(parseInt(e.target.value))}
                className="w-full h-1.5 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
            </div>
            <div className="flex gap-2">
              {Object.keys(ALGORITHMS).map(key => (
                <button
                  key={key}
                  onClick={() => { setAlgorithm(key); generateArray(); }}
                  disabled={sorting}
                  className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                    algorithm === key ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                  }`}
                >
                  {ALGORITHMS[key].name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar: Pseudocode & Complexity */}
        <div className="space-y-6">
          <div className="bg-[#1e293b] rounded-2xl border border-gray-800 overflow-hidden">
            <div className="bg-gray-800/50 p-4 border-b border-gray-700 flex items-center gap-2">
              <ChevronRight size={18} className="text-indigo-400" />
              <span className="text-sm font-bold uppercase tracking-wider">Pseudocode</span>
            </div>
            <div className="p-4 font-mono text-sm space-y-1">
              {ALGORITHMS[algorithm].code.map((line, idx) => (
                <div 
                  key={idx}
                  className={`px-2 py-1 rounded transition-colors ${
                    currentLine === idx ? 'bg-indigo-500/20 text-indigo-300 border-l-2 border-indigo-500' : 'text-gray-500'
                  }`}
                >
                  <pre className="whitespace-pre-wrap">{line}</pre>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-2xl p-6">
            <div className="flex items-center gap-2 text-emerald-400 mb-4">
              <Info size={18} />
              <h4 className="font-bold uppercase text-xs tracking-widest">Complexity</h4>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-400 text-sm">Best Case</span>
                <span className="font-mono text-emerald-400 font-bold bg-emerald-500/10 px-2 py-1 rounded">{ALGORITHMS[algorithm].complexity.best}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400 text-sm">Average</span>
                <span className="font-mono text-amber-400 font-bold bg-amber-500/10 px-2 py-1 rounded">{ALGORITHMS[algorithm].complexity.average}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400 text-sm">Worst Case</span>
                <span className="font-mono text-rose-400 font-bold bg-rose-500/10 px-2 py-1 rounded">{ALGORITHMS[algorithm].complexity.worst}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sorting;