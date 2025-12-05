import { create } from 'zustand';
import { AppState, EncyclopediaMode, Article, CategoryNode } from '../types';

interface StoreActions {
  setMode: (mode: EncyclopediaMode) => void;
  setCurrentArticle: (article: Article | null) => void;
  setSearchQuery: (query: string) => void;
  setLoading: (loading: boolean, message?: string) => void;
  addToHistory: (topic: string) => void;
  goBack: () => void;
  goForward: () => void;
  setCategories: (categories: CategoryNode[]) => void;
  addToAzIndex: (letter: string, topic: string) => void;
  toggleSidebarNode: (nodeId: string) => void;
  hideSplash: () => void;
  toggleQA: () => void;
}

const initialState: AppState = {
  mode: '1998',
  currentArticle: null,
  searchQuery: '',
  isLoading: false,
  loadingMessage: 'Loading Knowledge Base...',
  history: [],
  historyIndex: -1,
  categories: [
    { name: 'Science & Technology', children: [], articles: [] },
    { name: 'History & Geography', children: [], articles: [] },
    { name: 'Arts & Culture', children: [], articles: [] },
    { name: 'Nature & Environment', children: [], articles: [] },
    { name: 'Society & People', children: [], articles: [] },
  ],
  azIndex: {},
  sidebarExpanded: {},
  showSplash: true,
  showQA: false,
};

export const useStore = create<AppState & StoreActions>((set, get) => ({
  ...initialState,

  setMode: (mode) => set({ mode }),

  setCurrentArticle: (article) => {
    set({ currentArticle: article });
    
    // Add article to its category
    if (article) {
      const { categories } = get();
      const updatedCategories = categories.map(cat => {
        if (cat.name === article.category) {
          const articles = cat.articles.includes(article.title) 
            ? cat.articles 
            : [...cat.articles, article.title];
          return { ...cat, articles };
        }
        return cat;
      });
      set({ categories: updatedCategories });
    }
  },

  setSearchQuery: (query) => set({ searchQuery: query }),

  setLoading: (isLoading, message) => set({ 
    isLoading, 
    loadingMessage: message || 'Loading Knowledge Base...' 
  }),

  addToHistory: (topic) => {
    const { history, historyIndex } = get();
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(topic);
    set({ history: newHistory, historyIndex: newHistory.length - 1 });
  },

  goBack: () => {
    const { historyIndex } = get();
    if (historyIndex > 0) {
      set({ historyIndex: historyIndex - 1 });
    }
  },

  goForward: () => {
    const { history, historyIndex } = get();
    if (historyIndex < history.length - 1) {
      set({ historyIndex: historyIndex + 1 });
    }
  },

  setCategories: (categories) => set({ categories }),

  addToAzIndex: (letter, topic) => {
    const { azIndex } = get();
    const upperLetter = letter.toUpperCase();
    const existing = azIndex[upperLetter] || [];
    if (!existing.includes(topic)) {
      set({ azIndex: { ...azIndex, [upperLetter]: [...existing, topic] } });
    }
  },

  toggleSidebarNode: (nodeId) => {
    const { sidebarExpanded } = get();
    set({ sidebarExpanded: { ...sidebarExpanded, [nodeId]: !sidebarExpanded[nodeId] } });
  },

  hideSplash: () => set({ showSplash: false }),

  toggleQA: () => set((state) => ({ showQA: !state.showQA })),
}));
