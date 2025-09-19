'use client';
import React from 'react';
import {
  Users,
  Sparkles,
  ClipboardCheck,
  Move,
  Award,
  SunMoon,
} from 'lucide-react';

const MontessoriClassroomDetails = () => {
  const coreTenets = [
    {
      icon: Sparkles,
      title: 'The Prepared Environment',
      description: 'The classroom is carefully prepared with child-sized furniture and materials organized sequentially on eye-level shelves, sparking curiosity and minimizing unnecessary failure.',
    },
    {
      icon: ClipboardCheck,
      title: 'Freedom of Choice',
      description: 'Children are allowed to choose their work, fostering self-direction and independence. They learn to grow from their mistakes in a relatively risk-free environment.',
    },
    {
      icon: Users,
      title: 'Mixed-Age Groups',
      description: 'Children of different ages work collaboratively, with older children often acting as leaders. This mirrors real life, replaces competition with cooperation, and builds a strong sense of community.',
    },
    {
      icon: Move,
      title: 'Purposeful Movement',
      description: 'Children are free to move around the classroom, using mats or chowkies to define their personal workspaces. This movement is not chaotic but has a clear purpose.',
    },
    {
      icon: Award,
      title: 'Self-Discipline & Motivation',
      description: 'When a child knows they are responsible for their own behavior and learning, they feel more motivated to regulate themselves without needing external rewards.',
    },
    {
      icon: SunMoon,
      title: 'Indoor & Outdoor Learning',
      description: 'The learning environment extends beyond the classroom walls. Gardening and hands-on exploration of nature are often part of the daily routine.',
    },
  ];

  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <div className="bg-sky-50 text-center py-20 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-extrabold text-sky-800 tracking-tight">
            Inside a Montessori Classroom
          </h1>
          <p className="mt-4 text-lg md:text-xl text-gray-600">
            A unique, child-centered environment designed for discovery, growth, and joy.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
        {/* Introduction Section */}
        <section>
          <div className="prose prose-lg max-w-4xl mx-auto text-gray-700 leading-relaxed text-justify">
            <p>
              Montessori environments are unique and engaging learning spaces designed to fit the specific needs of each child’s stage of development. They provide a child-centered setting where mastery of ideas is emphasized without placing unnecessary limitations on the child. The environment is always adapted to the culture of the place in which the school functions.
            </p>
            <p>
              Children start by focusing on concrete and manipulative tasks and then shift to more abstract tasks as their knowledge and proficiency increase. The teacher develops a deep understanding of their individual needs, not only from an academic standpoint but emotionally and physically as well.
            </p>
          </div>
        </section>

        {/* Core Tenets Section */}
        <section>
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Core Tenets of the Classroom</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreTenets.map((item, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-center mb-4">
                  <div className="bg-sky-100 p-3 rounded-full mr-4">
                    <item.icon className="w-7 h-7 text-sky-700" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">{item.title}</h3>
                </div>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Concluding Thought Section */}
        <section>
          <div className="max-w-4xl mx-auto">
            <blockquote className="bg-white p-8 rounded-xl shadow-md border-l-4 border-sky-500 text-xl font-medium text-gray-800 italic">
              &quot;The absence of an imposed daily time-table, choice to work with developmentally appropriate materials, incorporation of logical limits to activity and mixed age groupings create an environment that supports independence, confidence, self-discipline, mutual respect, social connection, and ownership of the environment.&quot;
            </blockquote>
          </div>
        </section>
      </div>
    </div>
  );
};

export default MontessoriClassroomDetails;
