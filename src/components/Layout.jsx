import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Layers, 
  Database, 
  Square, 
  GitCommit, 
  Share2, 
  Binary, 
  CircleDot,
  Menu,
  X,
  Code2
} from 'lucide-react';

const SidebarItem = ({ icon: Icon, label, to, active }) => (
  <Link
    to={to}
    className={`flex items-center space-x-3 p-3 rounded-lg transition-all duration-200 ${
      active 
        ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30' 
        : 'text-gray-400 hover:bg-gray-800 hover:text-white'
    }`}
  >
    <Icon size={20} />
    <span className="font-medium">{label}</span>
  </Link>
);

const Layout = ({ children }) => {
  const [isOpen, setIsOpen] = useState(true);
  const location = useLocation();

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', to: '/' },
    { icon: Square, label: 'Arrays', to: '/arrays' },
    { icon: Database, label: 'Hash Tables', to: '/hash-tables' },
    { icon: Layers, label: 'Stacks', to: '/stacks' },
    { icon: Layers, label: 'Queues', to: '/queues' },
    { icon: GitCommit, label: 'Linked Lists', to: '/linked-lists' },
    { icon: Share2, label: 'Trees', to: '/trees' },
    { icon: Binary, label: 'Heaps', to: '/heaps' },
    { icon: CircleDot, label: 'Graphs', to: '/graphs' },
    { icon: Database, label: 'Sets', to: '/sets' },
    { icon: Layers, label: 'Sorting', to: '/sorting' },
  ];

  return (
    <div className="min-h-screen bg-[#0f172a] text-white flex">
      {/* Sidebar */}
      <aside 
        className={`${
          isOpen ? 'w-64' : 'w-20'
        } bg-[#1e293b] border-r border-gray-800 transition-all duration-300 flex flex-col`}
      >
        <div className="p-6 flex items-center justify-between">
          {isOpen && (
            <div className="flex items-center space-x-2">
              <Code2 className="text-blue-500" />
              <span className="text-xl font-bold tracking-tight">DSA Visualizer</span>
            </div>
          )}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 hover:bg-gray-800 rounded-lg text-gray-400"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="flex-1 px-4 space-y-2 overflow-y-auto custom-scrollbar">
          {menuItems.map((item) => (
            <SidebarItem
              key={item.to}
              icon={item.icon}
              label={isOpen ? item.label : ''}
              to={item.to}
              active={location.pathname === item.to}
            />
          ))}
        </nav>

        <div className="p-4 border-t border-gray-800">
          <div className="text-xs text-gray-500 text-center">
            {isOpen ? 'Learn & Visualize DSA' : 'DSA'}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto bg-[#0f172a] relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(30,58,138,0.1),transparent)] pointer-events-none" />
        <div className="p-8 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
