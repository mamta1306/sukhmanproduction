'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import { Camera, Filter, Eye, X, Heart, Award } from 'lucide-react';

export default function PortfolioPage() {
  const [activeTab, setActiveTab] = useState('all');
  const [modalImage, setModalImage] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: 'All Shoots' },
    { id: 'wedding', label: 'Weddings' },
    { id: 'pre-wedding', label: 'Pre-Wedding' },
    { id: 'baby-maternity', label: 'Baby & Maternity' },
    { id: 'event-commercial', label: 'Events & Commercial' },
  ];

  const galleryItems = [
    {
      id: 1,
      title: 'Royal Destination Varmala Ceremony',
      category: 'wedding',
      location: 'Hisar Palace',
      src: '/images/hero_wedding.png',
    },
    {
      id: 2,
      title: 'Sunset Golden Hour Romance',
      category: 'pre-wedding',
      location: 'Aravalli Hills Outdoor',
      src: '/images/pre_wedding.png',
    },
    {
      id: 3,
      title: 'Newborn Cozy Basket Milestone',
      category: 'baby-maternity',
      location: 'Sukhman Studio Barwala',
      src: '/images/baby_maternity.png',
    },
    {
      id: 4,
      title: 'Grand Concert Stage Light Show',
      category: 'event-commercial',
      location: 'Hisar Cultural Fest',
      src: '/images/commercial_event.png',
    },
    {
      id: 5,
      title: 'Cinematic Pheras & Ritual Highlights',
      category: 'wedding',
      location: 'Barwala Resort',
      src: '/images/hero_wedding.png',
    },
    {
      id: 6,
      title: 'Lakeside Pre-Wedding Music Video',
      category: 'pre-wedding',
      location: 'Outdoor Lake View',
      src: '/images/pre_wedding.png',
    },
  ];

  const filteredItems = activeTab === 'all' ? galleryItems : galleryItems.filter(item => item.category === activeTab);

  return (
    <div className="space-y-16 pb-20 pt-[100px]">
      
      {/* Page Header */}
      <section className="relative max-w-7xl mx-auto w-full min-h-[40vh] sm:min-h-[50vh] flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8 rounded-3xl overflow-hidden gold-border shadow-2xl">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero_wedding.png"
            alt="Portfolio Hero"
            fill
            className="object-cover opacity-25"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/50 to-transparent" />
        </div>
        <div className="relative z-10 space-y-4 max-w-3xl mx-auto p-6">
          <span className="text-xs text-gold-400 uppercase tracking-widest font-bold block mb-2">Visual Storytelling</span>
          <h1 className="text-4xl sm:text-6xl font-extrabold font-serif-title text-white mb-[16px]">
            Photo & Video <span className="gold-gradient-text">Portfolio</span>
          </h1>
          <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
            Browse through our curated gallery of weddings, pre-wedding films, maternity glow portraits, baby shoots, and commercial events captured by Ajay & Sukhman Production team. Each photograph reflects our unwavering commitment to premium quality, creative lighting, and raw emotion, demonstrating why we are the top choice for couples and families across Haryana.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-6">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                activeTab === cat.id
                  ? 'btn-gold shadow-lg'
                  : 'glass-card border-white/5 text-gray-300 hover:border-gold-500/40 hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setModalImage(item.src)}
              className="group relative h-80 rounded-2xl overflow-hidden glass-card gold-border cursor-pointer"
            >
              <Image
                src={item.src}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/30 to-transparent opacity-70 group-hover:opacity-90 transition-opacity" />
              
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-12 h-12 rounded-full bg-gold-500 text-dark-900 flex items-center justify-center shadow-2xl scale-75 group-hover:scale-100 transition-transform">
                  <Eye className="w-6 h-6" />
                </div>
              </div>

              <div className="absolute bottom-4 left-4 right-4 space-y-1">
                <span className="text-[10px] text-gold-400 uppercase tracking-widest font-bold px-2 py-0.5 rounded bg-dark-900/80 inline-block">
                  {item.category.replace('-', ' ')}
                </span>
                <h3 className="text-base font-bold text-white leading-snug">{item.title}</h3>
                <p className="text-xs text-gray-400">{item.location}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {modalImage && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <button
            onClick={() => setModalImage(null)}
            className="absolute top-6 right-6 text-white hover:text-gold-400 p-2 rounded-full glass-card"
          >
            <X className="w-8 h-8" />
          </button>

          <div className="relative max-w-5xl w-full h-[80vh] rounded-2xl overflow-hidden gold-border">
            <Image
              src={modalImage}
              alt="Sukhman Production Lightbox View"
              fill
              className="object-contain"
            />
          </div>
        </div>
      )}

    </div>
  );
}
