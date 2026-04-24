import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
 const Footer: React.FC = () => {
  return <footer className="bg-[#111827] bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.08),_#111827)] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center mb-6">
              <div className="w-10 h-10 bg-primary-700 rounded-md flex items-center justify-center">
                <span className="text-white font-bold text-lg">F</span>
              </div>
              <span className="ml-3 font-bold text-xl text-white">FloZap</span>
            </div>
            <p className="text-secondary-400 mb-6">
              The all-in-one digital services platform for all your recharge,
              payment, and communication needs.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-secondary-400 hover:text-primary-500">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-secondary-400 hover:text-primary-500">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-secondary-400 hover:text-primary-500">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-secondary-400 hover:text-primary-500">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-6">Services</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/airtime" className="text-secondary-400 hover:text-primary-500">
                  Airtime Recharge
                </Link>
              </li>
              <li>
                <Link to="/data" className="text-secondary-400 hover:text-primary-500">
                  Data Bundles
                </Link>
              </li>
              <li>
                <Link to="/cable-tv" className="text-secondary-400 hover:text-primary-500">
                  Cable TV
                </Link>
              </li>
              <li>
                <Link to="/electricity" className="text-secondary-400 hover:text-primary-500">
                  Electricity Bills
                </Link>
              </li>
              <li>
                <Link to="/bulk-sms" className="text-secondary-400 hover:text-primary-500">
                  Bulk SMS
                </Link>
              </li>
              <li>
                <Link to="/virtual-number" className="text-secondary-400 hover:text-primary-500">
                  Virtual Number
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-6">Company</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/about" className="text-secondary-400 hover:text-primary-500">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/careers" className="text-secondary-400 hover:text-primary-500">
                  Careers
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-secondary-400 hover:text-primary-500">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/press" className="text-secondary-400 hover:text-primary-500">
                  Press
                </Link>
              </li>
              <li>
                <Link to="/partners" className="text-secondary-400 hover:text-primary-500">
                  Partners
                </Link>
              </li>
              <li>
                <Link to="/legal" className="text-secondary-400 hover:text-primary-500">
                  Legal
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin size={18} className="text-primary-500 mr-2 mt-0.5" />
                <span className="text-secondary-400">
                  123 Innovation Drive, Tech District, Lagos, Nigeria
                </span>
              </li>
              <li className="flex items-center">
                <Phone size={18} className="text-primary-500 mr-2" />
                <a href="tel:+2348012345678" className="text-secondary-400 hover:text-primary-500">
                  +234 801 234 5678
                </a>
              </li>
              <li className="flex items-center">
                <Mail size={18} className="text-primary-500 mr-2" />
                <a href="mailto:support@flozap.com" className="text-secondary-400 hover:text-primary-500">
                  support@flozap.com
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-secondary-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-secondary-400 text-sm">
            © {new Date().getFullYear()} FloZap. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/privacy" className="text-secondary-400 hover:text-primary-500 text-sm">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-secondary-400 hover:text-primary-500 text-sm">
              Terms of Service
            </Link>
            <Link to="/cookies" className="text-secondary-400 hover:text-primary-500 text-sm">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>;
};

export default Footer;