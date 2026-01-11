
import React from 'react';
import { Accessibility as AccessibilityIcon, ParkingCircle, DoorOpen, Users, CreditCard, Smile } from 'lucide-react';

const Accessibility: React.FC = () => {
  const facilities = [
    {
      title: "Wheelchair Accessible Car Park",
      description: "Dedicated wide parking spaces close to the main entrance for easy access.",
      icon: <ParkingCircle className="text-olive" size={40} />
    },
    {
      title: "Accessible Entrance",
      description: "Step-free wide doorways ensuring effortless entry for all guests.",
      icon: <DoorOpen className="text-olive" size={40} />
    },
    {
      title: "Accessible Toilets",
      description: "Fully equipped, spacious restroom facilities designed for accessibility.",
      icon: <AccessibilityIcon className="text-olive" size={40} />
    },
    {
      title: "Children Friendly",
      description: "Safe and welcoming environment, perfect for kids' birthday parties and family events.",
      icon: <Smile className="text-olive" size={40} />
    },
    {
      title: "Multiple Payment Options",
      description: "We accept all major credit and debit cards for your convenience.",
      icon: <CreditCard className="text-olive" size={40} />
    },
    {
      title: "Ample Capacity",
      description: "Spacious halls that can comfortably accommodate large crowds with social distancing if needed.",
      icon: <Users className="text-olive" size={40} />
    }
  ];

  return (
    <div className="fade-in bg-ivory pb-20">
      {/* Header with Image Background - Synchronized Luxury Style */}
      <div className="relative py-20 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1526781100743-007e0dc2b474?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fHdlZGRpbmclMjBiYWNrZ3JvdW5kfGVufDB8fDB8fHww" 
            alt="Accessibility & Facilities Background" 
            className="w-full h-full object-cover brightness-[0.35]"
          />
        </div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-ivory mb-4 drop-shadow-2xl">Accessibility & Facilities</h1>
          <p className="inline-block bg-gradient-to-r from-[#BF953F] via-[#FCF6BA] to-[#B38728] bg-clip-text text-transparent uppercase tracking-[0.4em] font-black text-xs md:text-sm drop-shadow-lg">
            An Inclusive Venue for Everyone
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-serif font-bold text-charcoal mb-4">Our Commitment to Comfort</h2>
          <p className="text-charcoal/70">
            At Mihirna Banquet Hall, we believe every guest should experience the same level of comfort and elegance. We have invested in modern infrastructure to ensure our venue is fully accessible.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {facilities.map((item, idx) => (
            <div key={idx} className="bg-white p-10 rounded-3xl border border-lightGrey shadow-sm flex flex-col items-center text-center group hover:border-olive/30 transition-all">
              <div className="mb-6 bg-olive/10 p-6 rounded-2xl group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <h3 className="text-xl font-serif font-bold mb-4 text-charcoal">{item.title}</h3>
              <p className="text-charcoal/70 text-sm leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 bg-champagne p-8 md:p-16 rounded-[40px] flex flex-col md:flex-row items-center gap-12">
           <div className="md:w-1/2">
             <img 
              src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=1200" 
              alt="Spacious and Accessible Banquet Hall Interior" 
              className="rounded-3xl shadow-xl w-full h-auto object-cover aspect-video"
             />
           </div>
           <div className="md:w-1/2">
             <h3 className="text-2xl font-serif font-bold mb-4">On-Site Assistance</h3>
             <p className="text-charcoal/70 mb-6">
               Our staff is trained to provide assistance to guests with special needs. From helping with wheelchair navigation to ensuring comfortable seating arrangements, we are here to help.
             </p>
             <button className="bg-olive text-white px-8 py-3 rounded-full font-bold hover:bg-olive/90 transition-all">
               Contact Accessibility Lead
             </button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Accessibility;
