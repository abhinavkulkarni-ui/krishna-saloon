import { MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="bg-stone-950 text-stone-400 py-16 border-t border-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-16">
        
        {/* Brand */}
        <div>
          <h3 className="text-3xl font-serif font-bold text-stone-50 mb-6">Krishna Salon</h3>
          <p className="mb-8 max-w-sm leading-relaxed">
            Owned by Gajanan Bhusare. We blend traditional Marathi grooming practices with modern styles for a perfect, confident look.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-stone-900 flex items-center justify-center hover:bg-amber-600 hover:text-stone-50 transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-stone-900 flex items-center justify-center hover:bg-amber-600 hover:text-stone-50 transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-lg font-serif font-bold text-stone-50 mb-8 tracking-wide">Contact Us</h4>
          <ul className="space-y-6">
            <li className="flex items-start gap-4">
              <MapPin className="w-6 h-6 text-amber-500 shrink-0 mt-0.5" />
              <span className="leading-relaxed">12th Sector Shivaji Nagar, <br/>Near Kanva Bhavan 1</span>
            </li>
            <li className="flex items-center gap-4">
              <Phone className="w-6 h-6 text-amber-500 shrink-0" />
              <span>+91 98765 43210</span>
            </li>
            <li className="flex items-center gap-4">
              <Mail className="w-6 h-6 text-amber-500 shrink-0" />
              <span>contact@krishnasalon.com</span>
            </li>
          </ul>
        </div>

        {/* Timings */}
        <div>
          <h4 className="text-lg font-serif font-bold text-stone-50 mb-8 tracking-wide">Opening Hours</h4>
          <ul className="space-y-4">
            <li className="flex justify-between border-b border-stone-800 pb-3">
              <span>Monday - Friday</span>
              <span className="text-stone-300">8:00 AM - 9:00 PM</span>
            </li>
            <li className="flex justify-between border-b border-stone-800 pb-3">
              <span>Saturday</span>
              <span className="text-stone-300">8:00 AM - 10:00 PM</span>
            </li>
            <li className="flex justify-between border-b border-stone-800 pb-3">
              <span>Sunday</span>
              <span className="text-stone-300">7:00 AM - 10:00 PM</span>
            </li>
          </ul>
        </div>

      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 pt-8 border-t border-stone-900 text-center text-sm flex flex-col sm:flex-row justify-between items-center gap-4">
        <p>&copy; {new Date().getFullYear()} Krishna Salon by Gajanan Bhusare. All rights reserved.</p>
        <p className="text-stone-500">कृष्णा हेअर सलून</p>
      </div>
    </footer>
  );
}
