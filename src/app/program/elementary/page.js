'use client';

import React from 'react';
import Image from 'next/image';
import {
  Atom,
  Dna,
  Users,
  MessageSquare,
  Calculator,
  BookOpen,
  Globe,
  HandHeart,
  Sprout,
  Compass,
  GraduationCap,
  Rocket,
} from 'lucide-react';

const greatLessons = [
  { icon: Atom, title: 'The Coming of the Universe and the Earth' },
  { icon: Dna, title: 'The Coming of Life' },
  { icon: Users, title: 'The Coming of Human Beings' },
  { icon: MessageSquare, title: 'The Story of Communication in Signs' },
  { icon: Calculator, title: 'The Story of Numbers' },
];

const curriculumAreas = [
  {
    title: 'Cosmic Education',
    icon: Atom,
    color: 'indigo',
    image: '/images/programs/elementary/Cosmic Education.png',
    description:
      'The curriculum includes all subjects presented in a holistic manner, an approach called ‘Cosmic Education’. It focuses on interdependence and interrelationships that exist in our world and the universe. Elementary studies build knowledge through an in-depth study of the world and how it works. Studies are integrated across disciplines that include Geography, Biology, History, Language, Mathematics, Geometry, Music, and other forms of artistic expression.',
  },
  {
    title: 'Language',
    icon: BookOpen,
    color: 'sky',
    image: '/images/programs/elementary/Language.JPG',
    description:
      'Language is integrated into all areas of the curriculum. It is primarily focused on reading fluency, writing, oral expression, and comprehension. Written expression is emphasized. Tamil and Hindi are presented as languages and not as subjects. The emphasis is on speaking. Students continue to build on the basics of the language using visual materials.',
  },
  {
    title: 'Mathematics & Geometry',
    icon: Calculator,
    color: 'green',
    image: '/images/programs/elementary/Geometry.JPG',
    description:
      'The Mathematics curriculum introduces mathematical concepts, number theory, and computation through the use of Montessori materials which allow the children to practice in order to gain understanding and problem-solving skills. Though Mathematics learning continues through the use of Montessori materials, the goal is abstract understanding. Geometry is explored with Montessori materials and tactile demonstrations. Emphasis is placed on connecting the physical experience with understanding of the abstract concept.',
  },
  {
    title: 'History',
    icon: Compass,
    color: 'amber',
    image: '/images/programs/elementary/History.JPG',
    description:
      'History is presented through stories based on the contributions of all of humanity. It is then explored in greater depth through inquiry-based research. Some areas covered are time activities and timelines, evolution of life, human studies, fundamental needs, introduction to early civilizations, growth of culture, and migration.',
  },
  {
    title: 'Geography',
    icon: Globe,
    color: 'teal',
    image: '/images/programs/elementary/Geography.JPG',
    description:
      'Geography is introduced through oral lessons with tactile materials to allow repetition. Chemistry and Physics are integrated into Geography. Nomenclature, experiments, and demonstrations help children understand what they experience and observe in their environment.',
  },
  {
    title: 'Biology',
    icon: Sprout,
    color: 'lime',
    image: '/images/programs/elementary/Biology.JPG',
    description:
      'Biology is introduced through oral lessons, and children explore the environment through observation and experiments. The main areas covered are function, structure, relationships, adaptation, and classification.',
  },
  {
    title: 'Practical Life',
    icon: HandHeart,
    color: 'rose',
    image: '/images/programs/elementary/pla.jpg',
    description:
      'Practical life activities in this level help the child to navigate the physical and social world. Activities include learning the social norms of a group, planning work, and managing short-term projects. A few practical life exercises include learning conflict resolution, organizing trips and events, gardening, cooking, and care of the environment.',
  },
  {
    title: 'The Teacher',
    icon: GraduationCap,
    color: 'red',
    image: '/images/programs/elementary/Teacher.JPG',
    description:
      'The teacher introduces an area of study with a presentation of key information or material and then guides the children in individual or small-group explorations. The Elementary teacher is in continuous contact with each child, offering honest reflections and suggestions for improvement.',
  },
];

