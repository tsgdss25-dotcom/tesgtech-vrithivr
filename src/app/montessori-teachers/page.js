'use client';
import React from 'react';
import {
  LayoutTemplate,
  BookOpenCheck,
  UserCheck,
  Presentation,
  ClipboardList,
  Search,
  GraduationCap,
  Heart,
} from 'lucide-react';

const MontessoriTeachers = () => {
  const teacherRoles = [
    { icon: LayoutTemplate, title: 'Environment Designer' },
    { icon: BookOpenCheck, title: 'Resource Person' },
    { icon: UserCheck, title: 'Role Model' },
    { icon: Presentation, title: 'Demonstrator' },
    { icon: ClipboardList, title: 'Record-Keeper' },
    { icon: Search, title: 'Meticulous Observer' },
  ];

  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <div className="bg-teal-50 text-center py-20 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-extrabold text-teal-800 tracking-tight">
            The Role of a Montessori Teacher
          </h1>
          <p className="mt-4 text-lg md:text-xl text-gray-600">
            A guide, an observer, and a facilitator of independent learning.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
        {/* Introduction Section */}
        <section>
          <div className="prose prose-lg max-w-4xl mx-auto text-gray-700 leading-relaxed text-justify">
            <p>
              The Montessori teacher is a multifaceted professional dedicated to nurturing a child&#39;s natural desire to learn. They guide children through discovery, encouraging them to learn independently. Within this framework, children have the freedom to engage in their own learning experiences, with the teacher present to support and facilitate the process.
            </p>
          </div>
        </section>

        {/* Teacher Roles Section */}
        <section>
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">A Teacher of Many Roles</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
            {teacherRoles.map((role, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 text-center">
                <div className="flex justify-center mb-4">
                  <div className="bg-teal-100 p-4 rounded-full">
                    <role.icon className="w-8 h-8 text-teal-700" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900">{role.title}</h3>
              </div>
            ))}
          </div>
        </section>

        {/* Training & Preparation Section */}
        <section className="bg-white p-8 md:p-12 rounded-xl shadow-md">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <div className="flex items-center mb-4">
                <GraduationCap className="w-10 h-10 text-teal-600 mr-4" />
                <h3 className="text-2xl font-bold text-gray-800">Extensive Training</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                Extensive, specialized training is required to become a qualified Montessori teacher. This includes a minimum of a college degree and supervised teaching practice tailored to a specific age group, whether it&#39;s infant and toddler, primary, elementary, or the adolescent program (Erdkinder).
              </p>
            </div>
            <div>
              <div className="flex items-center mb-4">
                <Heart className="w-10 h-10 text-rose-500 mr-4" />
                <h3 className="text-2xl font-bold text-gray-800">Spiritual Preparation</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                Beyond academic qualifications, the spiritual preparation required to work with children is of utmost importance. This involves cultivating patience, respect, and a deep understanding of child development to create a nurturing and supportive environment.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default MontessoriTeachers;
