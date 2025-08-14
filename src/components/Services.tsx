import React from 'react';
import { MapPin, Calendar, Users, Compass, Plane, Camera } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      icon: <MapPin className="h-8 w-8" />,
      title: "Custom Itineraries",
      description: "Personalized travel plans tailored to your nomadic lifestyle and preferences"
    },
    {
      icon: <Calendar className="h-8 w-8" />,
      title: "Trip Planning",
      description: "Complete trip organization from accommodation to activities and transportation"
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Community Access",
      description: "Connect with like-minded nomads and join exclusive travel communities"
    },
    {
      icon: <Compass className="h-8 w-8" />,
      title: "Local Guidance",
      description: "Expert local insights and hidden gems in every destination"
    },
    {
      icon: <Plane className="h-8 w-8" />,
      title: "Flight Booking",
      description: "Best deals on flights and travel arrangements worldwide"
    },
    {
      icon: <Camera className="h-8 w-8" />,
      title: "Photo Tours",
      description: "Capture stunning memories with professional photography experiences"
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Everything you need to embrace the nomadic lifestyle and explore the world with confidence
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group"
            >
              <div className="text-blue-700 mb-6 group-hover:text-orange-500 transition-colors duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;