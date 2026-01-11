
import React from 'react';
import { Heart, Cake, Briefcase, Coffee, ChevronRight } from 'lucide-react';

const ServicesPage: React.FC = () => {
  const services = [
    {
      title: "Elegant Weddings",
      description: "From traditional Poruwa ceremonies to modern receptions, we provide a grand stage for your love story. Our hall features exquisite lighting and sound systems to set the perfect mood.",
      icon: <Heart className="text-gold" />,
      image: "https://images.unsplash.com/photo-1689181273522-200c36e8c864?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
      title: "Birthday Parties",
      description: "Known as one of the best kid-friendly venues in Weliweriya, we offer ample space for decorations, magic shows, and entertainment. Perfect for creating childhood memories.",
      icon: <Cake className="text-gold" />,
      image: "https://plus.unsplash.com/premium_photo-1691688119244-95c38cd4172d?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
      title: "Corporate Functions",
      description: "Impress your clients and motivate your team in a professional environment. Suitable for annual general meetings, product launches, and gala dinners.",
      icon: <Briefcase className="text-gold" />,
      image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&q=80&w=1200"
    },
    {
      title: "Dine-in & Takeaway",
      description: "Enjoy our gourmet local and international cuisine in our stylish dining area or order your favorite meals to take home. We offer high-quality catering services.",
      icon: <Coffee className="text-gold" />,
      image: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80&w=1200"
    }
  ];

  return (
    <div className="fade-in bg-ivory pb-20">
      {/* Header with Image Background - Synchronized Luxury Style */}
      <div className="relative py-20 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://plus.unsplash.com/premium_photo-1674235768716-7b9469782103?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzN8fHdlZGRpbmclMjBiYWNrZ3JvdW5kfGVufDB8fDB8fHww" 
            alt="Our Services Background" 
            className="w-full h-full object-cover brightness-[0.35]"
          />
        </div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-ivory mb-4 drop-shadow-2xl">Our Services</h1>
          <p className="inline-block bg-gradient-to-r from-[#BF953F] via-[#FCF6BA] to-[#B38728] bg-clip-text text-transparent uppercase tracking-[0.4em] font-black text-xs md:text-sm drop-shadow-lg">
            Excellence in Every Detail
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {services.map((service, index) => (
            <div key={index} className="flex flex-col bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all group">
              <div className="h-64 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
              </div>
              <div className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-champagne p-2 rounded-lg">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-charcoal">{service.title}</h3>
                </div>
                <p className="text-charcoal/70 leading-relaxed mb-6">
                  {service.description}
                </p>
                <div className="pt-6 border-t border-lightGrey flex justify-between items-center">
                  <span className="text-xs uppercase tracking-widest font-bold text-gold">Premium Service</span>
                  <button className="text-charcoal font-bold hover:text-gold transition-colors flex items-center gap-2">
                    Inquire Now <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
