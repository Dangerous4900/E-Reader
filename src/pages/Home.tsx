import React from 'react';
import { MOCK_BOOKS } from '../data/books';
import { BookCard } from '../components/BookCard';
import { Search, Bell } from 'lucide-react';

export const Home = () => {
  const continueReading = MOCK_BOOKS
    .filter(b => b.progress > 0 && b.progress < 100)
    .sort((a, b) => new Date(b.lastRead || 0).getTime() - new Date(a.lastRead || 0).getTime());
  
  const allBooks = [...MOCK_BOOKS].sort((a, b) => new Date(b.lastRead || 0).getTime() - new Date(a.lastRead || 0).getTime());

  return (
    <div className="pb-24 pt-4 px-4 max-w-2xl mx-auto dark:bg-neutral-900 min-h-screen transition-colors">
      <header className="flex justify-between items-center mb-8">
        <div className="flex-1 max-w-md relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input 
            type="text" 
            placeholder="Search your library..." 
            className="w-full pl-10 pr-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:text-white"
          />
        </div>
        <button className="ml-4 p-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
          <Bell size={24} />
        </button>
      </header>

      {continueReading.length > 0 && (
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Continue reading</h2>
          <div className="space-y-4">
            {continueReading.map(book => (
              <BookCard key={book.id} book={book} variant="large" />
            ))}
          </div>
        </section>
      )}

      <section className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Your Library</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {allBooks.map(book => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </section>
    </div>
  );
};
