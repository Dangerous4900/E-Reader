import { Book, Folder } from '../types';

export const MOCK_BOOKS: Book[] = [
  {
    id: '1',
    title: 'The Midnight Library',
    author: 'Matt Haig',
    publisher: 'Viking',
    cover: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=800&auto=format&fit=crop',
    description: 'Between life and death there is a library, and within that library, the shelves go on forever. Every book provides a chance to try another life you could have lived.',
    category: 'Fiction',
    rating: 4.8,
    pages: 304,
    progress: 45,
    dateAdded: '2026-01-15',
    lastRead: '2026-04-05T10:00:00Z',
    timeSpentMinutes: 120,
    folderId: 'f1',
    content: [
      "Between life and death there is a library, and within that library, the shelves go on forever. Every book provides a chance to try another life you could have lived. To see how things would be if you had made other choices... Would you have done anything different, if you had the chance to undo your regrets?",
      "Nora Seed found herself in the Midnight Library. It was a place of infinite possibilities. She looked at the green books, each representing a life she could have led.",
      "She picked up a heavy volume. This was the life where she had stayed with Dan. She opened it and felt the world shift around her.",
      "The smell of stale beer and regret filled the air. She was in a pub in a small town. Dan was there, looking older, tired. This wasn't the dream she thought it would be.",
      "She returned to the library. Mrs. Elm was waiting. 'Not that one then?' she asked with a knowing smile."
    ]
  },
  {
    id: '2',
    title: 'Atomic Habits',
    author: 'James Clear',
    publisher: 'Avery',
    cover: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=800&auto=format&fit=crop',
    description: 'No matter your goals, Atomic Habits offers a proven framework for improving—every day.',
    category: 'Self-Help',
    rating: 4.9,
    pages: 320,
    progress: 12,
    dateAdded: '2026-02-10',
    lastRead: '2026-04-01T15:30:00Z',
    timeSpentMinutes: 45,
    folderId: 'f2',
    content: [
      "The power of atomic habits. A slight change in your daily habits can guide your life to a very different destination. Making a choice that is 1 percent better or 1 percent worse seems insignificant in the moment, but over the spans of moments that make up a lifetime these choices determine the difference between who you are and who you could be.",
      "Success is the product of daily habits—not once-in-a-lifetime transformations.",
      "Your outcomes are a lagging measure of your habits. Your net worth is a lagging measure of your financial habits. Your weight is a lagging measure of your eating habits. Your knowledge is a lagging measure of your learning habits. Your clutter is a lagging measure of your cleaning habits. You get what you repeat.",
      "Time magnifies the margin between success and failure. It will multiply whatever you feed it. Good habits make time your ally. Bad habits make time your enemy."
    ]
  },
  {
    id: '3',
    title: 'Project Hail Mary',
    author: 'Andy Weir',
    publisher: 'Ballantine Books',
    cover: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=800&auto=format&fit=crop',
    description: 'Ryland Grace is the sole survivor on a desperate, last-chance mission—and if he fails, humanity and the earth itself will perish.',
    category: 'Sci-Fi',
    rating: 4.7,
    pages: 496,
    progress: 88,
    dateAdded: '2026-03-05',
    lastRead: '2026-04-05T09:00:00Z',
    timeSpentMinutes: 340,
    folderId: 'f1',
    content: [
      "I wake up. I'm in a bed. I don't know where I am. I don't know who I am. I don't know anything.",
      "There are robots. They are taking care of me. I am in a spaceship. I can feel the gravity, but it's not Earth gravity. It's centrifugal.",
      "I find the others. They are dead. I am alone. But wait, there's a sound. A tapping on the hull.",
      "Something is out there. Something that isn't human. And it's trying to talk to me."
    ]
  },
  {
    id: '4',
    title: 'The Alchemist',
    author: 'Paulo Coelho',
    publisher: 'HarperOne',
    cover: 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?q=80&w=800&auto=format&fit=crop',
    description: 'Combining magic, mysticism, wisdom and wonder into an inspiring tale of self-discovery.',
    category: 'Fantasy',
    rating: 4.6,
    pages: 208,
    progress: 0,
    dateAdded: '2026-03-20',
    lastRead: '2026-03-25T12:00:00Z',
    timeSpentMinutes: 0,
    content: [
      "The boy's name was Santiago. He was a shepherd. He loved his sheep, but he dreamed of more. He dreamed of a treasure hidden near the Egyptian pyramids.",
      "He met a king. The king told him about Personal Legends. 'When you want something, all the universe conspires in helping you to achieve it.'",
      "He sold his sheep and crossed the sea. He was robbed in Tangier. He worked for a crystal merchant. He learned the language of the world.",
      "He joined a caravan. He met an Englishman who was looking for an alchemist. He met Fatima at an oasis. He found the desert was full of life and omens."
    ]
  },
  {
    id: '5',
    title: 'Dune',
    author: 'Frank Herbert',
    publisher: 'Chilton Books',
    cover: 'https://images.unsplash.com/photo-1506466010722-395aa2bef877?q=80&w=800&auto=format&fit=crop',
    description: 'Set on the desert planet Arrakis, Dune is the story of the boy Paul Atreides, heir to a noble family tasked with ruling an inhospitable world.',
    category: 'Sci-Fi',
    rating: 4.8,
    pages: 688,
    progress: 5,
    dateAdded: '2026-04-01',
    lastRead: '2026-04-05T10:10:00Z',
    timeSpentMinutes: 15,
    content: [
      "A beginning is the time for taking the most delicate care that the balances are correct. This every sister of the Bene Gesserit knows.",
      "The planet Arrakis. Dune. Wasteland of the Empire. The most valuable substance in the universe is the spice melange. The spice extends life. The spice expands consciousness. The spice is vital to space travel.",
      "Paul Atreides was fifteen. He was the son of Duke Leto. He was being trained in the ways of the Mentat and the Bene Gesserit. He was the Kwisatz Haderach.",
      "The Reverend Mother arrived. She held the gom jabbar to his neck. 'Fear is the mind-killer,' he whispered. He passed the test."
    ]
  },
  {
    id: '6',
    title: 'The Snowpiercer 001',
    author: 'Jacques Lob',
    publisher: 'Casterman',
    cover: 'https://images.unsplash.com/photo-1533240332313-0db3604539a2?q=80&w=800&auto=format&fit=crop',
    description: 'On a future, frozen Earth, a train that never stops circumnavigates the globe. On board, the last survivors of humanity are divided by class.',
    category: 'Graphic Novel',
    rating: 4.5,
    pages: 120,
    progress: 0,
    dateAdded: '2026-04-05',
    lastRead: '2026-04-05T11:15:00Z',
    timeSpentMinutes: 0,
    content: [
      "The white silence. The train screams through the frozen wasteland. We are the last of humanity, trapped in a steel tube that never stops.",
      "In the tail, we starve. In the front, they feast. The engine is sacred. Wilford is divine.",
      "Curtis looks at the door. The next car is the first step. We need to take the engine. We need to control the heat.",
      "The guards are coming. They have axes. We have nothing but our rage and the memory of the sun.",
      "The revolution begins with a single step forward. Into the cold, into the dark, towards the front."
    ]
  }
];

export const MOCK_FOLDERS: Folder[] = [
  {
    id: 'f1',
    name: 'Sci-Fi & Fantasy',
    bookIds: ['1', '3']
  },
  {
    id: 'f2',
    name: 'Productivity',
    bookIds: ['2']
  }
];
