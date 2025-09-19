import Carousel from './components/Banner.js';
import Testimonial from './components/Testimonial.js';
import Services from './components/Services.js';
import NewsSection from './components/NewsSection.js';
import EventSection from './components/EventSection.js';

export default function Home() {
  return (
    <div>
      <Carousel />
      <Testimonial />
      <Services />
      <NewsSection />
      <EventSection />
    </div>
  );
}
