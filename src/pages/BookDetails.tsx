import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MOCK_BOOKS } from '../data/books';
import { ArrowLeft, Share2, MoreVertical, Star, Download, BookOpen } from 'lucide-react';
import { motion } from 'motion/react';

export const BookDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const book = MOCK_BOOKS.find(b => b.id === id);

  if (!book) return <div>Book not found</div>;

  return (
    <div className="pb-24 bg-white dark:bg-neutral-900 min-h-screen transition-colors">
      <header className="fixed top-0 left-0 right-0 h-16 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-md flex items-center justify-between px-4 z-40">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full text-gray-900 dark:text-white">
          <ArrowLeft size={24} />
        </button>
        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full text-gray-900 dark:text-white">
            <Share2 size={24} />
          </button>
          <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full text-gray-900 dark:text-white">
            <MoreVertical size={24} />
          </button>
        </div>
      </header>

      <div className="pt-20 px-6 max-w-2xl mx-auto">
        <div className="flex flex-col items-center text-center mb-8">
          <motion.img
            layoutId={`book-cover-${book.id}`}
            src={book.cover}
            alt={book.title}
            className="w-48 h-72 object-cover rounded-xl shadow-2xl mb-6"
            referrerPolicy="no-referrer"
          />
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{book.title}</h1>
          <p className="text-blue-600 dark:text-blue-400 font-medium mb-4">{book.author}</p>
          
          <div className="flex items-center gap-8 py-4 border-y border-gray-100 dark:border-neutral-800 w-full justify-center">
            <div className="flex flex-col items-center">
              <span className="text-gray-900 dark:text-white font-bold">{book.pages}</span>
              <span className="text-xs text-gray-500 dark:text-gray-400">Pages</span>
            </div>
            <div className="w-px h-8 bg-gray-200 dark:bg-neutral-800" />
            <div className="flex flex-col items-center">
              <span className="text-gray-900 dark:text-white font-bold">{book.category}</span>
              <span className="text-xs text-gray-500 dark:text-gray-400">Genre</span>
            </div>
            <div className="w-px h-8 bg-gray-200 dark:bg-neutral-800" />
            <div className="flex flex-col items-center">
              <span className="text-gray-900 dark:text-white font-bold">{book.progress}%</span>
              <span className="text-xs text-gray-500 dark:text-gray-400">Read</span>
            </div>
          </div>
        </div>

        <div className="flex gap-4 mb-8">
          <button 
            onClick={() => navigate(`/read/${book.id}`)}
            className="flex-1 bg-blue-600 text-white h-12 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-blue-700 transition-colors"
          >
            <BookOpen size={20} />
            {book.progress > 0 ? 'Continue' : 'Read'}
          </button>
          <button className="w-12 h-12 border border-gray-200 dark:border-neutral-700 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800">
            <Download size={20} />
          </button>
        </div>

        <section className="mb-8">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">About this ebook</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
            {book.description}
          </p>

          <div className="grid grid-cols-2 gap-6 pt-6 border-t border-gray-100 dark:border-neutral-800">
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Author</span>
              <p className="text-sm font-medium text-gray-900 dark:text-white">{book.author}</p>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Publisher</span>
              <p className="text-sm font-medium text-gray-900 dark:text-white">{book.publisher || 'Unknown'}</p>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Pages</span>
              <p className="text-sm font-medium text-gray-900 dark:text-white">{book.pages}</p>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Category</span>
              <p className="text-sm font-medium text-gray-900 dark:text-white">{book.category}</p>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Date Added</span>
              <p className="text-sm font-medium text-gray-900 dark:text-white">{book.dateAdded}</p>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Language</span>
              <p className="text-sm font-medium text-gray-900 dark:text-white">English</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
