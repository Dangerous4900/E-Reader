import React from 'react';
import { MOCK_BOOKS } from '../data/books';
import { BarChart3, Clock, BookOpen, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

export const Stats = () => {
  const totalMinutes = MOCK_BOOKS.reduce((acc, b) => acc + (b.timeSpentMinutes || 0), 0);
  const totalHours = (totalMinutes / 60).toFixed(1);
  const booksRead = MOCK_BOOKS.filter(b => b.progress === 100).length;
  const pagesRead = MOCK_BOOKS.reduce((acc, b) => acc + Math.floor((b.progress / 100) * b.pages), 0);

  const stats = [
    { label: 'Hours Read', value: totalHours, icon: Clock, color: 'text-blue-600', bg: 'bg-blue-50 dark:bg-blue-900/20' },
    { label: 'Books Finished', value: booksRead, icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50 dark:bg-green-900/20' },
    { label: 'Pages Read', value: pagesRead, icon: BookOpen, color: 'text-purple-600', bg: 'bg-purple-50 dark:bg-purple-900/20' },
  ];

  const weeklyData = [12, 45, 30, 60, 20, 80, 40]; // Mock minutes per day
  const maxWeekly = Math.max(...weeklyData);

  return (
    <div className="pb-24 pt-4 px-4 max-w-2xl mx-auto dark:bg-neutral-900 min-h-screen transition-colors">
      <header className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Reading Stats</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm">Your reading journey at a glance</p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-4 bg-white dark:bg-neutral-800 rounded-2xl border border-gray-100 dark:border-neutral-700 shadow-sm flex flex-col items-center text-center"
          >
            <div className={`p-3 rounded-xl ${stat.bg} ${stat.color} mb-3`}>
              <stat.icon size={24} />
            </div>
            <span className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</span>
            <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">{stat.label}</span>
          </motion.div>
        ))}
      </div>

      <section className="bg-white dark:bg-neutral-800 p-6 rounded-2xl border border-gray-100 dark:border-neutral-700 shadow-sm mb-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="font-bold text-gray-900 dark:text-white">Weekly Activity</h2>
          <select className="text-xs font-medium bg-gray-50 dark:bg-neutral-700 border-none rounded-lg px-2 py-1 focus:ring-0 dark:text-white">
            <option>This Week</option>
            <option>Last Week</option>
          </select>
        </div>
        
        <div className="flex items-end justify-between h-40 gap-2">
          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-2">
              <motion.div 
                initial={{ height: 0 }}
                animate={{ height: `${(weeklyData[i] / maxWeekly) * 100}%` }}
                className="w-full bg-blue-100 dark:bg-blue-900/30 rounded-t-lg relative group"
              >
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                  {weeklyData[i]}m
                </div>
                {weeklyData[i] === maxWeekly && <div className="absolute inset-0 bg-blue-600 rounded-t-lg" />}
              </motion.div>
              <span className="text-[10px] font-bold text-gray-400 dark:text-gray-500">{day}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white dark:bg-neutral-800 p-6 rounded-2xl border border-gray-100 dark:border-neutral-700 shadow-sm">
        <h2 className="font-bold text-gray-900 dark:text-white mb-4">Achievements</h2>
        <div className="space-y-4">
          {[
            { title: 'Early Bird', desc: 'Read for 3 days in a row before 8 AM', progress: 100 },
            { title: 'Bookworm', desc: 'Read more than 500 pages in a month', progress: 65 },
            { title: 'Marathoner', desc: 'Read for 2 hours in a single session', progress: 30 },
          ].map((ach, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${ach.progress === 100 ? 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-600' : 'bg-gray-100 dark:bg-neutral-700 text-gray-400'}`}>
                <BarChart3 size={20} />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-center mb-1">
                  <h3 className="text-sm font-bold text-gray-900 dark:text-white">{ach.title}</h3>
                  <span className="text-[10px] font-bold text-gray-500 dark:text-gray-400">{ach.progress}%</span>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">{ach.desc}</p>
                <div className="w-full h-1 bg-gray-100 dark:bg-neutral-700 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600 transition-all" style={{ width: `${ach.progress}%` }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
