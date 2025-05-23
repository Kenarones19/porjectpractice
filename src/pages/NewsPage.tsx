// src/pages/NewsPage.tsx
import React from 'react';
import Layout from '../components/layout/Layout';
import NewsCard from '../components/common/NewsCard';
import { mockNews } from '../data/mockData';
import { Newspaper } from 'lucide-react';

// NewsPage component displays news and announcements for alumni
const NewsPage: React.FC = () => {
  // Group news by category
  const categories = [...new Set(mockNews.map(item => item.category))];
  
  // Sort news by date (newest first)
  const sortedNews = [...mockNews].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <Layout>
      {/* Page header */}
      <div className="bg-primary-800 text-white py-12">
        <div className="container-custom">
          <div className="flex items-center mb-4">
            <Newspaper className="h-8 w-8 mr-3" />
            <h1 className="text-3xl font-bold">News & Announcements</h1>
          </div>
          <p className="text-primary-100 max-w-2xl">
            Stay updated with the latest news, achievements, and important announcements from the SIIT alumni community.
          </p>
        </div>
      </div>
      
      {/* Main content */}
      <div className="container-custom py-8">
        {/* Featured/latest news */}
        {sortedNews.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Latest News</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Featured news item */}
              <div className="lg:col-span-1 row-span-2 bg-white rounded-xl shadow-md overflow-hidden">
                <div className="h-64 overflow-hidden">
                  <img 
                    src={sortedNews[0].imageUrl || 'https://images.pexels.com/photos/518543/pexels-photo-518543.jpeg?auto=compress&cs=tinysrgb&w=600'} 
                    alt={sortedNews[0].title} 
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                
                <div className="p-6 space-y-4">
                  <div className="inline-block bg-primary-100 text-primary-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                    {sortedNews[0].category}
                  </div>
                  
                  <h3 className="text-2xl font-semibold">
                    {sortedNews[0].title}
                  </h3>
                  
                  <p className="text-neutral-600">
                    {sortedNews[0].content}
                  </p>
                  
                  <div className="text-sm text-neutral-500">
                    Published on {new Date(sortedNews[0].date).toLocaleDateString('en-US', { 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })} by {sortedNews[0].author}
                  </div>
                </div>
              </div>
              
              {/* Other recent news */}
              <div className="lg:col-span-1 grid grid-cols-1 gap-6">
                {sortedNews.slice(1, 3).map(item => (
                  <NewsCard key={item.id} news={item} />
                ))}
              </div>
            </div>
          </section>
        )}
        
        {/* News by category */}
        {categories.map(category => {
          const categoryNews = sortedNews.filter(item => item.category === category);
          
          return (
            <section key={category} className="mb-12">
              <h2 className="text-2xl font-bold mb-6">{category} News</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {categoryNews.map(item => (
                  <NewsCard key={item.id} news={item} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </Layout>
  );
};

export default NewsPage;