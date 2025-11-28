export type Language = 'en' | 'zh';

export interface YarnItem {
  id: string;
  color: string;
  material: string; // e.g., Wool, Cotton, Acrylic
  weight: string; // e.g., Lace, Sport, Worsted, Chunky
  quantity: string; // e.g., "2 skeins", "about 100g"
}

export interface ProjectSuggestion {
  id: string;
  title: string;
  description: string;
  difficulty: 'Easy' | 'Intermediate' | 'Advanced';
  estimatedTime: string;
  yarnsUsed: string[]; // IDs of yarns used
  reason: string; // Why this fits the stash
  searchKeywords: string; // The optimized search query
}

export interface GeneratedPattern {
  projectId: string;
  content: string; // Markdown text of the pattern
  imageUrl?: string; // Base64 image
}

export enum AppState {
  INVENTORY = 'INVENTORY',
  SUGGESTIONS = 'SUGGESTIONS',
  PATTERN = 'PATTERN'
}