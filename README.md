# VeriNews AI

A Next.js application that fetches top headlines and uses AI (Groq/Llama 3) to verify the credibility of news articles ("Real vs Fake").

## Features

- **Top Headlines**: Fetches latest news using News API.
- **Search**: Search for specific topics.
- **AI Verification**:
    - **News Cards**: One-click "Check Real/Fake" button on every article.
    - **Manual Check**: Paste any text/rumor to verify its credibility.
- **AI Engine**: Powered by Groq (Llama 3.3 70B Versatile) for high-speed analysis.

## Setup & Execution

### Prerequisites

- Node.js (v18+)
- npm

### Installation

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/SandeepDS94/news.git
    cd news
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Environment Setup**:
    Create a `.env.local` file in the root directory and add your API keys:

    ```env
    NEWS_API_KEY=your_news_api_key
    GROQ_API_KEY=your_groq_api_key
    # Optional: For legacy features
    GEMINI_API_KEY=your_gemini_api_key
    ```

    > **Note**: You can get keys from [NewsAPI.org](https://newsapi.org/) and [Groq Console](https://console.groq.com/).

### Running the Project

1.  **Start the development server**:
    ```bash
    npm run dev
    ```
    *(Or `npm run dev -- -p 3001` if port 3000 is busy)*

2.  **Open the application**:
    Visit [http://localhost:3000](http://localhost:3000) (or whichever port is displayed in the terminal).

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS
- **AI**: Groq SDK (@google/generative-ai legacy support included)
- **Icons**: Lucide React
