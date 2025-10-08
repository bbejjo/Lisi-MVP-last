import React from 'react';
import { Wine, Instagram, Facebook, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-neutral-800 text-neutral-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            {/* Logo and Description */}
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-amber-600 rounded-full flex items-center justify-center">
                  <Wine className="w-6 h-6 text-neutral-50" />
                </div>
                <span className="text-2xl font-bold text-neutral-50">ლისივაინი</span>
              </div>
              <p className="text-neutral-400 leading-relaxed mb-6 max-w-md">
                გამოსცადეთ განსაკუთრებული სამზარეულო დახვეწილი და ელეგანტურ გარემოში. ჩვენთან ყოველი ვიზიტი დასამახსოვრებელია.
              </p>
              <div className="flex space-x-4">
  <a
    href="https://www.instagram.com/lisiwine"
    target="_blank"
    rel="noopener noreferrer"
    className="w-10 h-10 bg-neutral-700 rounded-full flex items-center justify-center hover:bg-amber-600 transition-colors duration-200"
  >
    <Instagram className="w-5 h-5 text-white" />
  </a>

  <a
    href="https://www.facebook.com/lisiwine"
    target="_blank"
    rel="noopener noreferrer"
    className="w-10 h-10 bg-neutral-700 rounded-full flex items-center justify-center hover:bg-amber-600 transition-colors duration-200"
  >
    <Facebook className="w-5 h-5 text-white" />
  </a>
</div>

            </div>

            {/* Quick Links
            <div>
              <h4 className="text-lg font-semibold text-neutral-50 mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="#home" className="hover:text-amber-400 transition-colors duration-200">Home</a></li>
                <li><a href="#about" className="hover:text-amber-400 transition-colors duration-200">About Us</a></li>
                <li><a href="#menu" className="hover:text-amber-400 transition-colors duration-200">Our Menu</a></li>
                <li><a href="#contact" className="hover:text-amber-400 transition-colors duration-200">Contact</a></li>
              </ul>
            </div> */}

            {/* Contact Info */}
            {/* <div>
              <h4 className="text-lg font-semibold text-neutral-50 mb-4">Contact</h4>
              <div className="space-y-2 text-sm">
                <p>123 Wine Street<br />Downtown District<br />City, State 12345</p>
                <p>(555) 123-4567</p>
                <p>reservations@lisiwine.com</p>
              </div>
            </div> */}
          </div>

          <div className="border-t border-neutral-700 mt-8 pt-8 text-center text-sm text-neutral-400">
            <p>&copy; 2025 Lisiwine Restaurant. All rights reserved. | Privacy Policy | Terms of Service</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;