"use client";
import React from 'react';
import Image from 'next/image';
import {
  Sparkles,
  Target,
  Users,
  BookOpen,
  ClipboardCheck,
  Plane,
  Frown,
  UserX,
  BookX,
  Clock,
  UserCheck,
  Package,
  GraduationCap,
} from 'lucide-react';

const whyAlternative = [
  { icon: Frown, text: 'Stressful learning with undue emphasis on memorization.' },
  { icon: UserX, text: 'Lack of personalized learning plans for individual needs.' },
  { icon: BookX, text: 'Learning is limited by textbooks and high-stakes exams.' },
  { icon: Clock, text: 'Large volumes of homework that can overwhelm students.' },
  { icon: Users, text: 'Crowded classrooms that limit individual attention.' },
  { icon: GraduationCap, text: 'Not enough emphasis on mental well-being and career readiness.' },
];

const salientFeatures = [
  { icon: Sparkles, title: 'Creativity & Choice', description: 'Setting up young adolescents for success by incorporating creativity, choice, and collaboration.' },
  { icon: Target, title: 'Independence', description: 'Strengthening growing independence through building organization and time-management skills.' },
  { icon: BookOpen, title: 'Individualized Curriculum', description: 'Creating a curriculum specific to each child, with a focus on interdisciplinary connections.' },
  { icon: ClipboardCheck, title: 'Study Skills', description: 'Weekly sessions on study skills for academic success, preparing children for examinations and co-curriculars.' },
  { icon: Plane, title: 'Real-World Exploration', description: 'Taking field trips (both day and overnight) to explore new places and gain real-life knowledge.' },
  { icon: Users, title: 'Social Skills', description: 'Strengthening social skills by incorporating many options for community activities and parent support.' },
];

const whoIsItFor = [
  'Children moving out of the Elementary Montessori Environment',
  'Parents looking beyond traditional schooling for their children',
  'Parents looking for alternative education for their children',
  'Parents wanting to homeschool but need resources and support',
  'Children who want to take up secondary exams (class X) as independent learners',
];

const whatIsOffered = [
  'A four-year program to support adolescent independent learners.',
  'Three years of foundational support (grades 6, 7, and 8).',
  'One year of support to prepare for NIOS secondary examinations (Class X).',
  'Coverage of both academic and co-curricular areas.',
  'Individualized counseling and academic goal setting.',
  'A prepared learning environment to meet developmental and social needs.',
  'Comprehensive learning resources and portfolio building.',
  'Exploration of various life skills through a Hybrid Erdkinder model.',
];

const SailProgramPage = () => {
  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <div className="relative bg-purple-800 text-white py-24 md:py-32 text-center">
        <Image
          src="/images/programs/sail/SAIL 2.JPG"
          alt="SAIL Program students"
          fill
          className="object-cover opacity-20"
          priority
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            SAIL Program
          </h1>
          <p className="mt-2 text-2xl md:text-3xl font-semibold text-purple-100">
            Supporting Adolescent Independent Learners
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-20 md:space-y-28">
        {/* What Next Section */}
        <section className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">What Comes After Elementary?</h2>
          <div className="prose lg:prose-lg max-w-none text-gray-700 leading-relaxed text-justify space-y-4">
            <p>
              Parents who appreciate the results of Montessori for their children in the lower classes often look for the same respectful, child-centered environment as they get older. While Montessori-educated children transition well to conventional schools, it’s natural to wonder how their unique learning journey could be extended.
            </p>
            <p>
              To support parents looking for an extended Montessori approach or alternatives to traditional schooling, Vrithi offers the SAIL program.
            </p>
          </div>
        </section>

        {/* Why Alternative Schooling Section */}
        <section>
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">The Need for an Alternative</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyAlternative.map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300 flex items-start space-x-4">
                <div className="flex-shrink-0 bg-purple-100 p-3 rounded-full mt-1">
                  <item.icon className="w-6 h-6 text-purple-700" />
                </div>
                <p className="text-gray-700">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Salient Features Section */}
        <section>
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Salient Features of the SAIL Program</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {salientFeatures.map((feature, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md text-center">
                <div className="flex justify-center mb-4">
                  <div className="bg-purple-100 p-4 rounded-full">
                    <feature.icon className="w-8 h-8 text-purple-700" />
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Unique Aspects Section */}
        <section className="bg-white p-8 md:p-12 rounded-2xl shadow-lg overflow-hidden">
          <div className="flex flex-col md:flex-row items-center gap-10 md:gap-12">
            <div className="md:w-1/2">
              <Image
                src="/images/programs/sail/SAIL 1.JPG"
                alt="Unique aspects of the SAIL program"
                className="w-full h-auto rounded-lg shadow-md object-cover aspect-[4/3] transition-transform duration-500 hover:scale-105"
                width={600}
                height={450}
              />
            </div>
            <div className="md:w-1/2">
              <h3 className="text-3xl font-bold text-gray-800 mb-4">A Unique Approach to Learning</h3>
              <div className="prose max-w-none text-gray-700 leading-relaxed text-justify space-y-4">
                <p>The program is centered on short, manageable work cycles, each consisting of introduction, association with materials, and recall of learned concepts.</p>
                <p>Academic studies are individualized or done in small groups and are related to real-life experiences. Long-term projects involving extensive research and action are undertaken by the children, who are guided to apply for NIOS examinations as independent candidates.</p>
                <p>Rather than attempting to cover all bases, we ensure children know how to learn, empowering them to fill educational gaps by locating the information they need.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Who It's For & What We Offer Section */}
        <section>
          <div className="grid md:grid-cols-2 gap-10 items-start">
            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="flex items-center mb-4">
                <UserCheck className="w-10 h-10 text-purple-600 mr-4" />
                <h3 className="text-2xl font-bold text-gray-800">Who Is It For?</h3>
              </div>
              <ul className="space-y-3 text-gray-700 list-disc list-inside">
                {whoIsItFor.map((item, index) => <li key={index}>{item}</li>)}
              </ul>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="flex items-center mb-4">
                <Package className="w-10 h-10 text-purple-600 mr-4" />
                <h3 className="text-2xl font-bold text-gray-800">What We Offer</h3>
              </div>
              <ul className="space-y-3 text-gray-700 list-disc list-inside">
                {whatIsOffered.map((item, index) => <li key={index}>{item}</li>)}
              </ul>
            </div>
          </div>
        </section>

        {/* Call to Action Section */}
        <section className="bg-gradient-to-r from-purple-700 to-indigo-700 text-white py-16 md:py-20 px-8 rounded-2xl text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">Continue the Montessori Journey</h2>
          <p className="text-lg text-purple-100 max-w-2xl mx-auto mb-8">
            Discover how the SAIL program can empower your adolescent learner to thrive academically and personally.
          </p>
          <a
            href="/admission"
            className="inline-block bg-white text-purple-800 py-3 px-10 rounded-full font-bold text-lg hover:bg-purple-50 transform hover:scale-105 transition-all duration-300 shadow-lg"
          >
            Learn About Admissions
          </a>
        </section>
      </div>
    </div>
  );
};

export default SailProgramPage;
