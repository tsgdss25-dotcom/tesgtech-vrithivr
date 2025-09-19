"use client";
import React from "react";
import {
  Heart,
  Lightbulb,
  Puzzle,
  Smile,
  CheckCircle,
  BookOpen,
  Award,
  GraduationCap,
  Star,
} from 'lucide-react';

const MontessoriCareer = () => {
  const traits = [
    { icon: Lightbulb, text: 'You are an active and curious learner.' },
    { icon: Puzzle, text: 'You are creative and enjoy problem-solving.' },
    { icon: Heart, text: 'You are compassionate and patient.' },
    { icon: Smile, text: 'You have a passion for helping children learn.' },
    { icon: CheckCircle, text: 'You respect each child’s unique learning needs.' },
    { icon: BookOpen, text: 'You have the ability to observe without judgment.' },
    { icon: Star, text: 'You believe in the Montessori educational philosophy.' },
    { icon: Award, text: 'You are committed to the responsibilities you take on.' },
  ];

  const certifications = [
    'Infant & Toddler (0 – 3 years)',
    'Early Childhood (2.5 – 6 years)',
    'Elementary (6 – 12 years)',
    'Erdkinder (ages 12-15 and 15-18 years)',
  ];

  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <div className="bg-green-50 text-center py-20 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-extrabold text-green-800 tracking-tight">
            A Fulfilling Career in Montessori
          </h1>
          <p className="mt-4 text-lg md:text-xl text-gray-600">
            Choosing a career as a Montessori teacher offers more than just a job; it’s a rewarding journey that leads to personal and professional growth.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
        {/* Why Choose Section */}
        <section>
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">Why Choose Montessori Teaching?</h2>
          <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-md text-gray-700 text-lg leading-relaxed text-justify space-y-4">
            <p>
              Montessori education is distinct in its approach and methodology. The calm, peaceful nature of the prepared Montessori classroom creates a sense of wellbeing you won’t often find in traditional work environments. It’s a place where both teachers and students can grow.
            </p>
            <p>
              As a Montessori teacher, you will be facilitating independent learning in multi-age classrooms, allowing children to explore, discover, and learn at their own pace. It’s not about teaching the same lesson to every child, but about helping each child learn in a way that suits them best.
            </p>
          </div>
        </section>

        {/* Traits Section */}
        <section>
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Are You a Good Fit?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {traits.map((trait, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300 text-center">
                <div className="flex justify-center mb-4">
                  <div className="bg-green-100 p-4 rounded-full">
                    <trait.icon className="w-8 h-8 text-green-700" />
                  </div>
                </div>
                <p className="text-gray-700">{trait.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Path to Certification Section */}
        <section>
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Your Path to Becoming a Montessori Teacher</h2>
          <div className="grid md:grid-cols-2 gap-10">
            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="flex items-center mb-4">
                <GraduationCap className="w-10 h-10 text-green-600 mr-4" />
                <h3 className="text-2xl font-bold text-gray-800">Eligibility & Requirements</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                To become a Montessori teacher, you must complete an accredited Montessori training program. Many of these programs require a bachelor’s degree for enrollment. The degree doesn’t have to be in education, but the program requires deep personal reflection and commitment.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="flex items-center mb-4">
                <Award className="w-10 h-10 text-green-600 mr-4" />
                <h3 className="text-2xl font-bold text-gray-800">Montessori Certification</h3>
              </div>
              <p className="text-gray-700 leading-relaxed mb-4">
                Montessori Certification can be obtained from renowned organizations like AMI, AMS, and IMTC. At a Montessori training center, you can specialize in different areas based on age groups:
              </p>
              <ul className="space-y-2 text-gray-700 list-disc list-inside">
                {certifications.map((cert, index) => (
                  <li key={index}>{cert}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="bg-gradient-to-r from-green-700 to-teal-700 text-white py-16 px-8 rounded-2xl text-center">
          <h2 className="text-3xl font-extrabold mb-4">Ready to Embark on a Rewarding Journey?</h2>
          <p className="text-lg text-green-100 max-w-2xl mx-auto mb-8">
            If you have a passion for education and are ready to make a difference, Montessori education might be the perfect career path for you.
          </p>
          <a
            href="/contact"
            className="inline-block bg-white text-green-800 py-3 px-10 rounded-full font-bold text-lg hover:bg-green-50 transform hover:scale-105 transition-all duration-300 shadow-lg"
          >
            Contact Us to Learn More
          </a>
        </section>
      </div>
    </div>
  );
};

export default MontessoriCareer;
