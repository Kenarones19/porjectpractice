// src/components/common/NewsCard.tsx
import React from 'react';
import { News } from '../../types';
import { Calendar, User, Tag } from 'lucide-react';

// Props interface for the NewsCard component
interface NewsCardProps {
  news: News;
  onClick?: () => void;
}

// Helper function to format date
const formatDate = (dateString: string): string => {
  const options: Intl.DateTimeFormatOptions = { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  };
  return new Date(dateString).toLocaleDateString('en-US', options);
};

// NewsCard component displays news/announcements in a card format
const NewsCard: React.FC<NewsCardProps> = ({ news, onClick }) => {
  return (
    <div 
      className="card group cursor-pointer hover:translate-y-[-5px]"
      onClick={onClick}
    >
      {/* News image */}
      <div className="h-48 overflow-hidden">
        <img 
          src={news.imageUrl || 'https://images.pexels.com/photos/518543/pexels-photo-518543.jpeg?auto=compress&cs=tinysrgb&w=600'} 
          alt={news.title} 
          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      
      <div className="p-5 space-y-3">
        {/* Category tag */}
        <div className="inline-block bg-primary-100 text-primary-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
          {news.category}
        </div>
        
        {/* News title */}
        <h3 className="text-lg font-semibold line-clamp-2">
          {news.title}
        </h3>
        
        {/* Publication date and author */}
        <div className="flex flex-wrap items-center text-xs text-neutral-500 space-x-4">
          <div className="flex items-center">
            <Calendar className="h-3.5 w-3.5 mr-1" />
            <span>{formatDate(news.date)}</span>
          </div>
          
          <div className="flex items-center">
            <User className="h-3.5 w-3.5 mr-1" />
            <span>{news.author}</span>
          </div>
        </div>
        
        {/* News content excerpt */}
        <p className="text-sm text-neutral-600 line-clamp-3">
          {news.content}
        </p>
        
        {/* Tags if available */}
        {news.tags && news.tags.length > 0 && (
          <div className="flex items-center flex-wrap gap-2 pt-2">
            <Tag className="h-3.5 w-3.5 text-neutral-400" />
            {news.tags.map((tag, index) => (
              <span 
                key={index}
                className="text-xs bg-neutral-100 text-neutral-600 px-2 py-0.5 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
        
        {/* Read more button */}
        <div className="pt-2">
          <button className="w-full btn-primary text-sm">
            Read More
          </button>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;