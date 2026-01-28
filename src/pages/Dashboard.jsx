import React from 'react';
import { motion } from 'framer-motion';
import { 
  Square, 
  Database, 
  Layers, 
  GitCommit, 
  Share2, 
  Binary, 
  CircleDot,
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

const DSACard = ({ icon: Icon, title, description, to, color }) => (
  <motion.div
    whileHover={{ scale: 1.02, translateY: -5 }}
    className="bg-[#1e293b] p-6 rounded-2xl border border-gray-800 hover:border-blue-500/50 transition-all group"
  >
    <div className={`w-12 h-12 rounded-lg ${color} flex items-center justify-center mb-4 text-white shadow-lg`}>
      <Icon size={24} />
    </div>
    <h3 className="text-xl font-bold mb-2">{title}</h3>
    <p className="text-gray-400 text-sm mb-4 leading-relaxed">
      {description}
    </p>
    <Link 
      to={to} 
      className="flex items-center text-blue-400 font-medium hover:text-blue-300 transition-colors group-hover:gap-2"
    >
      Visualize <ArrowRight size={16} className="ml-1 transition-all" />
    </Link>
  </motion.div>
);

const Dashboard = () => {
  const structures = [
    {
      icon: Square,
      title: 'Arrays',
      description: 'Sequential collection of elements. Learn indexing, insertion, and deletion.',
      to: '/arrays',
      color: 'bg-rose-500'
    },
    {
      icon: Layers,
      title: 'Stacks & Queues',
      description: 'LIFO and FIFO structures. Understand push, pop, enqueue, and dequeue.',
      to: '/stacks',
      color: 'bg-amber-500'
    },
    {
      icon: GitCommit,
      title: 'Linked Lists',
      description: 'Dynamic collection of nodes. Visualize pointers and traversal.',
      to: '/linked-lists',
      color: 'bg-emerald-500'
    },
    {
      icon: Share2,
      title: 'Trees',
      description: 'Hierarchical structures. Explore Binary Search Trees and Traversals.',
      to: '/trees',
      color: 'bg-blue-500'
    },
    {
      icon: Binary,
      title: 'Heaps',
      description: 'Complete binary tree-based structure. Great for priority queues.',
      to: '/heaps',
      color: 'bg-violet-500'
    },
    {
      icon: CircleDot,
      title: 'Graphs',
      description: 'Complex networks of nodes and edges. Learn BFS and DFS.',
      to: '/graphs',
      color: 'bg-fuchsia-500'
    },
    {
      icon: Layers,
      title: 'Sorting',
      description: 'Visualize Bubble, Merge, Quick sort and more in action.',
      to: '/sorting',
      color: 'bg-indigo-500'
    },
  ];

  return (
    <div className="space-y-12">
      <header className="max-w-2xl">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-extrabold mb-4 bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent"
        >
          Master Data Structures
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-lg text-gray-400"
        >
          Interactive, visual, and educational tool to help you understand the core 
          foundations of computer science.
        </motion.p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {structures.map((item, idx) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.05 }}
          >
            <DSACard {...item} />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
