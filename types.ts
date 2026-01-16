export interface DebateTurn {
  persona: 'logic' | 'emotion';
  argument: string;
}

export interface DecisionResponse {
  debate: DebateTurn[];
  verdict: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'system' | 'assistant';
  content?: string; // For user messages
  decisionData?: DecisionResponse; // For AI responses
  timestamp: number;
}

export interface HistoryItem {
  id: string;
  query: string;
  verdict: string;
  timestamp: number;
}