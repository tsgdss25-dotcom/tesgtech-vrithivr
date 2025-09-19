// NewsCard.jsx or .tsx
import Image from 'next/image';

const NewsCard = ({ news, reverse }) => {
  return (
    <div className={`flex flex-col md:flex-row ${reverse ? 'md:flex-row-reverse' : ''} bg-white rounded-lg shadow-md overflow-hidden`}>
      
      {/* Image Side */}
      <div className="md:w-1/2 w-full h-100 relative">
        <Image
          src={news.image}
          alt={news.title}
          fill
          className="object-cover"
        />
      </div>

      {/* Text Side */}
      <div className="md:w-1/2 w-full p-6 flex flex-col justify-center">
        <h3 className="text-2xl font-semibold text-gray-800 mb-2">{news.title}</h3>
        <p className="text-gray-600 mb-4">{news.description}</p>
        {/* <a href={news.link} className="text-red-700 hover:underline self-start font-medium">
          Read more →
        </a> */}
      </div>
    </div>
  );
};

export default NewsCard;
