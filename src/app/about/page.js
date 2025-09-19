'use client';
import {
  Building2,
  ToyBrick,
  Users,
  HeartHandshake,
  ShieldCheck,
  Palette,
  Plane,
  BedDouble,
  Home,
  Presentation,
  Mic,
  Trophy,
  Eye,
  Lightbulb,
  PartyPopper,
} from 'lucide-react';

const AboutUs = () => {
  const facilities = [
    {
      icon: Building2,
      title: 'Spacious Montessori Environments',
      description: 'Vrithi Montessori School is located in an open and calm locality, with two spacious and fully equipped Montessori Environments.',
    },
    {
      icon: ToyBrick,
      title: 'Play Area & Physical Education',
      description: 'The school has an adequate play area inside the campus, and Physical Education classes are conducted within the premises.',
    },
    {
      icon: Users,
      title: 'Trained Faculty',
      description: 'The school has one Primary Environment, one Elementary Environment, and a SAIL program, all managed by a team of professional, trained teachers.',
    },
    {
      icon: HeartHandshake,
      title: 'Life Skill Activities',
      description: 'Life skill activities like gardening, care of animals, cooking, sewing, and art & craft are incorporated naturally into the curriculum.',
    },
    {
      icon: ShieldCheck,
      title: 'Safety Measures',
      description: 'All aspects of safety have been carefully considered, with the entire campus (both outdoor and indoor) under CCTV surveillance.',
    },
  ];

  const ourWork = [
    {
      icon: Palette,
      title: 'Cultural Activities',
      description: 'Professionals conduct classes for all age groups in Physical Education, South Indian Folk Dance, Rhythm and Movement, Theatre skills, and Silambam (for children above 7 years).',
    },
    {
      icon: Plane,
      title: 'Field Trips',
      description: 'Regular field trips are conducted for children of all ages to explore and learn from the world around them.',
    },
    {
      icon: BedDouble,
      title: 'Overnight Stay Trips',
      description: 'Once a year, adventurous and historical overnight trips are organized for children above 10 years.',
    },
    {
      icon: Home,
      title: 'House Visits',
      description: 'House visits are organized for Primary children to connect with their learning in a more personalized way.',
    },
    {
      icon: Presentation,
      title: 'Parent Orientation',
      description: 'Regular Parent Orientation Programs are organized to foster a strong community and provide insights into the Montessori Methodology.',
    },
    {
      icon: Mic,
      title: 'Guest Lectures',
      description: 'Guest lectures are organized for Elementary and SAIL group to enhance their learning experience.',
    },
    {
      icon: Trophy,
      title: 'Annual Sports Meet & Concert',
      description: 'The Annual Sports Meet and Annual Concert are conducted every year, showcasing the talents and skills of our students.',
    },
    {
      icon: Eye,
      title: 'Primary Environment Observation',
      description: 'The Primary Environment Observation for parents is scheduled once a year, allowing them to witness their childs growth.',
    },
    {
      icon: Lightbulb,
      title: 'Project Day',
      description: 'Project day is conducted for Elementary and SAIL children once a year, where they showcase their learning projects.',
    },
    {
      icon: PartyPopper,
      title: 'Festival Celebrations',
      description: 'All festivals are celebrated with undivided interest, bringing the community together and enriching the cultural experience.',
    },
  ];

  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <div className="relative bg-red-800 text-white py-20 md:py-28 text-center">
        <div className="absolute inset-0 bg-black opacity-30"></div>
        <div className="relative z-10">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">About Vrithi</h1>
          <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto text-red-100">
            Discover our story, our values, and the dedicated team behind our unique Montessori experience.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
        {/* Our Story Section */}
        <section>
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">Our Story</h2>
          <p className="text-center text-gray-600 mb-10 max-w-3xl mx-auto">The journey of a thousand miles begins with a single step.</p>
          <div className="bg-white p-8 rounded-xl shadow-md space-y-6 text-gray-700 text-lg leading-relaxed text-justify">
            <p>
              Vrithi was a brain child of Rohini and Vaissnavi. It was established on 06 April 2017 in
              Pallikaranai with one Primary Environment. As we progressed owing to the need of the hour
              we opened our Elementary Environment. As we required a bigger space to expand we moved
              to Nanmangalam in the year 2020. The facility at Nanmangalam became operational in the
              year 2021 partially after the relaxation of lockdown due to the pandemic – COVID 19.
            </p>
            <p>
              Our energy always stayed up and bounced back to full fledge operations in 2022. On request
              of our then elementary graduates we launched the SAIL Program to support them
              intellectually until they completed Class X through NIOS.
            </p>
            <p>
              Our enthusiastic parent community has always volunteered to pull through difficult times
              and support each other naturally as a society! And this why we have grown over years in
              providing affordable Montessori Methodology, though we are small in numbers.
            </p>
          </div>
        </section>

        {/* Facilities Section */}
        <section>
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Our Facilities</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {facilities.map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300 flex items-start space-x-4">
                <div className="flex-shrink-0 bg-red-100 p-3 rounded-full">
                  <item.icon className="w-6 h-6 text-red-700" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-1">{item.title}</h4>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Our Work Section */}
        <section>
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Our Work</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {ourWork.map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300 flex items-start space-x-4">
                <div className="flex-shrink-0 bg-sky-100 p-3 rounded-full">
                  <item.icon className="w-6 h-6 text-sky-700" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-1">{item.title}</h4>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Our Team Section */}
        <section>
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">Our Team</h2>
          <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-md">
            <p className="text-gray-700 text-lg leading-relaxed text-center">
              Our well-trained professionals from reputed training centres are here to impart their knowledge and walk along with the child in every stage of their development.
            </p>
          </div>
        </section>

        {/* Call to Action */}
        <section className="bg-gradient-to-r from-red-700 to-rose-700 text-white py-16 px-8 rounded-2xl text-center">
          <h2 className="text-3xl font-extrabold mb-4">Join Us in Our Mission!</h2>
          <p className="text-lg text-red-100 max-w-2xl mx-auto mb-8">
            We are always looking for passionate individuals to join our team and make a difference.
          </p>
          <a
            href="/contact"
            className="inline-block bg-white text-red-800 py-3 px-10 rounded-full font-bold text-lg hover:bg-red-50 transform hover:scale-105 transition-all duration-300 shadow-lg"
          >
            Contact Us
          </a>
        </section>
      </div>
    </div>
  );
};

export default AboutUs;
