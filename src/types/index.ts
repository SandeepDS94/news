export interface Article {
  source: {
    id: string | null;
    name: string;
  };
  author: string | null;
  title: string;
  description: string | null;
  url: string;
  urlToImage: string | null;
  publishedAt: string;
  content: string | null;
}

export interface AnalysisResult {
  realFakeScore: number; // 0-100, where 100 is definitely real
  sentiment: 'Positive' | 'Negative' | 'Neutral';
  bias: string;
  entities: string[];
  summary: string;
  prediction: string;
  confidenceJustification: string;
}

export interface NewsResponse {
  status: string;
  totalResults: number;
  articles: Article[];
}
