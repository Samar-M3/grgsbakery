import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#2D2424] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          <div className="col-span-1">
            <h3 className="text-2xl font-heading font-bold text-accent mb-4">
              GRGS Bakery
            </h3>
            <p className="text-sm text-gray-300 font-body">
              Freshly baked with love. Custom cakes, pastries & desserts for every occasion.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-heading font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 font-body">
              <li>
                <Link to="/" data-testid="footer-link-home" className="text-sm text-gray-300 hover:text-accent transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" data-testid="footer-link-about" className="text-sm text-gray-300 hover:text-accent transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/menu" data-testid="footer-link-menu" className="text-sm text-gray-300 hover:text-accent transition-colors">
                  Menu
                </Link>
              </li>
              <li>
                <Link to="/order" data-testid="footer-link-order" className="text-sm text-gray-300 hover:text-accent transition-colors">
                  Order Custom Cake
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-heading font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-3 font-body">
              <li className="flex items-start space-x-2">
                <MapPin size={18} className="text-accent mt-1 flex-shrink-0" />
                <span className="text-sm text-gray-300">Kathmandu, Nepal</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone size={18} className="text-accent flex-shrink-0" />
                <a href="tel:+9779841234567" data-testid="footer-phone-link" className="text-sm text-gray-300 hover:text-accent transition-colors">
                  +977 984-1234567
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Mail size={18} className="text-accent flex-shrink-0" />
                <a href="mailto:info@grgsbakery.com" data-testid="footer-email-link" className="text-sm text-gray-300 hover:text-accent transition-colors">
                  info@grgsbakery.com
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-heading font-semibold mb-4">Business Hours</h4>
            <ul className="space-y-2 font-body text-sm text-gray-300">
              <li>Monday - Saturday: 7 AM - 8 PM</li>
              <li>Sunday: 8 AM - 6 PM</li>
            </ul>
            <div className="mt-6 flex space-x-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" data-testid="footer-social-facebook" className="text-gray-300 hover:text-accent transition-colors">
                <Facebook size={20} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" data-testid="footer-social-instagram" className="text-gray-300 hover:text-accent transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-700 text-center">
          <p className="text-sm text-gray-400 font-body">
            &copy; {new Date().getFullYear()} GRGS Bakery. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;