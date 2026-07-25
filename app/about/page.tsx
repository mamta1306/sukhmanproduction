import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Camera, Award, ShieldCheck, Heart, Sparkles, Phone, Video, Cpu, Aperture, MapPin } from 'lucide-react';

export default function AboutPage() {
  const gear = [
    { title: 'Sony FX3 & FX6 Cinema Cameras', desc: 'Full-frame 4K 120fps recording with cinema color profiles for cinematic depth.' },
    { title: 'DJI Mavic 3 Cine Drones', desc: 'Hasselblad 5.1K aerial video capture for grand varmala & outdoor pre-weddings.' },
    { title: 'Profoto & Godox Lighting', desc: 'High-speed studio flashes & continuous softbox lights for high fashion portraits.' },
    { title: 'DaVinci Resolve Color Suite', desc: 'Hollywood-standard 10-bit color grading and master audio mixing.' },
  ];

  const values = [
    { icon: Heart, title: 'Authentic Emotion', desc: 'We capture unscripted smiles, teary-eyed warm hugs, and genuine laughter.' },
    { icon: Sparkles, title: 'Cinematic Aesthetics', desc: 'Every frame is lighting-crafted with golden ratio composition and rich colors.' },
    { icon: ShieldCheck, title: 'Reliability & Punctuality', desc: 'Guaranteed on-time arrival, shoot discipline, and prompt album delivery.' },
  ];

  return (
    <div className="space-y-[150px] pb-20 pt-[100px]">
      
      {/* Header */}
      <section className="relative max-w-7xl mx-auto w-full min-h-[40vh] sm:min-h-[50vh] flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8 rounded-3xl overflow-hidden gold-border shadow-2xl">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/pre_wedding.png"
            alt="About Hero"
            fill
            className="object-cover opacity-25"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/50 to-transparent" />
        </div>
        <div className="relative z-10 space-y-4 max-w-3xl mx-auto p-6">
          <span className="text-xs text-gold-400 uppercase tracking-widest font-bold block mb-2">Behind The Lens</span>
          <h1 className="text-4xl sm:text-6xl font-extrabold font-serif-title text-white mb-[16px]">
            About <span className="gold-gradient-text">Sukhman Production</span>
          </h1>
          <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
            Barwala & Hisar's trusted photography studio, dedicated to preserving life's most precious celebrations into timeless cinematic art. With over 8 years of industry experience and a passion for storytelling, our award-winning team turns fleeting moments into lifelong memories you will cherish forever.
          </p>
        </div>
      </section>

      {/* Founder Story */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 relative h-96 sm:h-[450px] rounded-3xl overflow-hidden gold-border">
            <Image
              src="/images/founder_ajay.png"
              alt="Founder Ajay Sukhman Production"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-900/90 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <span className="text-xs text-gold-400 uppercase tracking-widest font-bold">Founder & Creative Director</span>
              <h3 className="text-2xl font-bold text-white mb-[16px]">Ajay</h3>
              <p className="text-xs text-gray-300">Sukhman Production Studio, Barwala</p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs text-gold-400 uppercase tracking-widest font-bold block mb-2">Our Journey</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-serif-title text-white mb-[16px]">
              Passion For Perfection, Driven By Emotion
            </h2>

            <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
              <p>
                Founded by <strong className="text-white">Ajay</strong>, Sukhman Production started with a single vision: to elevate photography from simple picture-taking into a deeply emotional, cinematic storytelling experience.
              </p>
              <p>
                Over the past 8+ years, we have grown into one of Haryana’s most requested studios, serving hundreds of families across Barwala, Hisar, Hansi, Jind, and destination venues across India.
              </p>
              <p>
                Whether it is the grand Varmala of a royal wedding, the intimate laughter of a pre-wedding shoot, or the soft smile of a newborn baby, we handle every assignment with artistic care and state-of-the-art technology.
              </p>
            </div>

            <div className="mt-[34px] flex flex-wrap gap-4">
              <a href="tel:9991922442" className="btn-gold px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>Talk to Ajay (9991922442)</span>
              </a>
              <Link href="/contact" className="btn-glass px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider">
                Visit Barwala Studio
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* Equipment Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center">
          <span className="text-xs text-gold-400 uppercase tracking-widest font-bold block mb-2">High-End Cinema Gear</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-serif-title text-white mb-[16px]">
            Our Studio Technology
          </h2>
          <p className="text-gray-400 text-xs sm:text-sm max-w-xl mx-auto">
            We invest in top-tier industry equipment so your wedding films look like high-budget movies.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {gear.map((g, idx) => (
            <div key={idx} className="glass-card p-6 rounded-2xl gold-border space-y-3">
              <div className="w-10 h-10 rounded-xl bg-gold-500/10 border border-gold-500/30 text-gold-400 flex items-center justify-center">
                <Aperture className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white mb-[16px]">{g.title}</h3>
              <p className="text-xs text-gray-400 leading-relaxed">{g.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center">
          <span className="text-xs text-gold-400 uppercase tracking-widest font-bold block mb-2">Core Principles</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-serif-title text-white mb-[16px]">Why Families Choose Us</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((v, i) => (
            <div key={i} className="glass-card p-8 rounded-3xl gold-border space-y-4 text-center">
              <div className="w-14 h-14 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-400 flex items-center justify-center mx-auto">
                <v.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-white mb-[16px]">{v.title}</h3>
              <p className="text-xs text-gray-400 leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}

