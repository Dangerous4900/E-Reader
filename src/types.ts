export interface Book {
  id: string;
  title: string;
  author: string;
  cover: string;
  description: string;
  category: string;
  rating: number;
  pages: number;
  progress: number; // 0 to 100
  content: string[]; // Array of pages/paragraphs
  dateAdded: string;
  lastRead?: string;
  timeSpentMinutes?: number;
  publisher?: string;
  folderId?: string;
}

export interface Folder {
  id: string;
  name: string;
  bookIds: string[];
}

export type Theme = 'light' | 'sepia' | 'dark' | 'eink';
export type ReadingMode = 'page-turn' | 'vertical' | 'horizontal';

export interface ReaderSettings {
  fontSize: number;
  theme: Theme;
  fontFamily: 'sans' | 'serif' | 'mono';
  readingMode: ReadingMode;
}

export interface ReadingStats {
  totalHours: number;
  booksRead: number;
  pagesRead: number;
  weeklyData: number[]; // 7 days
  monthlyData: number[]; // 4 weeks
}

export interface PlannerInfo {
  bookId: string;
  pagesPerDay: number;
  targetDate?: string;
}
