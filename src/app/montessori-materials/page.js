'use client';
import React from 'react';
import { Puzzle, CheckCircle2, BrainCircuit, Presentation } from 'lucide-react';

const MontessoriMaterials = () => {
  const keyPrinciples = [
    {
      icon: Puzzle,
      title: 'Scientific & Beautifully Designed',
      description: 'Materials are scientifically precise and beautifully designed, consisting of concrete objects that demonstrate abstract concepts in a tangible form, naturally drawing children to them.',
    },
    {
      icon: CheckCircle2,
      title: 'Self-Correcting',
      description: 'Most materials are “self-correcting,” which means a child can independently identify and learn from their mistakes, fostering autonomy and a deep sense of accomplishment.',
    },
    {
      icon: BrainCircuit,
      title: 'Aids to Development',
      description: 'Considered aids to development rather than just teaching aids, these multi-sensory, sequential materials facilitate profound learning and cognitive growth.',
    },
  ];

  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <div className="bg-rose-50 text-center py-20 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-extrabold text-red-800 tracking-tight">
            The Beauty of Montessori Materials
          </h1>
          <p className="mt-4 text-lg md:text-xl text-gray-600">
            Discover the purpose-driven tools that inspire a lifelong love of learning.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
        {/* Introduction Section */}
        <section>
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="prose lg:prose-lg max-w-none text-gray-700 leading-relaxed">
              <p>
                Montessori materials are far more than just educational toys. They are scientifically precise and beautifully designed objects that children are naturally drawn to. Each material consists of concrete objects used to demonstrate abstract concepts in a tangible, hands-on form.
              </p>
            </div>
            <div className="prose lg:prose-lg max-w-none text-gray-700 leading-relaxed">
              <p>
                Children enjoy handling the objects without being consciously aware that they are engaged in deep learning. This is what makes Montessori materials fundamentally different from commercial toys and technological gadgets, fostering concentration and joyful discovery.
              </p>
            </div>
          </div>
        </section>

        {/* Key Principles Section */}
        <section>
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Key Principles</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {keyPrinciples.map((item, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 text-center">
                <div className="flex justify-center mb-4">
                  <div className="bg-red-100 p-4 rounded-full">
                    <item.icon className="w-8 h-8 text-red-700" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* The Role of the Teacher Section */}
        <section className="bg-white p-8 md:p-12 rounded-xl shadow-md">
          <div className="max-w-4xl mx-auto">
            <div className="flex justify-center mb-6">
              <div className="bg-sky-100 p-4 rounded-full">
                <Presentation className="w-10 h-10 text-sky-700" />
              </div>
            </div>
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">The Teacher&#39;s Presentation</h2>
            <div className="prose prose-lg max-w-none text-gray-700 space-y-4 text-justify">
              <p>
                The main way children are introduced to the materials in the classroom is through a careful presentation. This is a time when the teacher slowly and precisely uses the material in its intended way while an individual or small group of children observe.
              </p>
              <p>
                During such a presentation, unnecessary words and movements are avoided, and actions are broken into clear, distinct steps. This method increases understanding and the child&#39;s chance for success when they use the materials later. After repeated work has been observed, the teacher may re-present the material to show variations, extensions, or to help the child learn the associated terminology.
              </p>
              <blockquote className="border-l-4 border-red-500 pl-6 py-2 my-8 text-xl font-medium text-gray-800">
                This process helps the child consolidate and express their understanding. This is why a Montessori school states that the children ‘work with the material’. They are not merely ‘playing with toys’.
              </blockquote>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default MontessoriMaterials;
