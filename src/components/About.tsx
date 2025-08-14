import React from 'react';
import { Users, Award, Globe, Heart } from 'lucide-react';

const About: React.FC = () => {
  const stats = [
    {
      icon: <Users className="h-12 w-12" />,
      number: "5,000+",
      label: "Happy Travelers",
      color: "text-blue-700"
    },
    {
      icon: <Globe className="h-12 w-12" />,
      number: "150+",
      label: "Destinations",
      color: "text-orange-500"
    },
    {
      icon: <Award className="h-12 w-12" />,
      number: "10+",
      label: "Years Experience",
      color: "text-green-600"
    },
    {
      icon: <Heart className="h-12 w-12" />,
      number: "99%",
      label: "Satisfaction Rate",
      color: "text-red-500"
    }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-blue-700 to-blue-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.1"%3E%3Ccircle cx="30" cy="30" r="2"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")'
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              About Escape Nomade
            </h2>
            <p className="text-lg md:text-xl text-blue-100 mb-8 leading-relaxed">
              We're passionate about helping adventurous souls break free from the conventional and embrace a life of freedom, exploration, and meaningful experiences.
            </p>
            <p className="text-lg text-blue-100 mb-8 leading-relaxed">
              Since 2014, we've been curating extraordinary travel experiences for digital nomads, remote workers, and adventure seekers who want to live life on their own terms. Our expert team has traveled to every corner of the globe to bring you authentic, transformative journeys.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full font-semibold transition-colors duration-200">
                Learn More
              </button>
              <button className="border-2 border-white/30 hover:bg-white/10 text-white px-8 py-4 rounded-full font-semibold transition-colors duration-200">
                Our Story
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className={`${stat.color} mb-4 flex justify-center`}>
                  {stat.icon}
                </div>
                <div className="text-3xl md:text-4xl font-bold mb-2">
                  {stat.number}
                </div>
                <div className="text-blue-200 text-lg">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;