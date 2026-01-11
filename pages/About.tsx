
import React from 'react';
import { Award, Target, Heart, ShieldCheck } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="fade-in bg-ivory">
      {/* Header with Image Background - Synchronized Luxury Style */}
      <div className="relative py-20 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1551468307-8c1e3c78013c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fHdlZGRpbmclMjBiYWNrZ3JvdW5kfGVufDB8fDB8fHww" 
            alt="Mihirna Banquet Hall Interior" 
            className="w-full h-full object-cover brightness-[0.35]"
          />
        </div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-ivory mb-4 drop-shadow-2xl">About Mihirna</h1>
          <p className="inline-block bg-gradient-to-r from-[#BF953F] via-[#FCF6BA] to-[#B38728] bg-clip-text text-transparent uppercase tracking-[0.4em] font-black text-xs md:text-sm drop-shadow-lg">
            Legacy of Celebration in Weliweriya
          </p>
        </div>
      </div>

      {/* Story Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-serif font-bold mb-6">Our Journey</h2>
            <p className="text-charcoal/70 mb-6 leading-relaxed">
              Mihirna Banquet Hall has established itself as a cornerstone of the Weliweriya community, offering unmatched hospitality and elegance for over a decade. Founded with a vision to provide a world-class venue for local celebrations, we have grown to become one of the most respected wedding halls in Sri Lanka.
            </p>
            <p className="text-charcoal/70 mb-8 leading-relaxed">
              Our venue is more than just a space; it's a place where families unite, businesses grow, and dreams take flight. With a consistent 4.3-star rating, we pride ourselves on the meticulous attention to detail and customer satisfaction that defines our brand.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="p-4 bg-champagne rounded-xl text-center">
                <span className="block text-3xl font-serif font-bold text-gold mb-1">750+</span>
                <span className="text-xs uppercase font-bold text-charcoal/60">Happy Reviews</span>
              </div>
              <div className="p-4 bg-champagne rounded-xl text-center">
                <span className="block text-3xl font-serif font-bold text-gold mb-1">10+</span>
                <span className="text-xs uppercase font-bold text-charcoal/60">Years Experience</span>
              </div>
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1200" 
              alt="Mihirna Legacy Event Hosting" 
              className="rounded-2xl shadow-xl w-full h-[500px] object-cover"
            />
            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-gold rounded-2xl flex flex-col items-center justify-center p-6 text-white text-center shadow-xl hidden md:flex">
              <Award size={48} className="mb-2" />
              <span className="font-serif font-bold text-xl leading-tight">Voted Top Venue</span>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-champagne">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 text-gold shadow-sm">
                <Target size={32} />
              </div>
              <h3 className="text-xl font-serif font-bold mb-4">Our Mission</h3>
              <p className="text-charcoal/70 text-sm leading-relaxed">To provide an accessible, high-quality event space that fosters joy and unforgettable memories for every client.</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 text-gold shadow-sm">
                <ShieldCheck size={32} />
              </div>
              <h3 className="text-xl font-serif font-bold mb-4">Our Values</h3>
              <p className="text-charcoal/70 text-sm leading-relaxed">Integrity, inclusivity, and excellence. We believe every guest deserves royal treatment regardless of the scale of the event.</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 text-gold shadow-sm">
                <Heart size={32} />
              </div>
              <h3 className="text-xl font-serif font-bold mb-4">Our Vision</h3>
              <p className="text-charcoal/70 text-sm leading-relaxed">To be the primary destination in Sri Lanka for meaningful celebrations, blending modern luxury with traditional warmth.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
