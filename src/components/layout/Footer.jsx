import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Facebook, Twitter, Instagram, Youtube, MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-premium-dark text-gray-300 pt-16 pb-8 border-t border-gray-800">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Info */}
          <div>
            <Link to="/" className="flex items-center gap-2 text-white mb-6">
              <Zap className="h-8 w-8 text-electric-orange fill-electric-orange" />
              <span className="text-2xl font-bold font-inter tracking-tight">
                Electro<span className="text-electric-orange">Store</span>
              </span>
            </Link>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Your one-stop destination for the latest and greatest in electronics. We offer premium quality products at unbeatable prices.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-electric-orange hover:text-white transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-electric-orange hover:text-white transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-electric-orange hover:text-white transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-electric-orange hover:text-white transition-colors">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-4">
              <li><Link to="/about" className="hover:text-electric-orange transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-electric-orange transition-colors">Contact Us</Link></li>
              <li><Link to="/faq" className="hover:text-electric-orange transition-colors">FAQ</Link></li>
              <li><Link to="/shipping" className="hover:text-electric-orange transition-colors">Shipping Information</Link></li>
              <li><Link to="/returns" className="hover:text-electric-orange transition-colors">Returns & Exchanges</Link></li>
              <li><Link to="/terms" className="hover:text-electric-orange transition-colors">Terms of Service</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-6">Categories</h3>
            <ul className="space-y-4">
              <li><Link to="/products?category=smartphones" className="hover:text-electric-orange transition-colors">Smartphones</Link></li>
              <li><Link to="/products?category=laptops" className="hover:text-electric-orange transition-colors">Laptops</Link></li>
              <li><Link to="/products?category=televisions" className="hover:text-electric-orange transition-colors">Televisions</Link></li>
              <li><Link to="/products?category=audio" className="hover:text-electric-orange transition-colors">Headphones & Audio</Link></li>
              <li><Link to="/products?category=wearables" className="hover:text-electric-orange transition-colors">Smart Watches</Link></li>
              <li><Link to="/products?category=appliances" className="hover:text-electric-orange transition-colors">Home Appliances</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div id="contact">
            <h3 className="text-white text-lg font-semibold mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-electric-orange shrink-0 mt-1" size={20} />
                <span>123 Tech Avenue, Silicon Valley,<br />CA 94025, United States</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-electric-orange shrink-0" size={20} />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-electric-orange shrink-0" size={20} />
                <span>support@electrostore.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} ElectroStore. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
