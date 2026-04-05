import React, { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MOCK_BOOKS } from '../data/books';
import { 
  ArrowLeft, 
  Settings, 
  Bookmark, 
  ChevronLeft, 
  ChevronRight,
  Type,
  Moon,
  Sun,
  Coffee,
  Columns,
  Rows,
  BookOpen
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Theme, ReaderSettings, ReadingMode } from '../types';
import { cn } from '../lib/utils';

export const Reader = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const book = MOCK_BOOKS.find(b => b.id === id);
  
  const [currentPage, setCurrentPage] = useState(0);
  const [showControls, setShowControls] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [settings, setSettings] = useState<ReaderSettings>({
    fontSize: 18,
    theme: 'light',
    fontFamily: 'serif',
    readingMode: 'page-turn'
  });

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!scrollRef.current || !book) return;
      
      const { scrollTop, scrollHeight, clientHeight, scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      
      if (settings.readingMode === 'vertical') {
        const progress = scrollTop / (scrollHeight - clientHeight || 1);
        const newPage = Math.min(
          book.content.length - 1,
          Math.floor(progress * book.content.length)
        );
        if (newPage !== currentPage) setCurrentPage(newPage);
      } else if (settings.readingMode === 'horizontal') {
        const newPage = Math.round(scrollLeft / (clientWidth || 1));
        if (newPage !== currentPage) setCurrentPage(newPage);
      }
    };

    const el = scrollRef.current;
    if (el && book) {
      el.addEventListener('scroll', handleScroll);
      return () => el.removeEventListener('scroll', handleScroll);
    }
  }, [settings.readingMode, book?.content.length, currentPage]);

  useEffect(() => {
    if (scrollRef.current && (settings.readingMode === 'vertical' || settings.readingMode === 'horizontal')) {
      scrollRef.current.scrollTo(0, 0);
      setCurrentPage(0);
    }
  }, [settings.readingMode]);

  if (!book) return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white dark:bg-neutral-900 text-gray-900 dark:text-white p-4">
      <h1 className="text-2xl font-bold mb-4">Book not found</h1>
      <button onClick={() => navigate('/')} className="px-6 py-2 bg-blue-600 text-white rounded-full font-bold">
        Go Home
      </button>
    </div>
  );

  const nextPage = () => {
    if (currentPage < book.content.length - 1) {
      setDirection(1);
      setCurrentPage(prev => prev + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 0) {
      setDirection(-1);
      setCurrentPage(prev => prev - 1);
    }
  };

  const [direction, setDirection] = useState(0);

  const toggleTheme = (theme: Theme) => {
    setSettings(s => ({ ...s, theme }));
  };

  const pageVariants = {
    enter: (direction: number) => ({
      rotateY: direction > 0 ? 90 : -90,
      opacity: 0,
      transformOrigin: direction > 0 ? 'left' : 'right',
      scale: 0.9,
      z: -100,
    }),
    center: {
      rotateY: 0,
      opacity: 1,
      transformOrigin: 'center',
      scale: 1,
      z: 0,
    },
    exit: (direction: number) => ({
      rotateY: direction > 0 ? -90 : 90,
      opacity: 0,
      transformOrigin: direction > 0 ? 'right' : 'left',
      scale: 0.9,
      z: -100,
    }),
  };

  return (
    <div className={cn(
      "fixed inset-0 z-[100] flex flex-col transition-colors duration-300",
      settings.theme === 'light' && "theme-light",
      settings.theme === 'sepia' && "theme-sepia",
      settings.theme === 'dark' && "theme-dark",
      settings.theme === 'eink' && "theme-eink",
      "bg-[var(--background)] text-[var(--foreground)]"
    )}>
      {/* Top Bar */}
      <AnimatePresence>
        {showControls && (
          <motion.div
            initial={{ y: -64 }}
            animate={{ y: 0 }}
            exit={{ y: -64 }}
            className="absolute top-0 left-0 right-0 h-16 bg-black/80 backdrop-blur-md text-white flex items-center justify-between px-4 z-50"
          >
            <div className="flex items-center gap-4">
              <button onClick={() => navigate(-1)} className="p-2 hover:bg-white/10 rounded-full">
                <ArrowLeft size={24} />
              </button>
              <h1 className="font-medium truncate max-w-[200px]">{book.title}</h1>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => setShowSettings(true)} className="p-2 hover:bg-white/10 rounded-full">
                <Settings size={24} />
              </button>
              <button className="p-2 hover:bg-white/10 rounded-full">
                <Bookmark size={24} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Content Area */}
      <main 
        className={cn(
          "flex-1 relative overflow-hidden flex items-center justify-center perspective-2000",
          settings.readingMode === 'vertical' && "overflow-y-auto no-scrollbar block",
          settings.readingMode === 'horizontal' && "overflow-x-auto no-scrollbar flex items-start justify-start p-0 snap-x snap-mandatory"
        )}
        onClick={() => setShowControls(!showControls)}
        ref={scrollRef}
      >
        {settings.readingMode === 'page-turn' ? (
          <div className="w-full h-full flex items-center justify-center p-6 sm:p-12">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentPage}
                custom={direction}
                variants={pageVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  rotateY: { type: "spring", stiffness: 200, damping: 25 },
                  opacity: { duration: 0.2 }
                }}
                className={cn(
                  "max-w-2xl w-full mx-auto leading-relaxed text-justify shadow-2xl p-8 rounded-sm bg-[var(--background)] page-shadow",
                  settings.fontFamily === 'serif' ? "font-serif" : "font-sans"
                )}
                style={{ 
                  fontSize: `${settings.fontSize}px`,
                  minHeight: '70vh',
                }}
              >
                {book.content[currentPage]}
              </motion.div>
            </AnimatePresence>

            {/* Page Nav Overlays */}
            <div 
              className="absolute left-0 top-0 bottom-0 w-1/4 cursor-w-resize z-10"
              onClick={(e) => {
                e.stopPropagation();
                prevPage();
              }}
            />
            <div 
              className="absolute right-0 top-0 bottom-0 w-1/4 cursor-e-resize z-10"
              onClick={(e) => {
                e.stopPropagation();
                nextPage();
              }}
            />
          </div>
        ) : settings.readingMode === 'vertical' ? (
          <div className="max-w-2xl mx-auto p-8 space-y-12">
            {book.content.map((page, i) => (
              <div 
                key={i} 
                className={cn(
                  "leading-relaxed text-justify",
                  settings.fontFamily === 'serif' ? "font-serif" : "font-sans"
                )}
                style={{ fontSize: `${settings.fontSize}px` }}
              >
                {page}
              </div>
            ))}
          </div>
        ) : (
          <div className="flex h-full">
            {book.content.map((page, i) => (
              <div 
                key={i} 
                className={cn(
                  "min-w-full h-full p-12 flex items-center justify-center leading-relaxed text-justify snap-center",
                  settings.fontFamily === 'serif' ? "font-serif" : "font-sans"
                )}
                style={{ fontSize: `${settings.fontSize}px` }}
              >
                <div className="max-w-2xl w-full">{page}</div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Bottom Bar */}
      <AnimatePresence>
        {showControls && (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="absolute bottom-0 left-0 right-0 bg-black/90 backdrop-blur-md text-white flex flex-col items-center justify-center px-6 py-4 z-50 border-t border-white/10"
          >
            <div className="w-full flex items-center gap-4 mb-4">
              <span className="text-xs font-medium opacity-80 min-w-[80px]">
                {Math.round(((currentPage + 1) / book.content.length) * 100)}% read
              </span>
              <div className="flex-1 h-1.5 bg-white/20 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-blue-500 transition-all duration-300" 
                  style={{ 
                    width: `${((currentPage + 1) / book.content.length) * 100}%`
                  }}
                />
              </div>
              <div className="flex items-center gap-2 bg-white/10 rounded-lg px-2 py-1">
                <span className="text-[10px] uppercase font-bold opacity-60">Go to</span>
                <input 
                  type="number"
                  min="1"
                  max={book.content.length}
                  value={currentPage + 1}
                  onChange={(e) => {
                    const val = parseInt(e.target.value);
                    if (!isNaN(val) && val >= 1 && val <= book.content.length) {
                      setCurrentPage(val - 1);
                    }
                  }}
                  className="w-10 bg-transparent text-center text-sm font-bold focus:outline-none"
                />
                <span className="text-[10px] opacity-40">/ {book.content.length}</span>
              </div>
            </div>
            <div className="w-full flex justify-between items-center">
              <button onClick={prevPage} disabled={currentPage === 0} className="p-2 disabled:opacity-30 hover:bg-white/10 rounded-full transition-colors">
                <ChevronLeft size={24} />
              </button>
              <div className="flex gap-10">
                <button className="text-xs font-bold uppercase tracking-widest opacity-60 hover:opacity-100 transition-opacity">Contents</button>
                <button className="text-xs font-bold uppercase tracking-widest opacity-60 hover:opacity-100 transition-opacity">Bookmarks</button>
              </div>
              <button onClick={nextPage} disabled={currentPage === book.content.length - 1} className="p-2 disabled:opacity-30 hover:bg-white/10 rounded-full transition-colors">
                <ChevronRight size={24} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Settings Panel */}
      <AnimatePresence>
        {showSettings && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSettings(false)}
              className="absolute inset-0 bg-black/40 z-[60]"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              className="absolute bottom-0 left-0 right-0 bg-white dark:bg-neutral-900 rounded-t-3xl p-6 z-[70] text-gray-900 dark:text-white max-h-[80vh] overflow-y-auto"
            >
              <div className="w-12 h-1.5 bg-gray-300 dark:bg-gray-700 rounded-full mx-auto mb-6" />
              
              <div className="space-y-8">
                {/* Reading Mode */}
                <div>
                  <span className="text-sm font-medium block mb-4">Reading Mode</span>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => setSettings(s => ({ ...s, readingMode: 'page-turn' }))}
                      className={cn(
                        "flex-1 flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all",
                        settings.readingMode === 'page-turn' ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20" : "border-transparent bg-gray-50 dark:bg-neutral-800"
                      )}
                    >
                      <BookOpen size={20} />
                      <span className="text-xs font-bold">Page Turn</span>
                    </button>
                    <button 
                      onClick={() => setSettings(s => ({ ...s, readingMode: 'vertical' }))}
                      className={cn(
                        "flex-1 flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all",
                        settings.readingMode === 'vertical' ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20" : "border-transparent bg-gray-50 dark:bg-neutral-800"
                      )}
                    >
                      <Rows size={20} />
                      <span className="text-xs font-bold">Vertical</span>
                    </button>
                    <button 
                      onClick={() => setSettings(s => ({ ...s, readingMode: 'horizontal' }))}
                      className={cn(
                        "flex-1 flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all",
                        settings.readingMode === 'horizontal' ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20" : "border-transparent bg-gray-50 dark:bg-neutral-800"
                      )}
                    >
                      <Columns size={20} />
                      <span className="text-xs font-bold">Horizontal</span>
                    </button>
                  </div>
                </div>

                {/* Font Size */}
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Text size</span>
                  <div className="flex items-center gap-6">
                    <button 
                      onClick={() => setSettings(s => ({ ...s, fontSize: Math.max(12, s.fontSize - 2) }))}
                      className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg"
                    >
                      <Type size={16} />
                    </button>
                    <span className="text-lg font-bold w-8 text-center">{settings.fontSize}</span>
                    <button 
                      onClick={() => setSettings(s => ({ ...s, fontSize: Math.min(32, s.fontSize + 2) }))}
                      className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg"
                    >
                      <Type size={24} />
                    </button>
                  </div>
                </div>

                {/* Themes */}
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Background</span>
                  <div className="flex gap-3">
                    <button 
                      onClick={() => toggleTheme('light')}
                      className={cn(
                        "w-10 h-10 rounded-full border-2 flex items-center justify-center bg-white text-black",
                        settings.theme === 'light' ? "border-blue-500" : "border-transparent shadow-sm"
                      )}
                    >
                      <Sun size={20} />
                    </button>
                    <button 
                      onClick={() => toggleTheme('sepia')}
                      className={cn(
                        "w-10 h-10 rounded-full border-2 flex items-center justify-center bg-[#f4ecd8] text-[#5b4636]",
                        settings.theme === 'sepia' ? "border-blue-500" : "border-transparent shadow-sm"
                      )}
                    >
                      <Coffee size={20} />
                    </button>
                    <button 
                      onClick={() => toggleTheme('dark')}
                      className={cn(
                        "w-10 h-10 rounded-full border-2 flex items-center justify-center bg-black text-white",
                        settings.theme === 'dark' ? "border-blue-500" : "border-transparent shadow-sm"
                      )}
                    >
                      <Moon size={20} />
                    </button>
                    <button 
                      onClick={() => toggleTheme('eink')}
                      className={cn(
                        "w-10 h-10 rounded-full border-2 flex items-center justify-center bg-gray-200 text-black font-bold text-[10px]",
                        settings.theme === 'eink' ? "border-blue-500" : "border-transparent shadow-sm"
                      )}
                    >
                      INK
                    </button>
                  </div>
                </div>

                {/* Font Family */}
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Font style</span>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => setSettings(s => ({ ...s, fontFamily: 'serif' }))}
                      className={cn(
                        "px-4 py-2 rounded-lg text-sm font-serif",
                        settings.fontFamily === 'serif' ? "bg-blue-600 text-white" : "bg-gray-100 dark:bg-gray-800"
                      )}
                    >
                      Serif
                    </button>
                    <button 
                      onClick={() => setSettings(s => ({ ...s, fontFamily: 'sans' }))}
                      className={cn(
                        "px-4 py-2 rounded-lg text-sm font-sans",
                        settings.fontFamily === 'sans' ? "bg-blue-600 text-white" : "bg-gray-100 dark:bg-gray-800"
                      )}
                    >
                      Sans
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
