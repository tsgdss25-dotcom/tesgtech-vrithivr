import Image from "next/image";


const EventCard = ({ event }) => {
    return (
      <div className="bg-white shadow-lg rounded-lg overflow-hidden transition-transform transform hover:scale-105">
        {/* Event Image */}
        <Image
          src={event.image}
          alt={event.title}
          className="w-full h-48 object-cover"
          width={300}   // specify the width
          height={500}  // specify the height
        />
        <div className="p-6">
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">{event.title}</h3>
          <p className="text-gray-600 mb-4">{event.description}</p>
          <p className="text-gray-500 text-sm">Event Date: {event.date}</p>
        </div>
      </div>
    );
  };
  
  export default EventCard;
  