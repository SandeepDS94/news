import { Article } from '@/types';

export const MOCK_ARTICLES: Article[] = [
    {
        source: { id: 'the-verge', name: 'The Verge' },
        author: 'James Vincent',
        title: 'Artificial Intelligence: The Next Frontier in Space Exploration',
        description: 'NASA new AI-powered rovers are setting new records in Mars exploration, using advanced computer vision to navigate treacherous terrain autonomously.',
        url: 'https://example.com/ai-space',
        urlToImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop',
        publishedAt: new Date().toISOString(),
        content: 'NASA has successfully deployed its latest generation of AI-driven rovers on Mars. These machines are capable of making real-time decisions without waiting for instructions from Earth, significantly speeding up the exploration process. The new AI system, dubbed "StarMind," helps identify geological features of interest and potential hazards.'
    },
    {
        source: { id: 'techcrunch', name: 'TechCrunch' },
        author: 'Sarah Perez',
        title: 'Global Markets Rally as Tech Giants Announce Major Green Energy Initiative',
        description: 'Leading technology companies have formed a coalition to transition their entire supply chains to 100% renewable energy by 2030, sparking a positive market reaction.',
        url: 'https://example.com/green-tech',
        urlToImage: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=1000&auto=format&fit=crop',
        publishedAt: new Date().toISOString(),
        content: 'In a historic move, top tech firms including Google, Apple, and Microsoft have pledged to decarbonize their supply chains. This initiative is expected to drive massive investment in solar and wind energy and set a new standard for corporate responsibility. Stock markets reacted favorably, with green energy ETFs seeing record inflows.'
    },
    {
        source: { id: 'wired', name: 'Wired' },
        author: 'Elena Cresci',
        title: 'Cybersecurity Alert: New Phishing Campaign Targets Remote Workers',
        description: 'Security experts are warning of a sophisticated new phishing scheme disguised as corporate VPN updates, targeting employees working from home.',
        url: 'https://example.com/cyber-alert',
        urlToImage: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1000&auto=format&fit=crop',
        publishedAt: new Date().toISOString(),
        content: 'A new wave of cyberattacks is targeting the remote workforce. Hackers are sending convincing emails that appear to be from IT departments, asking users to update their VPN software. The malicious link installs keylogging software capable of stealing login credentials. Experts recommend verifying all update requests directly with internal IT teams.'
    },
    {
        source: { id: 'bbc-news', name: 'BBC News' },
        author: 'Medical Correspondent',
        title: 'Breakthrough Study Links Sleep Quality to Long-term Memory Retention',
        description: 'Researchers have found compelling evidence that deep sleep cycles are more critical for memory consolidation than previously thought.',
        url: 'https://example.com/sleep-study',
        urlToImage: 'https://images.unsplash.com/photo-1511296192434-278bb1b9237c?q=80&w=1000&auto=format&fit=crop',
        publishedAt: new Date().toISOString(),
        content: 'A decade-long study involving thousands of participants has concluded that interruptions in deep sleep stages significantly impair the brain ability to store long-term memories. The findings suggest that treating sleep disorders could be a key strategy in preventing cognitive decline in older adults.'
    }
];

export const MOCK_ANALYSIS_RESULT: any = {
    realFakeScore: 85,
    sentiment: 'Positive',
    bias: 'Slightly Pro-Innovation',
    entities: ['NASA', 'Mars', 'AI', 'Space Exploration'],
    summary: 'This article discusses the successful deployment of AI-driven rovers on Mars, highlighting the efficiency gains in space exploration. The tone is optimistic about future technological advancements.',
    prediction: 'The success of these rovers is likely to accelerate funding for autonomous space missions and could lead to more frequent discoveries on Mars in the coming decade.',
    confidenceJustification: 'The article cites reputable sources (NASA) and uses neutral, factual language typical of objective reporting. (SIMULATED ANALYSIS due to API Rate Limit)',
};
