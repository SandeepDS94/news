import axios from 'axios';
import { NewsResponse, Article } from '@/types';

const NEWS_API_KEY = process.env.NEXT_PUBLIC_NEWS_API_KEY;
const BASE_URL = 'https://newsapi.org/v2';

export const getTopHeadlines = async (country: string = 'us', category: string = 'general'): Promise<Article[]> => {
  try {
    const response = await axios.get<NewsResponse>(`${BASE_URL}/top-headlines`, {
      params: {
        country,
        category,
        apiKey: NEWS_API_KEY,
      },
    });
    return response.data.articles;
  } catch (error) {
    console.error('Error fetching top headlines:', error);
    return [];
  }
};

export const searchNews = async (query: string): Promise<Article[]> => {
  try {
    const response = await axios.get<NewsResponse>(`${BASE_URL}/everything`, {
      params: {
        q: query,
        apiKey: NEWS_API_KEY,
        sortBy: 'publishedAt',
      },
    });
    return response.data.articles;
  } catch (error) {
    console.error('Error searching news:', error);
    return [];
  }
};
