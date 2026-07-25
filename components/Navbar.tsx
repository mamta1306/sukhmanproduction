'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { Camera, Phone, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'About Studio', href: '/about' },
    { name: 'Contact Us', href: '/contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-nav transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-gold-600 to-gold-400 p-0.5 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-dark-900 rounded-full flex items-center justify-center">
                <Camera className="w-5 h-5 text-gold-400" />
              </div>
            </div>
            <div>
              <span className="text-xl font-extrabold tracking-wider uppercase text-white font-serif-title block leading-none">
                Sukhman
              </span>
              <span className="text-[10px] tracking-[0.25em] text-gold-400 uppercase font-semibold block mt-1">
                Production
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-gray-300 hover:text-gold-400 transition-colors uppercase tracking-wider text-xs"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="tel:9991922442"
              className="flex items-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-full btn-glass"
            >
              <Phone className="w-3.5 h-3.5 text-gold-400" />
              <span>9991922442</span>
            </a>
            <Link
              href="/contact"
              className="px-5 py-2.5 rounded-full text-xs uppercase tracking-wider font-bold btn-gold"
            >
              Book Shoot
            </Link>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-gray-300 hover:text-gold-400 focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-card border-t border-gold-500/20 px-6 py-6 space-y-4 animate-in slide-in-from-top duration-200">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-medium text-gray-200 hover:text-gold-400 py-2 border-b border-white/5"
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4 flex flex-col gap-3">
            <a
              href="tel:9991922442"
              className="flex items-center justify-center gap-2 py-3 rounded-xl btn-glass text-sm font-semibold"
            >
              <Phone className="w-4 h-4 text-gold-400" />
              Call 9991922442
            </a>
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-center py-3 rounded-xl btn-gold text-sm font-bold uppercase tracking-wider"
            >
              Book Your Shoot
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
