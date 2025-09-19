'use client';

import Image from "next/image";
import { testimonials } from "./Constants/TestimonialsContent";
import VideoGrid from "../components/HomeVideo";

const Testimonial = () => {
  return (
    <section className="bg-gray-100 py-10">
      <div className="max-w-screen-xl mx-auto px-6 text-center">
        {/* Testimonials */}
        <h2 className="text-4xl font-semibold text-gray-800 mb-8">Voices of Vrithi</h2>
        <h3 className="text-3xl font-semibold text-gray-800 mb-8">Parent&apos;s Voices</h3>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-16">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-lg hover:shadow-2xl transition-shadow duration-300">
              <div className="flex items-center justify-center mb-4">
                <Image
                  src={testimonial.image}
                  alt={`Testimonial from ${testimonial.name}`}
                  className="w-20 h-20 rounded-full object-cover"
                  width={300}
                  height={500}
                />
              </div>
              <p className="text-md text-gray-700 italic mb-4">{testimonial.text}</p>
              <p className="font-semibold text-gray-800">{testimonial.name}</p>
            </div>
          ))}
        </div>

        {/* Children's Voices Section */}
        <h3 className="text-3xl font-semibold text-gray-800 mb-8">Children&apos;s Voices</h3>
        <VideoGrid />
      </div>
    </section>
  );
};

export default Testimonial;
