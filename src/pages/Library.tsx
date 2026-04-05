import React, { useState, useRef } from 'react';
import { MOCK_BOOKS, MOCK_FOLDERS } from '../data/books';
import { BookCard } from '../components/BookCard';
import { Grid, Search, Plus, Upload, FileText, X, Folder as FolderIcon, MoreHorizontal, Trash2, FolderPlus, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Book, Folder } from '../types';

export const Library = () => {
  const [books, setBooks] = useState<Book[]>(MOCK_BOOKS);
  const [folders, setFolders] = useState<Folder[]>(MOCK_FOLDERS);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('All'); // All, Reading, Finished, Folders
  const [showUpload, setShowUpload] = useState(false);
  const [showCreateFolder, setShowCreateFolder] = useState(false);
  const [showMoveToFolder, setShowMoveToFolder] = useState<string | null>(null); // bookId
  const [newFolderName, setNewFolderName] = useState('');
  const [selectedFolderId, setSelectedFolderId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const filteredBooks = books.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         book.author.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (selectedFolderId) {
      const folder = folders.find(f => f.id === selectedFolderId);
      return matchesSearch && folder?.bookIds.includes(book.id);
    }

    if (activeTab === 'Reading') return matchesSearch && book.progress > 0 && book.progress < 100;
    if (activeTab === 'Finished') return matchesSearch && book.progress === 100;
    return matchesSearch;
  });

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const newBook: Book = {
        id: Math.random().toString(36).substr(2, 9),
        title: file.name.replace(/\.[^/.]+$/, ""),
        author: 'Unknown Author',
        publisher: 'Unknown Publisher',
        cover: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?q=80&w=800&auto=format&fit=crop',
        description: `Imported file: ${file.name}`,
        category: file.name.split('.').pop()?.toUpperCase() || 'EBOOK',
        rating: 0,
        pages: 100,
        progress: 0,
        dateAdded: new Date().toISOString().split('T')[0],
        content: [
          `This is the content of your imported file: ${file.name}.`,
          "In a production environment, we would parse the actual EPUB/PDF content here.",
          "For now, you can explore the reading modes and themes with this placeholder content."
        ]
      };
      setBooks(prev => [newBook, ...prev]);
      setShowUpload(false);
    }
  };

  const removeBook = (id: string) => {
    setBooks(prev => prev.filter(b => b.id !== id));
    setFolders(prev => prev.map(f => ({
      ...f,
      bookIds: f.bookIds.filter(bid => bid !== id)
    })));
  };

  const createFolder = () => {
    if (!newFolderName.trim()) return;
    const newFolder: Folder = {
      id: Math.random().toString(36).substr(2, 9),
      name: newFolderName,
      bookIds: []
    };
    setFolders(prev => [...prev, newFolder]);
    setNewFolderName('');
    setShowCreateFolder(false);
  };

  const moveBookToFolder = (bookId: string, folderId: string) => {
    setFolders(prev => prev.map(f => {
      if (f.id === folderId) {
        if (f.bookIds.includes(bookId)) return f;
        return { ...f, bookIds: [...f.bookIds, bookId] };
      }
      // Remove from other folders if needed (optional logic)
      return { ...f, bookIds: f.bookIds.filter(id => id !== bookId) };
    }));
    setShowMoveToFolder(null);
  };

  return (
    <div className="pb-24 pt-4 px-4 max-w-2xl mx-auto dark:bg-neutral-900 min-h-screen transition-colors">
      <header className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-2">
          {selectedFolderId && (
            <button 
              onClick={() => setSelectedFolderId(null)}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full text-gray-600 dark:text-gray-400"
            >
              <ArrowLeft size={20} />
            </button>
          )}
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            {selectedFolderId ? folders.find(f => f.id === selectedFolderId)?.name : 'Your Library'}
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setShowCreateFolder(true)}
            className="p-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full"
            title="Create Folder"
          >
            <FolderPlus size={20} />
          </button>
          <button 
            onClick={() => setShowUpload(true)}
            className="p-2 bg-blue-600 text-white hover:bg-blue-700 rounded-full shadow-lg transition-all"
          >
            <Plus size={24} />
          </button>
        </div>
      </header>

      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
        <input 
          type="text" 
          placeholder="Search your library..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:text-white"
        />
      </div>

      {!selectedFolderId && (
        <div className="flex gap-2 mb-6 overflow-x-auto no-scrollbar">
          {['All', 'Reading', 'Finished', 'Folders'].map((tab) => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                activeTab === tab ? 'bg-blue-600 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      )}

      {activeTab === 'Folders' && !selectedFolderId ? (
        <div className="grid grid-cols-2 gap-4">
          {folders.map(folder => (
            <button
              key={folder.id}
              onClick={() => setSelectedFolderId(folder.id)}
              className="p-6 bg-white dark:bg-neutral-800 rounded-2xl border border-gray-100 dark:border-neutral-700 shadow-sm hover:shadow-md transition-all flex flex-col items-center gap-3 text-center group"
            >
              <div className="w-16 h-16 bg-blue-50 dark:bg-blue-900/20 rounded-2xl flex items-center justify-center text-blue-600 group-hover:scale-110 transition-transform">
                <FolderIcon size={32} fill="currentColor" fillOpacity={0.2} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white">{folder.name}</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">{folder.bookIds.length} books</p>
              </div>
            </button>
          ))}
          {folders.length === 0 && (
            <div className="col-span-2 text-center py-10 text-gray-500">
              No folders yet. Create one to organize your books.
            </div>
          )}
        </div>
      ) : (
        <>
          {filteredBooks.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-8">
              {filteredBooks.map(book => (
                <div key={book.id} className="relative group">
                  <BookCard book={book} />
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                    <button 
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setShowMoveToFolder(book.id);
                      }}
                      className="p-1.5 bg-blue-500 text-white rounded-full shadow-lg hover:bg-blue-600"
                      title="Move to Folder"
                    >
                      <FolderPlus size={14} />
                    </button>
                    <button 
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        removeBook(book.id);
                      }}
                      className="p-1.5 bg-red-500 text-white rounded-full shadow-lg hover:bg-red-600"
                      title="Remove Book"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-gray-500 dark:text-gray-400">No books found.</p>
            </div>
          )}
        </>
      )}

      {/* Move to Folder Modal */}
      <AnimatePresence>
        {showMoveToFolder && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowMoveToFolder(null)}
              className="fixed inset-0 bg-black/60 z-[100] backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-md bg-white dark:bg-neutral-800 rounded-3xl p-8 z-[110] shadow-2xl"
            >
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Move to Folder</h2>
              <div className="space-y-2 max-h-60 overflow-y-auto no-scrollbar">
                {folders.map(folder => (
                  <button 
                    key={folder.id}
                    onClick={() => moveBookToFolder(showMoveToFolder, folder.id)}
                    className="w-full p-4 bg-gray-50 dark:bg-gray-900 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-xl flex items-center gap-3 transition-colors text-left"
                  >
                    <FolderIcon size={20} className="text-blue-600" />
                    <span className="font-medium text-gray-900 dark:text-white">{folder.name}</span>
                  </button>
                ))}
                <button 
                  onClick={() => {
                    setShowMoveToFolder(null);
                    setShowCreateFolder(true);
                  }}
                  className="w-full p-4 border-2 border-dashed border-gray-200 dark:border-gray-700 hover:border-blue-500 rounded-xl flex items-center gap-3 transition-colors text-left text-gray-500"
                >
                  <Plus size={20} />
                  <span className="font-medium">Create new folder</span>
                </button>
              </div>
              <button 
                onClick={() => setShowMoveToFolder(null)}
                className="w-full mt-6 py-3 rounded-xl font-bold text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors"
              >
                Cancel
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Create Folder Modal */}
      <AnimatePresence>
        {showCreateFolder && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowCreateFolder(false)}
              className="fixed inset-0 bg-black/60 z-[100] backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-md bg-white dark:bg-neutral-800 rounded-3xl p-8 z-[110] shadow-2xl"
            >
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">New Folder</h2>
              <input 
                type="text" 
                placeholder="Folder name"
                value={newFolderName}
                onChange={(e) => setNewFolderName(e.target.value)}
                className="w-full p-4 bg-gray-100 dark:bg-gray-900 rounded-xl mb-6 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white"
                autoFocus
              />
              <div className="flex gap-4">
                <button 
                  onClick={() => setShowCreateFolder(false)}
                  className="flex-1 py-3 rounded-xl font-bold text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={createFolder}
                  className="flex-1 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors"
                >
                  Create
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Upload Modal */}
      <AnimatePresence>
        {showUpload && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowUpload(false)}
              className="fixed inset-0 bg-black/60 z-[100] backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-md bg-white dark:bg-neutral-800 rounded-3xl p-8 z-[110] shadow-2xl"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Upload Book</h2>
                <button onClick={() => setShowUpload(false)} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                  <X size={24} />
                </button>
              </div>

              <div 
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-2xl p-10 flex flex-col items-center justify-center gap-4 cursor-pointer hover:border-blue-500 dark:hover:border-blue-500 transition-colors"
              >
                <div className="w-16 h-16 bg-blue-50 dark:bg-blue-900/20 rounded-full flex items-center justify-center text-blue-600">
                  <Upload size={32} />
                </div>
                <div className="text-center">
                  <p className="font-bold text-gray-900 dark:text-white">Click to upload</p>
                  <p className="text-xs text-gray-500 mt-1">Supports EPUB, PDF, CBR, CBZ</p>
                </div>
                <input 
                  type="file" 
                  ref={fileInputRef}
                  onChange={handleFileUpload}
                  accept=".epub,.pdf,.cbr,.cbz"
                  className="hidden" 
                />
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="p-4 bg-gray-50 dark:bg-gray-900/50 rounded-xl flex items-center gap-3">
                  <FileText size={20} className="text-blue-500" />
                  <span className="text-xs font-medium dark:text-gray-300">EPUB</span>
                </div>
                <div className="p-4 bg-gray-50 dark:bg-gray-900/50 rounded-xl flex items-center gap-3">
                  <FileText size={20} className="text-red-500" />
                  <span className="text-xs font-medium dark:text-gray-300">PDF</span>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
