
import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, CheckCircle } from 'lucide-react';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // Simulate API call
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="fade-in bg-ivory pb-20">
      {/* Header with Image Background - Synchronized Luxury Style */}
      <div className="relative py-20 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://media.istockphoto.com/id/1431105642/photo/pair-of-golden-wedding-rings-on-white-textile-background-with-copy-space-engagement-ring-with.webp?a=1&b=1&s=612x612&w=0&k=20&c=FOlbjN261LtuJG6b0J3wUUHuNi0JGlfvtjErpprI1pI=" 
            alt="Contact Us Background" 
            className="w-full h-full object-cover brightness-[0.35]"
          />
        </div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-ivory mb-4 drop-shadow-2xl">Contact Us</h1>
          <p className="inline-block bg-gradient-to-r from-[#BF953F] via-[#FCF6BA] to-[#B38728] bg-clip-text text-transparent uppercase tracking-[0.4em] font-black text-xs md:text-sm drop-shadow-lg">
            Start Planning Your Event
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Details */}
          <div>
            <h2 className="text-3xl font-serif font-bold mb-8">Get In Touch</h2>
            <p className="text-charcoal/70 mb-10 leading-relaxed">
              We're here to answer any questions you may have about our venue, services, or pricing. Reach out to us via any of the methods below or fill out the inquiry form.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-5">
                <div className="bg-champagne p-4 rounded-2xl text-gold">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-lg">Call Our Office</h4>
                  <p className="text-charcoal/60 mb-1">General Inquiries: 0337 212 062</p>
                  <p className="text-charcoal/60">Booking: 0337 212 062</p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="bg-champagne p-4 rounded-2xl text-gold">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-lg">Visit Our Location</h4>
                  <p className="text-charcoal/60">#04/C, Weliweriya, New Kandy Rd</p>
                  <p className="text-charcoal/60">Weliweriya 11063, Sri Lanka</p>
                  <p className="text-gold font-bold mt-2 text-sm uppercase tracking-wider">Plus Code: 228G+H8 Weliweriya</p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="bg-champagne p-4 rounded-2xl text-gold">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-lg">Email Us</h4>
                  <p className="text-charcoal/60">info@mihirnabanquethall.com</p>
                  <p className="text-charcoal/60">events@mihirnabanquethall.com</p>
                </div>
              </div>
            </div>

            <div className="mt-12 p-8 bg-charcoal rounded-3xl text-ivory shadow-xl">
               <h4 className="text-xl font-serif font-bold text-gold mb-2">Operating Hours</h4>
               <p className="text-sm opacity-70 mb-4">Monday - Friday: 8:00 AM - 6:00 PM</p>
               <p className="text-sm opacity-70 mb-4">Saturday: 8:00 AM - 8:00 PM</p>
               <p className="text-sm opacity-70">Sunday: By Appointment Only</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-lightGrey">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <CheckCircle size={80} className="text-green-500 mb-6" />
                <h3 className="text-2xl font-serif font-bold text-charcoal mb-4">Message Sent!</h3>
                <p className="text-charcoal/70">Thank you for reaching out. Our event coordinators will contact you shortly.</p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="mt-8 text-gold font-bold hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h3 className="text-2xl font-serif font-bold text-charcoal mb-6">Inquiry Form</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase text-charcoal/60 mb-2">Full Name</label>
                    <input 
                      required 
                      type="text" 
                      placeholder="John Doe"
                      className="w-full bg-ivory border border-lightGrey rounded-xl px-4 py-3 focus:outline-none focus:border-gold transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-charcoal/60 mb-2">Phone Number</label>
                    <input 
                      required 
                      type="tel" 
                      placeholder="077 123 4567"
                      className="w-full bg-ivory border border-lightGrey rounded-xl px-4 py-3 focus:outline-none focus:border-gold transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-charcoal/60 mb-2">Event Type</label>
                  <select className="w-full bg-ivory border border-lightGrey rounded-xl px-4 py-3 focus:outline-none focus:border-gold transition-colors">
                    <option>Wedding Reception</option>
                    <option>Birthday Party</option>
                    <option>Corporate Event</option>
                    <option>Family Function</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-charcoal/60 mb-2">Message</label>
                  <textarea 
                    required 
                    rows={4} 
                    placeholder="Tell us about your event..."
                    className="w-full bg-ivory border border-lightGrey rounded-xl px-4 py-3 focus:outline-none focus:border-gold transition-colors"
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  className="w-full bg-gold hover:bg-goldDark text-white font-bold py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
                >
                  <Send size={18} />
                  SEND INQUIRY
                </button>
                <p className="text-[10px] text-center text-charcoal/40 italic">
                  By submitting this form, you agree to our privacy policy and event terms.
                </p>
              </form>
            )}
          </div>
        </div>

        {/* Full Map */}
        <div className="mt-20 rounded-3xl overflow-hidden shadow-2xl h-[500px] border-4 border-white">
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
  );
};

export default Contact;
