
export interface WritingState {
  grade: '3' | '4';
  sentenceCount: number;
  objectType: string;
  objectName: string;
  appearance: string;
  color: string;
  structure: string;
  usage: string;
  feeling: string;
}

export type ObjectType = string;

export interface CategorySuggestions {
  objectNames: string[]; // Gợi ý tên gọi dí dóm
  appearance: string[];
  color: string[];
  structure: string[];
  usage: string[];
  feeling: string[];
}
