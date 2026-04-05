import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Home } from './pages/Home';
import { Library } from './pages/Library';
import { Reader } from './pages/Reader';
import { BookDetails } from './pages/BookDetails';
import { Stats } from './pages/Stats';
import { Planner } from './pages/Planner';
import { BottomNav } from './components/BottomNav';
import { AnimatePresence } from 'motion/react';

import { ThemeToggle } from './components/ThemeToggle';

const AppContent = () => {
  const location = useLocation();
  const isReader = location.pathname.startsWith('/read/');

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-900 transition-colors">
      <ThemeToggle />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/library" element={<Library />} />
          <Route path="/book/:id" element={<BookDetails />} />
          <Route path="/read/:id" element={<Reader />} />
          <Route path="/stats" element={<Stats />} />
          <Route path="/planner" element={<Planner />} />
        </Routes>
      </AnimatePresence>
      
      {!isReader && <BottomNav />}
    </div>
  );
};

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
