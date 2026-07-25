'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Camera, Check, Sparkles, Phone, HelpCircle, ArrowRight, Video, Award, Film, Disc } from 'lucide-react';

export default function ServicesPage() {
  const [selectedService, setSelectedService] = useState('wedding');

  const servicesList = [
    {
      id: 'wedding',
      name: 'Wedding Photography & Films',
      icon: '💒',
      desc: 'Complete coverage of Haldi, Mehendi, Sangeet, Varmala, Pheras & Reception with cinematic brilliance.',
      image: '/images/hero_wedding.png',
      features: [
        'Cinematic 4K Wedding Highlight Teaser (3-5 min)',
        'Full Length Feature Film (45-60 min)',
        'Candid Photography & Traditional Coverage',
        'Aerial Drone Shots for Grand Varmala',
        '2 Premium Luxury Flush-Mount Canvera Albums',
        'Complete Raw Footage & HD Photo Pen-Drive',
      ],
      package: 'Starting from Custom Quotation',
    },
    {
      id: 'pre-wedding',
      name: 'Pre-Wedding Shoot',
      icon: '💍',
      desc: 'Romantic story-telling shoots at picturesque locations with custom themes, outfits, and music video edits.',
      image: '/images/pre_wedding.png',
      features: [
        '1-2 Days Outdoor Location Shoot',
        'Multiple Theme Outfit Changes',
        'Cinematic Music Video Edit with Sony FX3',
        'Drone 4K Scenic Shots',
        '30+ Master Edited High-Res Retouched Images',
        'Reel Edits for Instagram & Social Media',
      ],
      package: 'Popular Choice',
    },
    {
      id: 'maternity',
      name: 'Maternity Shoot',
      icon: '🤰',
      desc: 'Celebrate the journey of motherhood with artistic, glowing portraits and cozy studio setups.',
      image: '/images/baby_maternity.png',
      features: [
        'Indoor Studio & Warm Ambient Setup',
        'Custom Gown & Concept Styling Guidance',
        'Couple & Family Inclusion Shots',
        '20 Retouched Master Fine-Art Prints',
        'Soft Light Glow Editing Touchups',
      ],
      package: 'Comfort & Elegance',
    },
    {
      id: 'birthday',
      name: 'Birthday Celebrations',
      icon: '🎂',
      desc: 'Capture the joy, laughter, theme decorations, cake smash, and high-energy moments of birthday parties.',
      image: '/images/commercial_event.png',
      features: [
        'Party Entrance & Theme Decor Highlights',
        'Cake Smash Special Capture',
        'Candid Guest & Family Portraits',
        'Instagram Cinematic Reel Edit',
        'All High-Resolution Edited Digital Photos',
      ],
      package: 'High Energy Coverage',
    },
    {
      id: 'baby',
      name: 'Baby & Newborn Shoot',
      icon: '👶',
      desc: 'Safe, comfortable, and adorable photography for newborns, 6-month sitters, and 1-year milestones.',
      image: '/images/baby_maternity.png',
      features: [
        'Sanitized & Baby-Safe Props & Wraps',
        'Temperature Controlled Studio Environment',
        'Patience-First Photography Session',
        'Creative Theme Setups (Baskets, Clouds, Stars)',
        'Deluxe Photo Frame Gift Included',
      ],
      package: 'Gentle & Cute',
    },
    {
      id: 'event',
      name: 'Event & Gala Shoot',
      icon: '🎉',
      desc: 'Professional coverage for anniversaries, stage performances, cultural fests, and corporate galas.',
      image: '/images/commercial_event.png',
      features: [
        'Multi-Camera Stage & Audience Coverage',
        'Keynote & Award Ceremony Photography',
        'High Dynamic Range Low-Light Capture',
        'Fast Same-Day Teaser Photo Delivery',
        'Complete Video Master Edit',
      ],
      package: 'Professional Scale',
    },
    {
      id: 'commercial',
      name: 'Commercial & Brand Shoot',
      icon: '📸',
      desc: 'High-impact product photography, fashion lookbooks, restaurant menus, and promotional video ads.',
      image: '/images/commercial_event.png',
      features: [
        'Studio White-Background & Lifestyle Shots',
        'High-Resolution Commercial Color Accuracy',
        'Model & Apparel Fashion Shoot Setups',
        'Short Promo Reels for Social Media Ads',
        'Commercial Usage Rights Included',
      ],
      package: 'Brand Growth',
    },
  ];

  const deliverables = [
    { icon: Video, title: '4K Cinema Footage', desc: 'Shot on Sony FX Series cameras with 10-bit color profile.' },
    { icon: Film, title: 'Drone Aerials', desc: 'Smooth 4K overhead views captured with DJI Mavic series drones.' },
    { icon: Award, title: 'Canvera Albums', desc: 'Waterproof, scratch-resistant luxury flush mount albums.' },
    { icon: Disc, title: 'RAW File Access', desc: 'Complete high-resolution uncompressed photo & video backups.' },
  ];

  return (
    <div className="space-y-20 pb-20 pt-[100px]">
      
      {/* Header */}
      <section className="relative max-w-7xl mx-auto w-full min-h-[40vh] sm:min-h-[50vh] flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8 rounded-3xl overflow-hidden gold-border shadow-2xl">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/baby_maternity.png"
            alt="Services Hero"
            fill
            className="object-cover opacity-25"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/50 to-transparent" />
        </div>
        <div className="relative z-10 space-y-4 max-w-3xl mx-auto p-6">
          <span className="text-xs text-gold-400 uppercase tracking-widest font-bold block mb-2">Tailored Photography Solutions</span>
          <h1 className="text-4xl sm:text-6xl font-extrabold font-serif-title text-white mb-[16px]">
            Our Services & <span className="gold-gradient-text">Shoot Packages</span>
          </h1>
          <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
            At Sukhman Production, we offer specialized photography & videography services designed to preserve every milestone with artistic perfection. From grand destination weddings to intimate family portraits, we provide tailored, high-end packages featuring cinema-grade cameras, drone coverage, and luxurious flush-mount albums customized just for you.
          </p>
        </div>
      </section>

      {/* Services Grid & Detail Selector */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Sidebar Menu */}
          <div className="lg:col-span-4 space-y-3">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest px-2">Select Service</h3>
            {servicesList.map((srv) => (
              <button
                key={srv.id}
                onClick={() => setSelectedService(srv.id)}
                className={`w-full text-left p-4 rounded-2xl transition-all duration-300 flex items-center justify-between border ${
                  selectedService === srv.id
                    ? 'bg-gold-500/20 border-gold-500 text-white shadow-lg'
                    : 'glass-card border-white/5 text-gray-300 hover:border-gold-500/30'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">{srv.icon}</span>
                  <span className="text-sm font-bold">{srv.name}</span>
                </div>
                <ArrowRight className={`w-4 h-4 transition-transform ${selectedService === srv.id ? 'translate-x-1 text-gold-400' : 'text-gray-500'}`} />
              </button>
            ))}
          </div>

          {/* Active Detail Showcase */}
          {(() => {
            const current = servicesList.find((s) => s.id === selectedService) || servicesList[0];
            return (
              <div className="lg:col-span-8 glass-card rounded-3xl p-8 gold-border space-y-8">
                <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-gold-500/20">
                  <Image
                    src={current.image}
                    alt={current.name}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/30 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
                    <div>
                      <span className="text-xs text-gold-400 font-bold uppercase tracking-widest">Selected Package</span>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-serif-title">{current.name}</h2>
                    </div>
                    <span className="bg-gold-500 text-dark-900 text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full">
                      {current.package}
                    </span>
                  </div>
                </div>

                <p className="text-gray-300 text-sm leading-relaxed">{current.desc}</p>

                <div className="space-y-4">
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider font-serif-title flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-gold-400" />
                    Key Package Deliverables:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {current.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/5 text-xs text-gray-200">
                        <Check className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-white/10">
                  <div>
                    <div className="text-xs text-gray-400">Have specific requirements?</div>
                    <div className="text-sm font-bold text-white">Call Founder Ajay for instant custom quote</div>
                  </div>
                  <Link
                    href={`/contact?service=${current.id}`}
                    className="btn-gold px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2"
                  >
                    <span>Inquire For {current.name}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );
          })()}

        </div>
      </section>

      {/* Standard Deliverables Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs text-gold-400 uppercase tracking-widest font-bold">Uncompromising Quality</span>
          <h2 className="text-3xl font-extrabold font-serif-title text-white">Every Shoot Includes</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {deliverables.map((d, i) => (
            <div key={i} className="glass-card p-6 rounded-2xl gold-border space-y-3 text-center">
              <div className="w-12 h-12 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-400 flex items-center justify-center mx-auto">
                <d.icon className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-white">{d.title}</h3>
              <p className="text-xs text-gray-400 leading-relaxed">{d.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs text-gold-400 font-bold uppercase tracking-widest">
            <HelpCircle className="w-4 h-4" />
            <span>Got Questions?</span>
          </div>
          <h2 className="text-3xl font-extrabold font-serif-title text-white">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-4">
          {[
            {
              q: 'Where is Sukhman Production studio located?',
              a: 'Our main office & studio is located near the Bus Stand in Barwala, Hisar, Haryana. You can visit us anytime for album samples & camera equipment preview.',
            },
            {
              q: 'How far in advance should we book our wedding shoot?',
              a: 'We recommend booking 2 to 4 months in advance during peak wedding season to secure your dates with Founder Ajay and senior cinematographers.',
            },
            {
              q: 'Do you travel outside Barwala and Hisar for destination shoots?',
              a: 'Yes! We travel across Haryana, Punjab, Delhi NCR, Rajasthan, and pan-India for destination weddings and pre-wedding films.',
            },
            {
              q: 'When do we receive our final album prints and videos?',
              a: 'Teaser reels are delivered within 7-10 days after the shoot. Complete master videos and flush-mount Canvera albums are delivered within 3-4 weeks.',
            },
          ].map((faq, idx) => (
            <div key={idx} className="glass-card p-6 rounded-2xl gold-border space-y-2">
              <h4 className="text-base font-bold text-white flex items-center gap-2">
                <span className="text-gold-400">Q.</span> {faq.q}
              </h4>
              <p className="text-xs text-gray-300 leading-relaxed pl-5">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
