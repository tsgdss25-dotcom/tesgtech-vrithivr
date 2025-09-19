'use client';
import { useState } from 'react';
import Image from 'next/image';

const AdmissionProcess = () => {
  const [activeTab, setActiveTab] = useState('primary');

  const admissionData = {
    primary: {
      title: 'Primary Admission Procedure',
      imageUrl: '/images/primary.jpg', // Replace with your image URL
      description: `The Primary Admission procedure is designed to cater to the needs of children entering foundational years of education. 
                    The process includes an introductory session for parents, followed by an assessment of the child's readiness for school. 
                    During this stage, we emphasize holistic development and readiness to learn.`,
    },
    elementary: {
      title: 'Elementary Admission Procedure',
      imageUrl: '/images/elementary.jpg', // Replace with your image URL
      description: `The Elementary Admission procedure focuses on a more advanced curriculum for children who have completed their Primary education. 
                    This process includes a detailed evaluation of the child's academic performance, interests, and extracurricular activities. 
                    We ensure that the child receives a balanced and challenging education.`,
    },
    sail: {
      title: 'Sail Admission Procedure',
      imageUrl: '/images/sail.jpg', // Replace with your image URL
      description: `The Sail Admission procedure is designed for older children who are ready to embrace a more independent learning environment. 
                    The process focuses on academic readiness, personal growth, and social maturity. 
                    It includes interviews with both the child and parents to ensure a good fit with the program.`,
    },
  };

  return (
    <div className="bg-gray-100 py-16">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-[#8B4513]">Admission Process</h1>
        <p className="text-xl text-gray-700 mt-4 max-w-4xl mx-auto">
          Explore the detailed admission procedure for each category: Primary, Elementary, and Sail.
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="flex justify-center space-x-8 mb-16">
        <button
          className={`text-lg font-semibold py-2 px-4 rounded-lg transition duration-300 ${
            activeTab === 'primary' ? 'bg-[#8B4513] text-white' : 'bg-gray-200 text-gray-700 hover:bg-[#8B4513] hover:text-white'
          }`}
          onClick={() => setActiveTab('primary')}
        >
          Primary
        </button>
        <button
          className={`text-lg font-semibold py-2 px-4 rounded-lg transition duration-300 ${
            activeTab === 'elementary' ? 'bg-[#8B4513] text-white' : 'bg-gray-200 text-gray-700 hover:bg-[#8B4513] hover:text-white'
          }`}
          onClick={() => setActiveTab('elementary')}
        >
          Elementary
        </button>
        <button
          className={`text-lg font-semibold py-2 px-4 rounded-lg transition duration-300 ${
            activeTab === 'sail' ? 'bg-[#8B4513] text-white' : 'bg-gray-200 text-gray-700 hover:bg-[#8B4513] hover:text-white'
          }`}
          onClick={() => setActiveTab('sail')}
        >
          Sail
        </button>
      </div>

      {/* Content for the Active Tab */}
      <div className="max-w-7xl mx-auto px-8">
        {/* Display for Primary Tab */}
        {activeTab === 'primary' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Image Section */}
            <div className="relative group w-full h-96 md:h-auto">
              <Image
                src={admissionData.primary.imageUrl}
                alt={admissionData.primary.title}
                layout="fill"
                objectFit="cover"
                className="rounded-lg shadow-xl transform group-hover:scale-105 transition-all duration-500"
              />
              <div className="absolute inset-0 opacity-25 group-hover:opacity-0 transition-opacity duration-300"></div>
            </div>

            {/* Text Content */}
            <div className="relative group w-full h-96 md:h-auto">
              <h2 className="text-3xl font-semibold text-[#8B4513] mb-4">{admissionData.primary.title}</h2>
              <p className="text-lg text-gray-700">{admissionData.primary.description}</p>
            </div>
          </div>
        )}

        {/* Display for Elementary Tab */}
        {activeTab === 'elementary' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="relative group w-full h-96 md:h-auto">
              <Image
                src={admissionData.elementary.imageUrl}
                alt={admissionData.elementary.title}
                layout="fill"
                objectFit="cover"
                className="rounded-lg shadow-xl transform group-hover:scale-105 transition-all duration-500"
              />
              <div className="absolute inset-0 opacity-25 group-hover:opacity-0 transition-opacity duration-300"></div>
            </div>

            <div className="relative group w-full h-96 md:h-auto">
              <h2 className="text-3xl font-semibold text-[#8B4513] mb-4">{admissionData.elementary.title}</h2>
              <p className="text-lg text-gray-700">{admissionData.elementary.description}</p>
            </div>
          </div>
        )}

        {/* Display for Sail Tab */}
        {activeTab === 'sail' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="relative group w-full h-96 md:h-auto">
              <Image
                src={admissionData.sail.imageUrl}
                alt={admissionData.sail.title}
                layout="fill"
                objectFit="cover"
                className="rounded-lg shadow-xl transform group-hover:scale-105 transition-all duration-500"
              />
              <div className="absolute inset-0 opacity-25 group-hover:opacity-0 transition-opacity duration-300"></div>
            </div>

            <div className="relative group w-full h-96 md:h-auto">
              <h2 className="text-3xl font-semibold text-[#8B4513] mb-4">{admissionData.sail.title}</h2>
              <p className="text-lg text-gray-700">{admissionData.sail.description}</p>
            </div>
          </div>
        )}
      </div>

      {/* Call to Action */}
      <div className="text-center py-12">
        <p className="text-lg text-gray-600">Ready to begin? Start the admission process by contacting us today! Or Why wait, Submit Admission Form online and we will get back to you!</p>
        <a
          href="/contact"
          className="mt-6 mr-4 inline-block bg-[#8B4513] text-white py-3 px-8 rounded-full font-semibold hover:bg-gray-800 transition-all duration-300"
        >
          Contact Us
        </a>
        <a
          href="/admission"
          className="mt-6 inline-block bg-[#8B4513] text-white py-3 px-8 rounded-full font-semibold hover:bg-gray-800 transition-all duration-300"
        >
          Admission Form
        </a>
      </div>
      
    </div>
  );
};

export default AdmissionProcess;
