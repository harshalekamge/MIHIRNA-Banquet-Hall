
import React, { useState } from 'react';

const Gallery: React.FC = () => {
  const images = [
    { 
      src: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=1200', 
      category: 'Weddings',
      title: 'Grand Ballroom Setup'
    },
    { 
      src: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80&w=1200', 
      category: 'Catering',
      title: 'Gourmet Buffet'
    },
    { 
      src: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1200', 
      category: 'Corporate',
      title: 'Professional Seminar Layout'
    },
    { 
      src: 'https://images.unsplash.com/photo-1559982240-f760db87b822?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8c2VhdGluZyUyMHdlZGRpbmd8ZW58MHx8MHx8fDA%3D', 
      category: 'Seating',
      title: 'Theatre Style Seating'
    },
    { 
      src: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&q=80&w=1200', 
      category: 'Weddings',
      title: 'Poruwa Ceremony Setup'
    },
    { 
      src: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&q=80&w=1200', 
      category: 'Decorations',
      title: 'Luxury Centerpieces'
    },
  ];

  const categories = ['All', 'Weddings', 'Decorations', 'Catering', 'Seating', 'Interior', 'Corporate'];
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredImages = activeFilter === 'All' 
    ? images 
    : images.filter(img => img.category === activeFilter);

  return (
    <div className="fade-in bg-ivory pb-20">
      {/* Header with Image Background - Synchronized Luxury Style */}
      <div className="relative py-20 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1485700281629-290c5a704409?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDR8fHdlZGRpbmclMjBiYWNrZ3JvdW5kfGVufDB8fDB8fHww" 
            alt="Venue Gallery Background" 
            className="w-full h-full object-cover brightness-[0.35]"
          />
        </div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-ivory mb-4 drop-shadow-2xl">Venue Gallery</h1>
          <p className="inline-block bg-gradient-to-r from-[#BF953F] via-[#FCF6BA] to-[#B38728] bg-clip-text text-transparent uppercase tracking-[0.4em] font-black text-xs md:text-sm drop-shadow-lg">
            Capturing Excellence at Mihirna
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        {/* Filter Navigation */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-8 py-3 rounded-full text-xs font-bold transition-all duration-300 border ${
                activeFilter === cat 
                  ? 'bg-gold border-gold text-white shadow-xl scale-105' 
                  : 'bg-white border-lightGrey text-charcoal/60 hover:border-gold hover:text-gold'
              }`}
            >
              {cat.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredImages.map((img, idx) => (
            <div 
              key={`${img.title}-${idx}`} 
              className="group relative aspect-[4/5] md:aspect-square overflow-hidden rounded-2xl shadow-lg bg-lightGrey animate-in fade-in duration-500"
            >
              <img 
                src={img.src} 
                alt={img.title} 
                loading="lazy"
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000 ease-out"
              />
              
              {/* Overlay with details */}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                <span className="text-gold text-xs font-bold tracking-widest uppercase mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                  {img.category}
                </span>
                <h3 className="text-ivory font-serif text-2xl font-bold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-150">
                  {img.title}
                </h3>
                <div className="w-12 h-0.5 bg-gold mt-4 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left delay-300"></div>
              </div>
              
              {/* Image category tag (visible on mobile/initial) */}
              <div className="absolute top-4 left-4">
                <span className="bg-ivory/90 backdrop-blur-sm text-charcoal text-[10px] font-bold px-3 py-1 rounded-full shadow-sm border border-lightGrey uppercase tracking-tighter">
                  {img.category}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredImages.length === 0 && (
          <div className="text-center py-20">
            <p className="text-charcoal/40 font-serif italic text-xl">No photos found in this category yet.</p>
          </div>
        )}

        {/* Call to Action */}
        <div className="mt-24 text-center">
          <h3 className="text-2xl font-serif font-bold text-charcoal mb-6">See the venue in person</h3>
          <p className="text-charcoal/70 mb-8 max-w-xl mx-auto">While photos capture the beauty, the true essence of Mihirna is experienced on-site. Schedule a private tour with our event consultants.</p>
          <a 
            href="tel:0337212062" 
            className="inline-block bg-charcoal text-ivory hover:bg-gold transition-colors px-10 py-4 rounded-full font-bold shadow-lg"
          >
            BOOK A VENUE VISIT
          </a>
        </div>
      </div>
    </div>
  );
};

export default Gallery;
