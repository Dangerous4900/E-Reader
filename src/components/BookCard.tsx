import React from 'react';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import { Book } from '../types';
import { motion } from 'motion/react';

interface BookCardProps {
  book: Book;
  variant?: 'large' | 'small';
}

export const BookCard = ({ book, variant = 'small' }: BookCardProps) => {
  if (variant === 'large') {
    return (
      <Link to={`/book/${book.id}`} className="block group">
        <motion.div 
          whileHover={{ y: -4 }}
          className="flex gap-4 p-4 bg-white dark:bg-neutral-800 rounded-2xl border border-gray-100 dark:border-neutral-700 shadow-sm hover:shadow-md transition-all"
        >
          <img
            src={book.cover}
            alt={book.title}
            className="w-24 h-36 object-cover rounded-lg shadow-md"
            referrerPolicy="no-referrer"
          />
          <div className="flex flex-col justify-center flex-1">
            <h3 className="font-bold text-lg text-gray-900 dark:text-white line-clamp-1">{book.title}</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-2">{book.author}</p>
            {book.progress > 0 && (
              <div className="flex flex-col gap-1">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">{book.progress}% read</span>
                </div>
                <div className="w-full bg-gray-100 dark:bg-neutral-700 h-1.5 rounded-full overflow-hidden">
                  <div 
                    className="bg-blue-600 h-full transition-all duration-500" 
                    style={{ width: `${book.progress}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </Link>
    );
  }

  return (
    <Link to={`/book/${book.id}`} className="block group">
      <motion.div 
        whileHover={{ scale: 1.02 }}
        className="flex flex-col gap-2"
      >
        <div className="relative aspect-[2/3] overflow-hidden rounded-xl shadow-md group-hover:shadow-lg transition-shadow">
          <img
            src={book.cover}
            alt={book.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          {book.progress > 0 && (
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/20">
              <div 
                className="bg-blue-600 h-full" 
                style={{ width: `${book.progress}%` }}
              />
            </div>
          )}
        </div>
        <div>
          <h3 className="font-semibold text-sm text-gray-900 dark:text-white line-clamp-1">{book.title}</h3>
          <div className="flex justify-between items-center">
            <p className="text-[10px] text-gray-500 dark:text-gray-400 line-clamp-1">{book.author}</p>
            {book.progress > 0 && (
              <span className="text-[9px] font-bold text-blue-600 dark:text-blue-400">{book.progress}%</span>
            )}
          </div>
        </div>
      </motion.div>
    </Link>
  );
};