const ElementaryEnvironmentPage = () => {
  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <div className="relative bg-blue-800 text-white py-24 md:py-32 text-center">
        <Image
          src="/images/programs/elementary/Cosmic Education.png"
          alt="Elementary students collaborating"
          fill
          className="object-cover opacity-20"
          priority
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Elementary Environment
          </h1>
          <p className="mt-2 text-2xl md:text-3xl font-semibold text-blue-100">
            Ages 6.6 – 10.6 Years
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-20 md:space-y-28">
        {/* Introduction Section */}
        <section className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">The Age of Imagination and Reason</h2>
          <p className="text-lg text-gray-600 leading-relaxed text-justify">
            The Elementary Environment is designed for the logical, reasoning, and questioning mind of children aged 6.6 to 10.6. Characterized by curious minds, an ability to abstract and imagine, and a strong social orientation, elementary children engage in research and exploration. They work in small, mixed-age groups on a variety of projects that spark the imagination, engage the intellect, and develop reasoning abilities.
          </p>
        </section>

        {/* The Five Great Lessons Section */}
        <section>
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">The Five Great Lessons</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {greatLessons.map((lesson, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300 text-center">
                <div className="flex justify-center mb-4">
                  <div className="bg-blue-100 p-4 rounded-full">
                    <lesson.icon className="w-8 h-8 text-blue-700" />
                  </div>
                </div>
                <h3 className="text-md font-semibold text-gray-800">{lesson.title}</h3>
              </div>
            ))}
          </div>
        </section>

        {/* Detailed Curriculum Sections */}
        <div className="space-y-20 md:space-y-28">
          {curriculumAreas.map((item, index) => (
            <section key={index} className="bg-white p-8 md:p-12 rounded-2xl shadow-lg overflow-hidden">
              <div className={`flex flex-col md:flex-row items-center gap-10 md:gap-12 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                <div className="md:w-1/2">
                  <Image
                    src={item.image}
                    alt={item.alt || item.title}
                    className="w-full h-auto rounded-lg shadow-md object-cover aspect-[3/3] transition-transform duration-500 hover:scale-105"
                    width={500}
                    height={400}
                  />
                  {item.title === 'Cosmic Education' && (<p class="text-sm text-gray-500 mt-2 text-right italic">Image credit: Internet</p>)}
                </div>
                <div className="md:w-1/2">
                  <div className={`border-l-4 border-${item.color}-500 pl-8`}>
                    <h3 className="text-3xl font-bold text-gray-800 mb-4">{item.title}</h3>
                    <p className="text-gray-600 leading-relaxed text-justify">{item.description}</p>
                  </div>
                </div>
              </div>
            </section>
          ))}
        </div>

        {/* Going Out & Teacher's Role Section */}
        <section>
          <div className="grid md:grid-cols-1 gap-10 items-start">
            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="flex items-center mb-4">
                <Rocket className="w-10 h-10 text-blue-600 mr-4" />
                <h3 className="text-2xl font-bold text-gray-800">&quot;Going Out&quot; - Beyond the Classroom</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                Field trips are organized so children are not restricting their learning. Exploration is expanded by the children, who organize visits to gain real-life knowledge from community resources. This fosters a feeling of connectedness to humanity and encourages their natural desire to contribute to the world.
              </p>
            </div>
          </div>
        </section>

        {/* Call to Action Section */}
        <section className="bg-gradient-to-r from-blue-700 to-sky-700 text-white py-16 md:py-20 px-8 rounded-2xl text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">Discover the Elementary Journey</h2>
          <p className="text-lg text-blue-100 max-w-2xl mx-auto mb-8">
            Learn how our Elementary Environment can ignite your child&#39;s passion for discovery and lifelong learning.
          </p>
          <a
            href="/admission"
            className="inline-block bg-white text-blue-800 py-3 px-10 rounded-full font-bold text-lg hover:bg-blue-50 transform hover:scale-105 transition-all duration-300 shadow-lg"
          >
            Learn About Admissions
          </a>
        </section>
      </div>
    </div>
  );
};

export default ElementaryEnvironmentPage;
