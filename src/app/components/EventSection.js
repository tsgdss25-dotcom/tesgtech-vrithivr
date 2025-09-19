import EventCard from './EventCard';
import { eventsData } from './Constants/EventContent';
import { CalendarClock } from 'lucide-react';

const EventSection = () => {
  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-semibold text-gray-800 mb-8 md:mb-12">
          Upcoming Events
        </h2>

        {eventsData && eventsData.length > 0 ? (
          // Grid layout for events
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {eventsData.map((event, index) => (
              <EventCard key={index} event={event} />
            ))}
          </div>
        ) : (
          // "Stay Tuned" message for when there are no events
          <div className="bg-rose-50 border-l-4 border-rose-500 text-rose-800 p-8 rounded-r-lg max-w-3xl mx-auto text-left flex items-start space-x-6">
            <CalendarClock className="w-12 h-12 text-rose-500 flex-shrink-0 mt-1" aria-hidden="true" />
            <div>
              <h3 className="text-2xl font-semibold mb-2">Stay Tuned for Exciting Events!</h3>
              <p className="text-rose-700">
                We&apos;re currently planning our next series of workshops, celebrations, and community gatherings. 
                Check back soon for updates—you won&apos;t want to miss what we have in store!
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default EventSection;
