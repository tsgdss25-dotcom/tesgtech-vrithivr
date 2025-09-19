import ServiceCard from './ServiceCard';
import { services } from './Constants/ServicesContent';

const Services = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-screen-xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-semibold text-gray-800 mb-8">Explore Our Educational Services</h2>
        
        {/* Grid layout for services */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 w-full">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
