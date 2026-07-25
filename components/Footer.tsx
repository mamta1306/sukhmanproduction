import React from 'react';
import Link from 'next/link';
import { Camera, MapPin, Phone, Mail, Instagram, Facebook, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-dark-900 border-t border-white/10 pt-16 pb-12 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-gold-600 to-gold-400 p-0.5 flex items-center justify-center shadow-lg">
                <div className="w-full h-full bg-dark-900 rounded-full flex items-center justify-center">
                  <Camera className="w-4 h-4 text-gold-400" />
                </div>
              </div>
              <div>
                <span className="text-lg font-bold tracking-wider text-white font-serif-title block uppercase leading-none">
                  Sukhman
                </span>
                <span className="text-[9px] tracking-[0.2em] text-gold-400 font-semibold block mt-0.5 uppercase">
                  Production
                </span>
              </div>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              Premium photography & videography studio capturing timeless emotions, weddings, pre-weddings, maternity, events, and commercial shoots with cinematic perfection.
            </p>
            <div className="pt-2 text-xs text-gold-400 font-medium">
              Founder & Master Photographer: <span className="text-white font-bold">Ajay</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-serif-title border-b border-gold-500/20 pb-2 inline-block">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/" className="hover:text-gold-400 transition-colors">Home Page</Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-gold-400 transition-colors">Services & Packages</Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-gold-400 transition-colors">Photo & Video Gallery</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-gold-400 transition-colors">About Founder & Gear</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-gold-400 transition-colors">Book Consultation</Link>
              </li>
            </ul>
          </div>

          {/* Services List */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-serif-title border-b border-gold-500/20 pb-2 inline-block">
              Our Services
            </h4>
            <ul className="grid grid-cols-1 gap-1.5 text-xs">
              <li className="hover:text-gold-400 transition-colors">✨ Wedding Photography</li>
              <li className="hover:text-gold-400 transition-colors">💍 Pre-Wedding Cinematic Shoots</li>
              <li className="hover:text-gold-400 transition-colors">🤰 Maternity Portraits</li>
              <li className="hover:text-gold-400 transition-colors">🎂 Birthday Celebrations</li>
              <li className="hover:text-gold-400 transition-colors">👶 Newborn & Baby Shoots</li>
              <li className="hover:text-gold-400 transition-colors">🎉 Event & Gala Coverage</li>
              <li className="hover:text-gold-400 transition-colors">📸 Commercial Brand Ads</li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-serif-title border-b border-gold-500/20 pb-2 inline-block">
              Studio Location
            </h4>
            <ul className="space-y-3 text-xs">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                <span className="leading-snug">Near Bus Stand, Barwala, Hisar, Haryana</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gold-400 shrink-0" />
                <a href="tel:9991922442" className="hover:text-gold-400 transition-colors font-semibold text-white">
                  +91 9991922442
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-gold-400 shrink-0" />
                <span>sukhmanproduction@gmail.com</span>
              </li>
            </ul>

            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="w-8 h-8 rounded-full glass-card flex items-center justify-center text-gray-300 hover:text-gold-400 hover:border-gold-400 transition-all">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full glass-card flex items-center justify-center text-gray-300 hover:text-gold-400 hover:border-gold-400 transition-all">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full glass-card flex items-center justify-center text-gray-300 hover:text-gold-400 hover:border-gold-400 transition-all">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p>© {new Date().getFullYear()} Sukhman Production. All Rights Reserved. Founded by Ajay.</p>
          <p>Barwala, Hisar Photography Studio</p>
        </div>
      </div>
    </footer>
  );
}
