
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Reviews', path: '/reviews' },
    { name: 'Facilities', path: '/accessibility' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-ivory/95 backdrop-blur-md shadow-sm border-b border-lightGrey">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex flex-col">
              <span className="text-2xl font-serif font-bold text-charcoal tracking-wider">MIHIRNA</span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-gold font-bold -mt-1">Banquet Hall</span>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors duration-200 ${
                  isActive(link.path) ? 'text-gold' : 'text-charcoal hover:text-gold'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <a 
              href="tel:0337212062" 
              className="bg-gold text-white px-5 py-2 rounded-full text-sm font-semibold flex items-center gap-2 hover:bg-goldDark transition-colors"
            >
              <Phone size={16} />
              Book Now
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-charcoal hover:text-gold focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-ivory border-t border-lightGrey">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-3 rounded-md text-base font-medium ${
                  isActive(link.path) ? 'text-gold bg-champagne' : 'text-charcoal hover:bg-champagne hover:text-gold'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <a 
              href="tel:0337212062"
              className="block w-full text-center bg-gold text-white px-4 py-3 rounded-md font-bold mt-4"
            >
              CALL US NOW
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
