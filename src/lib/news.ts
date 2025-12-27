import axios from 'axios';
import { NewsResponse, Article } from '@/types';

// We now point to our own internal API route
const API_URL = '/api/news';

export const getTopHeadlines = async (country: string = 'us', category: string = 'general'): Promise<Article[]> => {
  try {
    const response = await axios.get<NewsResponse>(API_URL, {
      params: {
        endpoint: 'top-headlines',
        country,
        category,
      },
    });
    return response.data.articles || [];
  } catch (error) {
    console.error('Error fetching top headlines:', error);
    return [];
  }
};

export const searchNews = async (query: string): Promise<Article[]> => {
  try {
    const response = await axios.get<NewsResponse>(API_URL, {
      params: {
        endpoint: 'everything',
        q: query,
      },
    });
    return response.data.articles || [];
  } catch (error) {
    console.error('Error searching news:', error);
    return [];
  }
};
