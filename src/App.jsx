import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Arrays from './pages/Arrays';
import Stacks from './pages/Stacks';
import Queues from './pages/Queues';
import LinkedLists from './pages/LinkedLists';
import Trees from './pages/Trees';
import Heaps from './pages/Heaps';
import Graphs from './pages/Graphs';
import Sets from './pages/Sets';
import Sorting from './pages/Sorting';
import './App.css';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/arrays" element={<Arrays />} />
          <Route path="/stacks" element={<Stacks />} />
          <Route path="/queues" element={<Queues />} />
          <Route path="/linked-lists" element={<LinkedLists />} />
          <Route path="/trees" element={<Trees />} />
          <Route path="/heaps" element={<Heaps />} />
          <Route path="/graphs" element={<Graphs />} />
          <Route path="/sets" element={<Sets />} />
          <Route path="/sorting" element={<Sorting />} />
          {/* Add more routes as we build them */}
          <Route path="*" element={
            <div className="flex flex-col items-center justify-center h-[60vh]">
              <h1 className="text-4xl font-bold mb-4">404</h1>
              <p className="text-gray-400">This visualizer is currently under construction.</p>
            </div>
          } />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;