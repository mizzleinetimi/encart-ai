export type EncyclopediaMode = '1998' | 'enhanced' | 'kiroween';

export interface Article {
  id: string;
  title: string;
  content: string;
  asciiArt?: string;
  seeAlso: string[];
  category: string;
  generatedAt: Date;
  enhancement?: ArticleEnhancement;
}

export interface ArticleEnhancement {
  deeperExplanation: string;
  examples: string[];
  timeline?: TimelineEntry[];
  analogies: string[];
}

export interface TimelineEntry {
  year: string;
  event: string;
}

export interface CategoryNode {
  name: string;
  children: CategoryNode[];
  articles: string[];
}

export interface SearchResult {
  title: string;
  snippet: string;
  category: string;
}

export interface AppState {
  mode: EncyclopediaMode;
  currentArticle: Article | null;
  searchQuery: string;
  isLoading: boolean;
  loadingMessage: string;
  history: string[];
  historyIndex: number;
  categories: CategoryNode[];
  azIndex: Record<string, string[]>;
  sidebarExpanded: Record<string, boolean>;
  showSplash: boolean;
  showQA: boolean;
}

export interface LLMRequest {
  topic: string;
  mode: EncyclopediaMode;
  includeEnhancement: boolean;
}

export interface LLMResponse {
  article: Article;
}
