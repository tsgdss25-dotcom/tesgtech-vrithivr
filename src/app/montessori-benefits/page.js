import React from 'react';
import {
  Heart,
  Brain,
  HandHeart,
  Languages,
  TrendingUp,
  Sparkles,
  MousePointerClick,
  Users,
  Leaf,
  Wind,
  Award,
  Quote,
} from 'lucide-react';

export default function MontessoriBenefits() {
  const benefits = [
    { icon: Heart, text: 'Respects the unique nature of children and adolescents' },
    { icon: Brain, text: 'Understands how children think and process information' },
    { icon: HandHeart, text: 'Fosters coordination between the hand and the mind' },
    { icon: Languages, text: 'Supports natural development of language and mathematical skills' },
    { icon: TrendingUp, text: 'Adapts to how a child’s needs change over time' },
    { icon: Sparkles, text: 'Nurtures the natural curiosity to learn and explore' },
    { icon: MousePointerClick, text: 'Shows how choices influence concentration and focus' },
    { icon: Users, text: 'Encourages positive social interaction and community' },
    { icon: Leaf, text: 'Follows nature’s internal stages of growth' },
    { icon: Wind, text: 'Unleashes human potential through freedom and creativity' },
    { icon: Award, text: 'Creates never-ending joy through purposeful work' },
  ];

  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <div className="bg-purple-50 text-center py-20 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-extrabold text-purple-800 tracking-tight">
            Why Montessori Methodology?
          </h1>
          <p className="mt-4 text-lg md:text-xl text-gray-600">
            An approach designed with deep intention, supporting the natural development of every child.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
        {/* Introduction Section */}
        <section>
          <div className="prose prose-lg max-w-4xl mx-auto text-gray-700 leading-relaxed text-center">
            <p>
              This methodology supports the natural development to unfold towards a mature and loving human being, thereby living in harmony with the environment. It has been designed with deep intentions keeping in mind the following aspects of child development:
            </p>
          </div>
        </section>

        {/* Benefits Grid Section */}
        <section>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300 flex items-start space-x-4">
                <div className="flex-shrink-0 bg-purple-100 p-3 rounded-full">
                  <benefit.icon className="w-6 h-6 text-purple-700" />
                </div>
                <div>
                  <p className="text-gray-700 font-medium">{benefit.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Concluding Quote Section */}
        <section>
          <div className="max-w-4xl mx-auto text-center">
            <Quote className="w-12 h-12 text-purple-300 mx-auto mb-4" />
            <blockquote className="text-2xl font-medium text-gray-700 italic">
              “The greatest sign of success for a teacher... is to be able to say, The children are now working as if I did not exist.”
            </blockquote>
            <p className="mt-4 text-gray-500 font-semibold">- Maria Montessori</p>
          </div>
        </section>
      </div>
    </div>
  );
}
