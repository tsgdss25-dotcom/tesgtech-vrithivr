'use client';
import React from 'react';
import {
  HandHeart,
  Shapes,
  Languages,
  Calculator,
  Globe,
  Sparkles,
  Users,
} from 'lucide-react';
import Image from 'next/image';

const PrimaryEnvironmentContent = () => {
  const areasOfLearning = [
    { title: 'Practical Life', icon: HandHeart, color: 'rose' },
    { title: 'Sensorial', icon: Shapes, color: 'yellow' },
    { title: 'Language', icon: Languages, color: 'blue' },
    { title: 'Mathematics', icon: Calculator, color: 'green' },
    { title: 'Culture', icon: Globe, color: 'purple' },
  ];

  const learningAreasDetails = [
    {
      title: 'Practical Life Skills',
      description: 'This area develops both independence and social skills and forms the foundation for all other work in the classroom. These activities link the home environment to the school environment and develop everyday life skills through real and purposeful work. The lessons are designed to refine fine motor skills, help gain greater control over movements, foster a sense of order and build concentration. These further aid in the development of logical thought, ability to sequence and explore spatial relationships and promote cultural awareness and adaptation. These indirectly prepare children for later exercises in reading and writing.',
      image: '/images/programs/prithvi/EPL.JPG', // Replace with an appropriate image
      alt: 'Practical Life Skills',
    },
    {
      title: 'Sensorial',
      description: 'Sensorial activities refine sensory perception. The sensorial materials help develop a child’s hand-eye coordination, fine/large motor skills, spatial awareness, object permanence and classification skills. Sensorial exercises include exploration and classification which deepen a child’s understanding of his world. Many of the sensorial materials lay a foundation for later work in Geometry, which is presented at the 6-12, level.',
      image: '/images/programs/prithvi/Sensorial.JPG', // Replace with an appropriate image
      alt: 'Sensorial',
    },
    {
      title: 'Language',
      description: 'Language is found in all areas of the environment and it aids independence by helping children to express their needs and have their thoughts understood. Language curriculum is designed to enrich a child’s vocabulary and bring awareness of the structure of language. It supports a child’s development in three aspects: spoken, written and reading. Spoken language curriculum helps the child perfect his ability to understand, follow directions and communicate with others. Written language curriculum goals are to develop a child’s ability to analyze sounds, recall their associated symbol and create words. Cursive letters are presented to students. The initial emphasis is on the sounds of the letters. The names of the letters and the alphabetical order are presented much later. The reading curriculum helps the child to use a combination of sounds and sight words to read and find meaning and context through deciphering words, sentences and eventually short stories. Tamil and Hindi are also presented through informal, everyday language, books and songs. Small group lessons are offered spontaneously.',
      image: '/images/programs/prithvi/Language.JPG', // Replace with an appropriate image
      alt: 'Language',
    },
    {
      title: 'Mathematics',
      description: 'Math is initially learned indirectly through one to one correspondence activities. The concepts are presented first through concrete materials that allow for hands-on exploration. The goals of the math curriculum are quite extensive, beginning with an understanding of quantity and symbol, progressing to place value and experiences with the four basic operations of mathematics. When children demonstrate a concrete understanding of these concepts, they are ready to move on to the more advanced exercises in memorization and abstraction.',
      image: '/images/programs/prithvi/Mathematics.JPG', // Replace with an appropriate image
      alt: 'Math',
    },
    {
      title: 'Culture',
      description: 'This area reflects upon the understanding of Geography, History, Biology, other sciences, music and the arts. Concepts are introduced indirectly through the daily routines, activities, singing songs, stories, reading books and celebrating festivals. The goals are to offer concrete exploration to help classify the child’s understanding of his world.',
      image: '/images/programs/prithvi/Culture.JPG', // Replace with an appropriate image
      alt: 'Culture',
    },
  ];

  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <div className="relative bg-red-800 text-white py-24 md:py-32 text-center">
        <Image
          src="/images/programs/prithvi/EPL.JPG"
          alt="Children in a Montessori environment"
          fill
          className="object-cover opacity-20"
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Primary Environment
          </h1>
          <p className="mt-2 text-2xl md:text-3xl font-semibold text-red-100">
            Ages 2.6 – 6.6 Years
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
        {/* Introduction Section */}
        <section>
          <div className="prose lg:prose-lg max-w-4xl mx-auto text-gray-700 leading-relaxed text-justify">
            <p>
              The Primary Environment is specifically designed keeping in mind the sensory development and the increasing need to become independent in children between the ages 2.6 to 6.6 years. Materials and activities are designed to support self-directed discovery and learning. Real-life activities support independence. Manipulation of materials provides concrete sensorial experience. Open-ended exploration leads to the refinement of movements, sensory perceptions, language and the development of intellect. Children are provided opportunities to follow their own interest, freely choose their own activities, develop their capacity for concentration and engage at their own pace their emerging powers of reason, imagination, and sociability.
            </p>
          </div>
        </section>

        {/* Areas of Learning Section */}
        <section>
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Areas of Learning</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 text-center">
            {areasOfLearning.map((area) => (
              <div key={area.title} className={`bg-${area.color}-50 p-6 rounded-xl shadow-sm`}>
                <div className={`flex justify-center items-center w-16 h-16 mx-auto mb-4 bg-${area.color}-100 rounded-full`}>
                  <area.icon className={`w-8 h-8 text-${area.color}-600`} />
                </div>
                <h3 className={`text-lg font-semibold text-${area.color}-800`}>{area.title}</h3>
              </div>
            ))}
          </div>
        </section>

        {/* Detailed Area Sections */}
        {learningAreasDetails.map((item, index) => (
          <section key={index} className="bg-white p-8 rounded-xl shadow-lg overflow-hidden">
            <div
              className={`flex flex-col md:flex-row items-center gap-10 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
            >
              <div className="md:w-1/2">
                <Image
                  src={item.image}
                  alt={item.alt}
                  className="w-full h-auto rounded-lg shadow-md object-cover aspect-video transition-transform duration-500 hover:scale-105"
                  width={600}
                  height={400}
                />
              </div>
              <div className="md:w-1/2">
                <h3 className="text-2xl font-bold text-red-700 mb-4">
                  {item.title}
                </h3>
                <div className="prose max-w-none text-gray-700 leading-relaxed text-justify">
                  <p>{item.description}</p>
                </div>
              </div>
            </div>
          </section>
        ))}

        {/* A Nurturing Community Section */}
        <section>
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">A Nurturing Community</h2>
          <div className="grid md:grid-cols-2 gap-10 items-start">
            <div className="bg-rose-50 p-8 rounded-xl shadow-md border-l-4 border-rose-500">
              <blockquote className="text-xl font-medium text-gray-800 italic">
                &quot;The absorbent mind which receives all, does not judge, does not refuse, does not react. It absorbs everything and incarnates it in the coming man...&quot;
              </blockquote>
              <p className="text-right mt-4 font-semibold text-gray-600">– Dr. Maria Montessori</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-green-100 p-3 rounded-full mt-1">
                  <Users className="w-6 h-6 text-green-700" />
                </div>
                <p className="text-gray-700 leading-relaxed">
                  The mixed-age group environment enables older children to help the younger ones. They do this with care & pride. Children welcome every visitor with a smile and offer a pleasant stay in the environment.
                </p>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-yellow-100 p-3 rounded-full mt-1">
                  <Sparkles className="w-6 h-6 text-yellow-700" />
                </div>
                <p className="text-gray-700 leading-relaxed">
                  Independence and creativity flourish in these children as they are allowed to make choices. They become strong minded and have clear ideas about what they want.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default PrimaryEnvironmentContent;
