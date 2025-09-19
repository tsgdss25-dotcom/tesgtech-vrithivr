// NewsSection.jsx or .tsx
import NewsCard from './NewsCard';
import { newsData } from './Constants/NewsContent';

const NewsSection = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-screen-xl mx-auto px-6">
        <h2 className="text-4xl font-semibold text-gray-800 text-center mb-12">Latest News & Events</h2>

        <div className="space-y-10">
          {newsData.map((news, index) => (
            <NewsCard key={index} news={news} reverse={index % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
