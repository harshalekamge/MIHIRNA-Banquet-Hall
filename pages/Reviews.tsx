
import React from 'react';
import { Star, MessageSquare, Quote } from 'lucide-react';

const Reviews: React.FC = () => {
  const testimonials = [
    {
      name: "Saman Perera",
      rating: 5,
      comment: "Absolutely amazing experience. We hosted our daughter's homecoming here. The staff were professional and the food was outstanding. Highly recommend!",
      date: "2 weeks ago"
    },
    {
      name: "Kavindi Jayawardena",
      rating: 4,
      comment: "Very elegant place in Weliweriya. The lighting and interior decor were perfect for our company's annual dinner dance. Plenty of parking space too.",
      date: "1 month ago"
    },
    {
      name: "Dinesh Kumar",
      rating: 5,
      comment: "Beautiful hall for weddings. The poruwa decoration was top-notch. Special thanks to the management for being so flexible with our requests.",
      date: "3 months ago"
    },
    {
      name: "Nilmini Silva",
      rating: 4,
      comment: "Great venue for birthday parties. The kids had enough space to play and the food packets were very tasty. Accessibility features helped my elderly parents.",
      date: "5 months ago"
    }
  ];

  return (
    <div className="fade-in bg-ivory pb-20">
      {/* Header with Image Background - Synchronized Luxury Style */}
      <div className="relative py-20 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1705738639930-1790bc8255b9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzF8fHdlZGRpbmclMjBiYWNrZ3JvdW5kfGVufDB8fDB8fHww" 
            alt="Reviews & Testimonials Background" 
            className="w-full h-full object-cover brightness-[0.35]"
          />
        </div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-ivory mb-4 drop-shadow-2xl">Reviews & Testimonials</h1>
          <p className="inline-block bg-gradient-to-r from-[#BF953F] via-[#FCF6BA] to-[#B38728] bg-clip-text text-transparent uppercase tracking-[0.4em] font-black text-xs md:text-sm drop-shadow-lg">
            What Our Guests Say
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        {/* Rating Summary */}
        <div className="bg-white rounded-3xl p-10 shadow-sm border border-lightGrey flex flex-col md:flex-row items-center justify-between gap-8 mb-16">
          <div className="text-center md:text-left">
            <h2 className="text-5xl font-serif font-bold text-charcoal mb-2">4.3<span className="text-2xl text-charcoal/40">/5</span></h2>
            <div className="flex gap-1 text-gold mb-2 justify-center md:justify-start">
              {[1, 2, 3, 4].map(n => <Star key={n} fill="currentColor" size={24} />)}
              <Star size={24} fill="none" strokeWidth={2} />
            </div>
            <p className="text-charcoal/60 font-medium">Based on 751 Google Reviews</p>
          </div>
          <div className="w-full md:w-1/2 space-y-3">
             {[5, 4, 3, 2, 1].map(star => (
               <div key={star} className="flex items-center gap-4">
                 <span className="text-sm font-bold w-4">{star}</span>
                 <div className="flex-grow h-2 bg-champagne rounded-full overflow-hidden">
                   <div 
                    className="h-full bg-gold" 
                    style={{ width: `${star === 5 ? 70 : star === 4 ? 20 : 5}%` }}
                   ></div>
                 </div>
               </div>
             ))}
          </div>
          <div className="text-center">
             <a href="https://www.google.com/search?q=Mihirna+Banquet+Hall+reviews" target="_blank" className="bg-charcoal text-ivory px-6 py-3 rounded-full font-bold hover:bg-gold transition-colors block">
               Write a Review
             </a>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((t, idx) => (
            <div key={idx} className="bg-champagne/40 border border-lightGrey p-8 rounded-2xl relative hover:shadow-lg transition-shadow">
              <Quote className="absolute top-6 right-8 text-gold/10" size={60} />
              <div className="flex gap-1 text-gold mb-4">
                {Array.from({ length: t.rating }).map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-charcoal/80 italic leading-relaxed mb-6">"{t.comment}"</p>
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-serif font-bold text-charcoal">{t.name}</h4>
                  <span className="text-xs text-charcoal/40 uppercase font-bold">{t.date}</span>
                </div>
                <div className="w-10 h-10 bg-gold/10 rounded-full flex items-center justify-center text-gold">
                   <MessageSquare size={18} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Reviews;
