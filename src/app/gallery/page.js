"use client"
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { categories, photosData } from './data'; // Import data

const INITIAL_PHOTOS_TO_SHOW = 8;
const PHOTOS_TO_LOAD_MORE = 4;

// Reusable component for the sidebar category buttons
const CategoryButton = ({ category, selectedCategory, onClick }) => (
  <li>
    <button
      onClick={() => onClick(category)}
      className={`w-full text-left cursor-pointer p-3 rounded-md mb-2 transition-colors duration-200 ${
        selectedCategory === category
          ? 'bg-red-600 text-white shadow-md'
          : 'hover:bg-red-100 hover:text-red-700'
      }`}
    >
      {category}
    </button>
  </li>
);

// Reusable component for a gallery image
const GalleryImage = ({ photo, alt, onImageClick }) => (
  <motion.div // The parent container handles layout, sizing, and effects
    layout
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.8 }}
    transition={{ duration: 0.3 }}
    className="relative cursor-pointer group h-64 overflow-hidden rounded-lg shadow-md"
    onClick={() => onImageClick(photo)}
  >
    <Image // Use the `fill` prop for responsive images that fill the parent
      src={photo}
      alt={alt}
      fill
      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      className="object-cover transition-transform duration-300 group-hover:scale-105"
      loading="lazy"
    />
    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 z-10" />
  </motion.div>
);

// Reusable component for the enlarged image modal
const ImageModal = ({ enlargedImage, setEnlargedImage }) => (
  <AnimatePresence>
    {enlargedImage && (
      <motion.div
        className="fixed inset-0 bg-black/75 flex items-center justify-center z-50 p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setEnlargedImage(null)}
      >
        <motion.div
          className="relative max-w-4xl w-full"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={(e) => e.stopPropagation()}
        >
          <Image
            src={enlargedImage}
            alt="Enlarged view"
            className="w-full max-h-[90vh] object-contain rounded-lg"
            width={1920}
            height={1080}
          />
          <button
            className="absolute -top-2 -right-2 bg-white p-2 rounded-full shadow-lg hover:bg-red-500 hover:text-white transition-colors text-gray-800"
            onClick={() => setEnlargedImage(null)}
            aria-label="Close enlarged image"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState(categories[0]);
  const [visibleCount, setVisibleCount] = useState(INITIAL_PHOTOS_TO_SHOW);
  const [enlargedImage, setEnlargedImage] = useState(null);

  const photos = photosData[selectedCategory] || [];

  const handleCategoryClick = (category) => {
    if (category === selectedCategory) return;
    setSelectedCategory(category);
    setVisibleCount(INITIAL_PHOTOS_TO_SHOW); // Reset count when category changes
  };

  const handleLoadMore = () => {
    setVisibleCount(prevCount => prevCount + PHOTOS_TO_LOAD_MORE);
  };

  return (
    <div className="flex flex-col lg:flex-row py-3 lg:space-x-4">
      {/* Sidebar */}
      <aside className="w-full lg:w-1/4 bg-white shadow-md rounded-lg p-4 mb-4 lg:mb-0">
        <h2 className="text-xl font-bold mb-6 text-gray-800">Categories</h2>
        <ul>
          {categories.map((category) => (
            <CategoryButton
              key={category}
              category={category}
              selectedCategory={selectedCategory}
              onClick={handleCategoryClick}
            />
          ))}
        </ul>
      </aside>

      {/* Gallery */}
      <main className="flex-1 bg-gray-100 p-6 rounded-lg">
        <h1 className="text-3xl font-bold text-center mb-8 text-red-800">{selectedCategory}</h1>
        
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
          >
            {photos.slice(0, visibleCount).map((photo, index) => (
              <GalleryImage
                key={photo}
                photo={photo}
                alt={`Image from ${selectedCategory} - ${index + 1}`}
                onImageClick={setEnlargedImage}
              />
            ))}
          </motion.div>
        </AnimatePresence>

        {visibleCount < photos.length && (
          <div className="text-center mt-10">
            <button
              onClick={handleLoadMore}
              className="bg-red-600 text-white font-semibold py-3 px-8 rounded-lg hover:bg-red-700 transition-colors duration-300 shadow-md hover:shadow-lg transform hover:scale-105"
            >
              Load More
            </button>
          </div>
        )}
      </main>

      {/* Animated Image Modal */}
      <ImageModal enlargedImage={enlargedImage} setEnlargedImage={setEnlargedImage} />
    </div>
  );
}