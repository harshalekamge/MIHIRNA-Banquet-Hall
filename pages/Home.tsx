
import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Users, Heart, Star, ChevronRight, Phone, MapPin } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="fade-in">
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://plus.unsplash.com/premium_photo-1674027290746-a54ed7de32b5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8d2VkZGluZyUyMGhhbGx8ZW58MHx8MHx8fDA%3D" 
            alt="Mihirna Banquet Hall Grand Wedding Decor" 
            className="w-full h-full object-cover brightness-50"
          />
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <h4 className="text-gold font-semibold uppercase tracking-widest mb-4 drop-shadow-lg">Where Memories Begin</h4>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-ivory font-bold mb-6 leading-tight drop-shadow-md">
            The Ultimate Venue For Your <span className="text-gold">Grand Celebration</span>
          </h1>
          <p className="text-lg md:text-xl text-ivory/90 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            From elegant weddings to professional corporate events, Mihirna Banquet Hall in Weliweriya provides the perfect backdrop for life's most precious moments.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/contact" className="w-full sm:w-auto bg-gold hover:bg-goldDark text-white px-8 py-4 rounded-full font-bold transition-all transform hover:scale-105 shadow-xl flex items-center justify-center gap-2">
              <Calendar size={20} />
              Book Your Date
            </Link>
            <a href="tel:0337212062" className="w-full sm:w-auto bg-ivory/10 hover:bg-ivory/20 backdrop-blur-md border border-ivory/30 text-ivory px-8 py-4 rounded-full font-bold transition-all flex items-center justify-center gap-2">
              <Phone size={20} />
              Call Us Now
            </a>
          </div>
        </div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
           <div className="w-1 h-12 rounded-full bg-ivory/30 flex justify-center">
             <div className="w-1 h-4 bg-gold rounded-full"></div>
           </div>
        </div>
      </section>

      {/* Highlights / Features */}
      <section className="py-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-8 border border-lightGrey rounded-2xl hover:border-gold/30 hover:shadow-lg transition-all bg-white group">
              <div className="w-16 h-16 bg-champagne rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-gold transition-colors">
                <Heart className="text-gold group-hover:text-white" size={32} />
              </div>
              <h3 className="text-xl font-serif font-bold mb-4">Dream Weddings</h3>
              <p className="text-charcoal/70 text-sm">Elegant decor and professional planning for a celebration that reflects your unique love story.</p>
            </div>
            <div className="p-8 border border-lightGrey rounded-2xl hover:border-gold/30 hover:shadow-lg transition-all bg-white group">
              <div className="w-16 h-16 bg-champagne rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-gold transition-colors">
                <Users className="text-gold group-hover:text-white" size={32} />
              </div>
              <h3 className="text-xl font-serif font-bold mb-4">Family Functions</h3>
              <p className="text-charcoal/70 text-sm">Whether it's a birthday or homecoming, we create a warm atmosphere for family gatherings.</p>
            </div>
            <div className="p-8 border border-lightGrey rounded-2xl hover:border-gold/30 hover:shadow-lg transition-all bg-white group">
              <div className="w-16 h-16 bg-champagne rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-gold transition-colors">
                <Star className="text-gold group-hover:text-white" size={32} />
              </div>
              <h3 className="text-xl font-serif font-bold mb-4">Corporate Events</h3>
              <p className="text-charcoal/70 text-sm">Professional services and state-of-the-art facilities for seminars, galas, and office parties.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Brief Section */}
      <section className="py-24 bg-champagne relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="w-full md:w-1/2">
              <div className="relative">
                <img 
                  src="https://plus.unsplash.com/premium_photo-1673626578328-d72e1e75202b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fHdlZGRpbmclMjBoYWxsfGVufDB8fDB8fHww" 
                  alt="Elegant Banquet Service Table Setup" 
                  className="rounded-2xl shadow-2xl relative z-10 object-cover w-full h-[400px]"
                />
                <div className="absolute -top-6 -left-6 w-full h-full border-2 border-gold rounded-2xl z-0"></div>
              </div>
            </div>
            <div className="w-full md:w-1/2">
              <h4 className="text-gold font-bold uppercase tracking-wider mb-2">Our Offerings</h4>
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6 text-charcoal">Exceptional Services for Unforgettable Events</h2>
              <p className="text-charcoal/70 mb-8 leading-relaxed">
                Mihirna Banquet Hall offers a comprehensive suite of services tailored to your needs. From exquisite dine-in options to seamless takeaway services, we ensure every guest leaves satisfied.
              </p>
              <ul className="space-y-4 mb-8">
                {['Premium Wedding Hosting', 'Kids Birthday Parties (Family Friendly)', 'Corporate Meetings & Galas', 'Dine-in & On-site Services'].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-charcoal/80 font-medium">
                    <ChevronRight size={18} className="text-gold" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/services" className="inline-flex items-center gap-2 text-gold font-bold hover:text-goldDark group">
                Explore All Services
                <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Bar */}
      <section className="bg-maroon py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <h3 className="text-2xl font-serif font-bold text-ivory mb-2">Ready to plan your next event?</h3>
            <p className="text-ivory/80">Get a custom quote or visit our venue today.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="bg-gold hover:bg-goldDark text-white px-8 py-3 rounded-md font-bold transition-all shadow-lg">
              GET IN TOUCH
            </Link>
            <a 
              href="https://www.google.com/maps/dir/?api=1&destination=Mihirna+Banquet+Hall+Weliweriya" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-ivory/10 hover:bg-ivory/20 border border-ivory/30 text-ivory px-8 py-3 rounded-md font-bold transition-all flex items-center gap-2"
            >
              <MapPin size={18} />
              GET DIRECTIONS
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
