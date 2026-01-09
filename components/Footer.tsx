
import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Instagram, Clock } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-charcoal text-ivory pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Info */}
          <div>
            <Link to="/" className="inline-block mb-6">
              <span className="text-2xl font-serif font-bold text-ivory tracking-wider">MIHIRNA</span>
              <span className="block text-[10px] uppercase tracking-[0.2em] text-gold font-bold">Banquet Hall</span>
            </Link>
            <p className="text-ivory/70 text-sm leading-relaxed mb-6">
              A premium venue in Weliweriya dedicated to making your special moments truly unforgettable. We specialize in weddings, corporate events, and grand celebrations.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-ivory/10 rounded-full hover:bg-gold transition-colors"><Facebook size={20} /></a>
              <a href="#" className="p-2 bg-ivory/10 rounded-full hover:bg-gold transition-colors"><Instagram size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-serif font-semibold text-gold mb-6 underline decoration-gold/30 underline-offset-8">Quick Links</h4>
            <ul className="space-y-4 text-sm text-ivory/70">
              <li><Link to="/about" className="hover:text-gold transition-colors">About Our Venue</Link></li>
              <li><Link to="/services" className="hover:text-gold transition-colors">Event Services</Link></li>
              <li><Link to="/gallery" className="hover:text-gold transition-colors">Photo Gallery</Link></li>
              <li><Link to="/accessibility" className="hover:text-gold transition-colors">Accessibility & Facilities</Link></li>
              <li><Link to="/contact" className="hover:text-gold transition-colors">Book an Appointment</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-serif font-semibold text-gold mb-6 underline decoration-gold/30 underline-offset-8">Contact Us</h4>
            <ul className="space-y-4 text-sm text-ivory/70">
              <li className="flex items-start gap-3">
                <MapPin className="text-gold shrink-0" size={18} />
                <span>#04/C, Weliweriya, New Kandy Rd, Weliweriya 11063, Sri Lanka</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-gold shrink-0" size={18} />
                <a href="tel:0337212062" className="hover:text-gold transition-colors">0337 212 062</a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="text-gold shrink-0" size={18} />
                <span>Opens at 8:00 AM (Saturday)</span>
              </li>
            </ul>
          </div>

          {/* Location SEO Section */}
          <div>
            <h4 className="text-lg font-serif font-semibold text-gold mb-6 underline decoration-gold/30 underline-offset-8">Our Location</h4>
            <p className="text-sm text-ivory/70 mb-4">
              Conveniently located in Weliweriya, Gampaha District. Easy access for guests from all over the Western Province.
            </p>
            <div className="rounded-lg overflow-hidden h-32 border border-ivory/10">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.0526315842106!2d80.0163!3d6.9832!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae2ff8d6973809d%3A0xc3484f22c67b960!2sMihirna%20Banquet%20Hall!5e0!3m2!1sen!2slk!4v1690000000000!5m2!1sen!2slk" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-ivory/10 text-center text-xs text-ivory/40">
          <p>© {new Date().getFullYear()} Mihirna Banquet Hall. All rights reserved. Designed for Excellence.</p>
          <p className="mt-2">Banquet Hall in Weliweriya | Wedding Hall Sri Lanka | Birthday Party Venue Gampaha</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
