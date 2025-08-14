import React from 'react';
import { Star, MapPin } from 'lucide-react';

const Destinations: React.FC = () => {
  const destinations = [
    {
      name: "Bali, Indonesia",
      image: "https://images.pexels.com/photos/2166559/pexels-photo-2166559.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      rating: 4.9,
      price: "$1,200",
      description: "Digital nomad paradise with stunning beaches and vibrant culture"
    },
    {
      name: "Lisbon, Portugal",
      image: "https://images.pexels.com/photos/2404843/pexels-photo-2404843.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      rating: 4.8,
      price: "$1,500",
      description: "Historic charm meets modern innovation in Europe's hottest destination"
    },
    {
      name: "Costa Rica",
      image: "https://images.pexels.com/photos/1591373/pexels-photo-1591373.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      rating: 4.7,
      price: "$1,100",
      description: "Adventure awaits in this biodiverse wonderland"
    },
    {
      name: "Tokyo, Japan",
      image: "https://images.pexels.com/photos/2187605/pexels-photo-2187605.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      rating: 4.9,
      price: "$1,800",
      description: "Experience the perfect blend of tradition and cutting-edge technology"
    },
    {
      name: "Tulum, Mexico",
      image: "https://images.pexels.com/photos/1287460/pexels-photo-1287460.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      rating: 4.6,
      price: "$900",
      description: "Ancient ruins meet bohemian beach vibes"
    },
    {
      name: "Cape Town, South Africa",
      image: "https://images.pexels.com/photos/259447/pexels-photo-259447.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      rating: 4.8,
      price: "$1,000",
      description: "Breathtaking landscapes and rich cultural heritage"
    }
  ];

  return (
    <section id="destinations" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Featured Destinations
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Discover handpicked destinations perfect for digital nomads and adventure seekers
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((destination, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group"
            >
              <div className="relative overflow-hidden">
                <img 
                  src={destination.image}
                  alt={destination.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center space-x-1">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span className="text-sm font-medium text-gray-900">{destination.rating}</span>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold text-gray-900 flex items-center space-x-2">
                    <MapPin className="h-5 w-5 text-orange-500" />
                    <span>{destination.name}</span>
                  </h3>
                  <span className="text-2xl font-bold text-blue-700">{destination.price}</span>
                </div>
                
                <p className="text-gray-600 mb-4">
                  {destination.description}
                </p>
                
                <button className="w-full bg-gradient-to-r from-blue-700 to-blue-800 text-white py-3 rounded-xl font-semibold hover:from-blue-800 hover:to-blue-900 transition-all duration-300 transform hover:scale-[1.02]">
                  Explore Destination
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Destinations;