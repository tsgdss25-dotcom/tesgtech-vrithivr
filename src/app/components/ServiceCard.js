'use client';
import Image from 'next/image';
import { useState } from 'react';
import { Maximize2 } from 'lucide-react';

const ServiceCard = ({ service }) => {
  const [isZoomed, setIsZoomed] = useState(false);

  return (
    <>
      <div className="bg-white shadow-lg rounded-lg overflow-hidden transition-transform transform hover:scale-105">
        {/* Image container with zoom icon */}
        <div className="relative group">
          <Image
            src={service.image}
            alt={service.title}
            className="w-full h-48 object-center"
            width={300}
            height={400}
          />
          {/* Zoom icon overlay */}
          <button
            onClick={() => setIsZoomed(true)}
            className="absolute top-2 right-2 bg-yellow-500 hover:bg-red/90 p-1 rounded-full z-10 transition-all opacity-0 group-hover:opacity-100"
          >
            <Maximize2 className="w-5 h-5 text-black" />
          </button>
        </div>

        <div className="p-6">
          <h3 className="text-lg font-semibold text-red-800 mb-4">{service.title}</h3>
          <p className="text-gray-600">{service.description}</p>
          <a 
            href={service.readMoreLink}
            className="text-red-800 hover:text-red-700 mt-4 block"
          >
            Read more
          </a>
        </div>
      </div>

      {/* Full-screen Modal */}
      {isZoomed && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center"
          onClick={() => setIsZoomed(false)}
        >
          <Image
            src={service.image}
            alt={service.title}
            className="max-w-4xl max-h-[90vh] object-contain rounded-lg"
            width={1000}
            height={1000}
          />
        </div>
      )}
    </>
  );
};

export default ServiceCard;
