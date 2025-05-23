// src/components/home/LatestNews.tsx
import React from 'react';
import NewsCard from '../common/NewsCard';
import { News } from '../../types';
import { ChevronRight } from 'lucide-react';

// Props interface for the LatestNews component
interface LatestNewsProps {
  news: News[];
}

// LatestNews component displays recent news and announcements
// This can be used on the homepage to keep alumni updated
const LatestNews: React.FC<LatestNewsProps> = ({ news }) => {
  // Take the first 3 news items
  const latestNews = news.slice(0, 3);

  return (
    <section className="py-16 bg-neutral-50">
      <div className="container-custom">
        {/* Section header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Latest News</h2>
          <p className="text-neutral-600 max-w-2xl mx-auto">
            Stay updated with the latest news, achievements, and announcements from our alumni community.
          </p>
        </div>

        {/* News grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {latestNews.map((item) => (
            <NewsCard key={item.id} news={item} />
          ))}
        </div>

        {/* View all button */}
        <div className="text-center mt-10">
          <a
            href="/news"
            className="inline-flex items-center text-primary-600 font-medium hover:text-primary-800 transition-colors"
          >
            View All News
            <ChevronRight className="ml-1 h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default LatestNews;