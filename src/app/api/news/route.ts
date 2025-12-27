import { NextResponse } from 'next/server';
import axios from 'axios';

// Use environment variable
const NEWS_API_KEY = process.env.NEWS_API_KEY;
const BASE_URL = 'https://newsapi.org/v2';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const endpoint = searchParams.get('endpoint');
    const q = searchParams.get('q');
    const country = searchParams.get('country');
    const category = searchParams.get('category');

    if (!NEWS_API_KEY) {
        return NextResponse.json({ error: 'API Key missing' }, { status: 500 });
    }

    try {
        const url = `${BASE_URL}/${endpoint}`;
        const params: any = { apiKey: NEWS_API_KEY };

        if (q) params.q = q;
        if (country) params.country = country;
        if (category) params.category = category;
        if (endpoint === 'everything') params.sortBy = 'publishedAt';

        const response = await axios.get(url, { params });
        return NextResponse.json(response.data);
    } catch (error: any) {
        console.error('News API Error:', error.response?.data || error.message);

        // FALLBACK: If API is rate limited (429) or fails, return mock data so the app is usable.
        if (error.response?.status === 429 || error.response?.status >= 500) {
            console.warn('Returning mock data due to API error');
            const { MOCK_ARTICLES } = await import('@/lib/mock-data');
            return NextResponse.json({
                status: 'ok',
                totalResults: MOCK_ARTICLES.length,
                articles: MOCK_ARTICLES
            });
        }

        return NextResponse.json(
            { error: error.response?.data?.message || 'Failed to fetch news' },
            { status: error.response?.status || 500 }
        );
    }
}
