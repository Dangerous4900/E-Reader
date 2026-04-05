import React, { useState, useEffect } from 'react';
import { MOCK_BOOKS } from '../data/books';
import { Calendar, BookOpen, Clock, ChevronRight, Search } from 'lucide-react';
import { motion } from 'motion/react';

export const Planner = () => {
  const [selectedBookId, setSelectedBookId] = useState(MOCK_BOOKS[0].id);
  const [searchQuery, setSearchQuery] = useState('');
  const [pagesPerDay, setPagesPerDay] = useState(20);
  const [targetDate, setTargetDate] = useState('');
  const [mode, setMode] = useState<'pages' | 'date'>('pages');

  const selectedBook = MOCK_BOOKS.find(b => b.id === selectedBookId) || MOCK_BOOKS[0];
  const remainingPages = selectedBook ? Math.floor(selectedBook.pages * (1 - (selectedBook.progress || 0) / 100)) : 0;

  const calculateEndDate = () => {
    if (!selectedBook || pagesPerDay <= 0) return 'N/A';
    const days = Math.ceil(remainingPages / pagesPerDay);
    const date = new Date();
    date.setDate(date.getDate() + days);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const calculatePagesPerDay = () => {
    if (!targetDate || !selectedBook) return 0;
    const target = new Date(targetDate);
    const today = new Date();
    const diffTime = Math.max(0, target.getTime() - today.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;
    return Math.ceil(remainingPages / diffDays);
  };

  if (!selectedBook) return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white dark:bg-neutral-900 text-gray-900 dark:text-white p-4">
      <h1 className="text-2xl font-bold mb-4">No books available</h1>
      <p className="text-gray-500 mb-6">Add some books to your library to start planning.</p>
    </div>
  );

  return (
    <div className="pb-24 pt-4 px-4 max-w-2xl mx-auto dark:bg-neutral-900 min-h-screen transition-colors">
      <header className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Reading Planner</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm">Plan your reading goals and stay on track</p>
      </header>

      <section className="bg-white dark:bg-neutral-800 p-6 rounded-2xl border border-gray-100 dark:border-neutral-700 shadow-sm mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-bold text-gray-900 dark:text-white">Select a Book</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input 
              type="text" 
              placeholder="Search..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-1.5 bg-gray-100 dark:bg-neutral-900 rounded-full text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:text-white w-32 sm:w-48"
            />
          </div>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
          {MOCK_BOOKS.filter(b => 
            b.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
            b.author.toLowerCase().includes(searchQuery.toLowerCase())
          ).map(book => (
            <button
              key={book.id}
              onClick={() => setSelectedBookId(book.id)}
              className={`min-w-[100px] flex flex-col items-center gap-2 transition-all ${
                selectedBookId === book.id ? 'scale-105' : 'opacity-50 grayscale'
              }`}
            >
              <img src={book.cover} alt={book.title} className="w-20 h-28 object-cover rounded-lg shadow-md" referrerPolicy="no-referrer" />
              <span className="text-[10px] font-bold text-gray-900 dark:text-white line-clamp-1 w-full text-center">{book.title}</span>
            </button>
          ))}
        </div>
      </section>

      <div className="flex gap-2 mb-6">
        <button 
          onClick={() => setMode('pages')}
          className={`flex-1 py-2 rounded-xl text-sm font-bold transition-colors ${
            mode === 'pages' ? 'bg-blue-600 text-white' : 'bg-gray-100 dark:bg-neutral-800 text-gray-600 dark:text-gray-400'
          }`}
        >
          Set Daily Pages
        </button>
        <button 
          onClick={() => setMode('date')}
          className={`flex-1 py-2 rounded-xl text-sm font-bold transition-colors ${
            mode === 'date' ? 'bg-blue-600 text-white' : 'bg-gray-100 dark:bg-neutral-800 text-gray-600 dark:text-gray-400'
          }`}
        >
          Set Target Date
        </button>
      </div>

      <section className="bg-blue-50 dark:bg-blue-900/10 p-8 rounded-3xl border border-blue-100 dark:border-blue-900/30 text-center mb-8">
        {mode === 'pages' ? (
          <>
            <div className="mb-6">
              <span className="text-sm text-blue-600 dark:text-blue-400 font-bold uppercase tracking-wider">I want to read</span>
              <div className="flex items-center justify-center gap-4 mt-2">
                <button 
                  onClick={() => setPagesPerDay(p => Math.max(1, p - 5))}
                  className="w-10 h-10 bg-white dark:bg-neutral-800 rounded-full flex items-center justify-center shadow-sm text-blue-600 dark:text-blue-400 font-bold"
                >
                  -
                </button>
                <span className="text-5xl font-black text-blue-900 dark:text-blue-100">{pagesPerDay}</span>
                <button 
                  onClick={() => setPagesPerDay(p => p + 5)}
                  className="w-10 h-10 bg-white dark:bg-neutral-800 rounded-full flex items-center justify-center shadow-sm text-blue-600 dark:text-blue-400 font-bold"
                >
                  +
                </button>
              </div>
              <span className="text-sm text-blue-600 dark:text-blue-400 font-bold uppercase tracking-wider block mt-2">pages per day</span>
            </div>
            <div className="pt-6 border-t border-blue-100 dark:border-blue-900/30">
              <p className="text-blue-900 dark:text-blue-200 font-medium">
                You will finish <span className="font-bold">"{selectedBook.title}"</span> on:
              </p>
              <p className="text-2xl font-black text-blue-600 dark:text-blue-400 mt-1">{calculateEndDate()}</p>
            </div>
          </>
        ) : (
          <>
            <div className="mb-6">
              <span className="text-sm text-blue-600 dark:text-blue-400 font-bold uppercase tracking-wider">I want to finish by</span>
              <input 
                type="date" 
                value={targetDate}
                onChange={(e) => setTargetDate(e.target.value)}
                className="block w-full mt-4 bg-white dark:bg-neutral-800 border-none rounded-xl p-4 text-center text-blue-900 dark:text-blue-100 font-bold focus:ring-2 focus:ring-blue-300 dark:focus:ring-blue-800"
              />
            </div>
            <div className="pt-6 border-t border-blue-100 dark:border-blue-900/30">
              <p className="text-blue-900 dark:text-blue-200 font-medium">
                You need to read:
              </p>
              <p className="text-4xl font-black text-blue-600 dark:text-blue-400 mt-1">
                {calculatePagesPerDay()} <span className="text-lg">pages/day</span>
              </p>
            </div>
          </>
        )}
      </section>

      <section className="bg-white dark:bg-neutral-800 p-6 rounded-2xl border border-gray-100 dark:border-neutral-700 shadow-sm">
        <h2 className="font-bold text-gray-900 dark:text-white mb-4">Reading Tips</h2>
        <div className="space-y-4">
          {[
            { icon: Clock, title: 'Consistency is key', desc: 'Try to read at the same time every day to build a habit.' },
            { icon: BookOpen, title: 'Active reading', desc: 'Take notes or highlight passages to stay engaged.' },
          ].map((tip, i) => (
            <div key={i} className="flex gap-4">
              <div className="w-10 h-10 bg-gray-50 dark:bg-neutral-700 rounded-xl flex items-center justify-center text-blue-600 dark:text-blue-400">
                <tip.icon size={20} />
              </div>
              <div>
                <h3 className="text-sm font-bold text-gray-900 dark:text-white">{tip.title}</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">{tip.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
