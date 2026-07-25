'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Camera, Sparkles, Heart, Award, ArrowRight, Phone, MapPin, CheckCircle, Star, Users, Send, MessageCircle, Mail } from 'lucide-react';

export default function Home() {
  const services = [
    {
      title: 'Wedding Shoot',
      desc: 'Royal wedding cinema, varmala highlights, candid moments & luxury photobooks.',
      tag: 'Most Popular',
      href: '/services#wedding',
    },
    {
      title: 'Pre Wedding Shoot',
      desc: 'Scenic outdoor locations, drone aerial shots & romantic music video edits.',
      tag: 'Trending',
      href: '/services#pre-wedding',
    },
    {
      title: 'Maternity Shoot',
      desc: 'Graceful glow portraits with custom theme gowns & soft studio lighting.',
      href: '/services#maternity',
    },
    {
      title: 'Birthday Shoot',
      desc: 'Vibrant party highlights, cake smash setups & energetic video reels.',
      href: '/services#birthday',
    },
    {
      title: 'Baby Shoot',
      desc: 'Adorable newborn & toddler milestone photography with cozy props.',
      href: '/services#baby',
    },
    {
      title: 'Event Shoot',
      desc: 'Grand corporate events, anniversaries, stages & social celebrations.',
      href: '/services#event',
    },
    {
      title: 'Commercial Shoot',
      desc: 'Product photography, brand ads, fashion lookbooks & studio lighting.',
      href: '/services#commercial',
    },
  ];

  const stats = [
    { label: 'Shoots Completed', value: '1,200+' },
    { label: 'Years Experience', value: '8+ Years' },
    { label: 'Happy Families', value: '98%' },
    { label: '4K Cinema Edits', value: '500+' },
  ];

  const portfolioTeasers = [
    { title: 'Royal Destination Wedding', cat: 'Wedding', src: '/images/hero_wedding.png' },
    { title: 'Golden Hour Romance', cat: 'Pre-Wedding', src: '/images/pre_wedding.png' },
    { title: 'Newborn Milestone Glow', cat: 'Baby Shoot', src: '/images/baby_maternity.png' },
    { title: 'Stage & Concert Gala', cat: 'Commercial Event', src: '/images/commercial_event.png' },
  ];

  const teamMembers = [
    { name: 'Ajay', role: 'Founder & Master Photographer', src: '/images/founder_ajay.png' },
    { name: 'Rahul', role: 'Lead Cinematographer', src: '/images/hero_wedding.png' },
    { name: 'Amit', role: 'Senior Photo Editor', src: '/images/pre_wedding.png' },
    { name: 'Neha', role: 'Creative Director', src: '/images/baby_maternity.png' },
  ];

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: 'Wedding Shoot',
    date: '',
    city: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    
    const waText = `New Booking Request (Homepage):\nName: ${formData.name}\nPhone: ${formData.phone}\nService: ${formData.service}\nDate: ${formData.date}\nCity/Location: ${formData.city}\nDetails: ${formData.message}`;
    const waUrl = `https://wa.me/919991922442?text=${encodeURIComponent(waText)}`;
    
    setTimeout(() => {
      window.open(waUrl, '_blank');
    }, 1200);
  };

  return (
    <div className="space-y-[150px] pb-20">
      
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-12">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero_wedding.png"
            alt="Sukhman Production Wedding Shoot Showcase"
            fill
            priority
            className="object-cover object-center opacity-30 scale-105 transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/80 to-dark-900/60" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-gold-500/30 text-gold-400 text-xs font-semibold uppercase tracking-widest animate-pulse mb-6">
            <Sparkles className="w-4 h-4" />
            <span>Hisar & Barwala’s Premier Photography Studio</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold font-serif-title text-white tracking-tight leading-none mb-[16px]">
            <span className="gold-gradient-text">Timeless Stories</span> & Unfiltered Emotions
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-gray-300 font-light leading-relaxed">
            Welcome to <strong className="text-white font-semibold">Sukhman Production</strong> led by founder <strong className="text-gold-400 font-semibold">Ajay</strong>. We transform your precious moments into everlasting cinematic masterpieces.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mt-[34px]">
            <Link href="/portfolio" className="px-8 py-4 rounded-full btn-gold text-sm font-bold uppercase tracking-wider flex items-center gap-2">
              <span>Explore Portfolio</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/contact" className="px-8 py-4 rounded-full btn-glass text-sm font-bold uppercase tracking-wider">
              Book Shoot Consultation
            </Link>
          </div>


          {/* Quick info bar */}
          <div className="pt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {stats.map((st, i) => (
              <div key={i} className="glass-card p-4 rounded-2xl gold-border">
                <div className="text-2xl sm:text-3xl font-extrabold text-gold-400 font-serif-title">{st.value}</div>
                <div className="text-xs text-gray-400 uppercase tracking-wider mt-1">{st.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder Spotlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card rounded-3xl p-8 sm:p-12 gold-border grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 relative h-80 sm:h-96 rounded-2xl overflow-hidden border-2 border-gold-500/30 group">
            <Image
              src="/images/founder_ajay.png"
              alt="Founder Ajay Sukhman Production"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-900/90 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <span className="text-xs text-gold-400 uppercase tracking-widest font-bold">Studio Visionary</span>
              <h3 className="text-xl font-bold text-white">Ajay (Founder & Lead Director)</h3>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gold-400 mb-3">
              <Camera className="w-4 h-4" />
              <span>Behind The Lens</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-serif-title text-white mb-[16px]">
              "Every smile tells a story. Our passion is making it immortal."
            </h2>
            <p className="text-gray-300 text-sm leading-relaxed mb-6">
              At Sukhman Production, we believe that photography is not just about cameras—it’s about soul, light, and narrative. Under the direction of Ajay, our dedicated team uses state-of-the-art Sony FX cinema cameras and DJI drones to craft frames that touch your heart.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-medium text-gray-300">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-gold-400 shrink-0" />
                <span>4K Ultra HD & 10-Bit Color Grading</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-gold-400 shrink-0" />
                <span>Aerial Drone Videography Shots</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-gold-400 shrink-0" />
                <span>Premium Flush-Mount Canvera Albums</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-gold-400 shrink-0" />
                <span>On-Time Delivery & Raw Backups</span>
              </li>
            </ul>

            <div className="mt-[34px] flex items-center gap-4">
              <a href="tel:9991922442" className="btn-gold px-6 py-3 rounded-full text-xs uppercase tracking-wider font-bold inline-flex items-center gap-2">
                <Phone className="w-4 h-4" />
                Call Founder Ajay (9991922442)
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs text-gold-400 uppercase tracking-widest font-bold block mb-2">What We Offer</span>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-serif-title text-white mb-[16px]">
            Our Photography <span className="gold-gradient-text">Services</span>
          </h2>
          <p className="text-gray-400 text-sm">
            From royal weddings to commercial brand shoots, we provide comprehensive photography and videography packages in Barwala, Hisar.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((srv, idx) => (
            <div
              key={idx}
              className="glass-card rounded-2xl p-6 space-y-4 gold-border gold-border-hover transition-all duration-300 relative group flex flex-col justify-between"
            >
              <div className="space-y-3">
                {srv.tag && (
                  <span className="inline-block bg-gold-500/20 text-gold-400 text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full border border-gold-500/30">
                    {srv.tag}
                  </span>
                )}
                <h3 className="text-xl font-bold text-white group-hover:text-gold-400 transition-colors mb-[16px]">
                  {srv.title}
                </h3>
                <p className="text-gray-400 text-xs leading-relaxed">{srv.desc}</p>
              </div>

              <Link
                href={srv.href}
                className="inline-flex items-center gap-2 text-xs font-bold text-gold-400 hover:text-white transition-colors uppercase tracking-wider mt-[34px] pt-2"
              >
                <span>View Details & Packages</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </section>
      {/* My Latest Work Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-xs text-gold-400 uppercase tracking-widest font-bold block mb-2">Captured Moments</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-serif-title text-white mb-[16px]">
              My <span className="gold-gradient-text">Latest Work</span>
            </h2>
          </div>
          <Link href="/portfolio" className="btn-glass px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider self-start md:self-auto mt-[34px] md:mt-0">
            View Full Gallery
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {portfolioTeasers.map((pt, i) => (
            <div key={i} className="group relative h-80 rounded-2xl overflow-hidden glass-card gold-border">
              <Image
                src={pt.src}
                alt={pt.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
              <div className="absolute bottom-4 left-4 right-4 space-y-1">
                <span className="text-[10px] text-gold-400 uppercase tracking-widest font-bold px-2 py-0.5 rounded bg-dark-900/80 inline-block">
                  {pt.cat}
                </span>
                <h4 className="text-base font-bold text-white">{pt.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Our Best Team Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-xs text-gold-400 uppercase tracking-widest font-bold block mb-2">The Artists</span>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-serif-title text-white mb-[16px]">
            Our <span className="gold-gradient-text">Best Team</span>
          </h2>
          <p className="text-gray-400 text-sm max-w-2xl mx-auto">
            Meet the talented photographers, cinematographers, and editors behind Sukhman Production.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {teamMembers.map((member, i) => (
            <div key={i} className="glass-card rounded-2xl overflow-hidden gold-border group text-center">
              <div className="relative h-64 w-full">
                <Image
                  src={member.src}
                  alt={member.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h4 className="text-xl font-bold text-white mb-[16px]">{member.name}</h4>
                <p className="text-xs text-gold-400 uppercase tracking-widest font-bold">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card rounded-3xl p-8 sm:p-12 gold-border text-center space-y-8">
          <div className="space-y-2">
            <div className="flex justify-center gap-1 text-gold-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-current" />
              ))}
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold font-serif-title text-white">
              Loved By Couples & Families
            </h2>
          </div>

          <div className="max-w-3xl mx-auto italic text-gray-300 text-sm sm:text-base leading-relaxed">
            "Ajay sir and the entire team of Sukhman Production made our wedding shoot absolutely magical! From the pre-wedding shoot locations to our varmala video, every shot felt like a Bollywood movie. Highly recommended in Barwala and Hisar!"
          </div>

          <div className="text-xs font-bold uppercase tracking-wider text-gold-400">
            — Vikram & Neha (Hisar)
          </div>
        </div>
      </section>

      {/* Contact Us Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-8">
            <div className="glass-card p-8 rounded-3xl gold-border space-y-6">
              <span className="text-xs text-gold-400 uppercase tracking-widest font-bold block mb-2">Get In Touch</span>
              <h3 className="text-2xl sm:text-4xl font-bold font-serif-title text-white mb-[16px]">Contact <span className="gold-gradient-text">Us</span></h3>
              <p className="text-gray-300 text-sm">Have an upcoming celebration? We'd love to hear from you.</p>

              <ul className="space-y-6 text-sm mt-6">
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-400 flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-base mb-1">Office Address</h4>
                    <p className="text-gray-300 text-xs leading-relaxed">
                      Sukhman Production Studio<br />
                      Near Bus Stand, Barwala,<br />
                      Distt. Hisar, Haryana - 125121
                    </p>
                  </div>
                </li>
                <li className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-400 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-base mb-1">Call / WhatsApp</h4>
                    <a href="tel:9991922442" className="text-gold-400 font-extrabold text-sm hover:underline">
                      +91 9991922442
                    </a>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7 glass-card p-8 sm:p-10 rounded-3xl gold-border">
            <h3 className="text-2xl font-bold font-serif-title text-white mb-[16px]">Send Shoot Inquiry</h3>
            {submitted ? (
              <div className="p-8 rounded-2xl bg-gold-500/10 border border-gold-500/30 text-center space-y-4">
                <CheckCircle className="w-12 h-12 text-gold-400 mx-auto" />
                <h4 className="text-xl font-bold text-white mb-[16px]">Thank You! Inquiry Sent</h4>
                <p className="text-xs text-gray-300">
                  Redirecting to WhatsApp to connect directly with Founder Ajay...
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-gray-300">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-gold-400"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-gray-300">Phone *</label>
                    <input
                      type="tel"
                      required
                      placeholder="Your mobile number"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-gold-400"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-gray-300">Service *</label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full bg-dark-900 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-gold-400"
                    >
                      <option>Wedding Shoot</option>
                      <option>Pre Wedding Shoot</option>
                      <option>Maternity Shoot</option>
                      <option>Event Shoot</option>
                      <option>Commercial Shoot</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-gray-300">Event Date</label>
                    <input
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-gold-400"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-300">Message</label>
                  <textarea
                    rows={3}
                    placeholder="Tell us about your requirements..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-gold-400"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full btn-gold py-4 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 mt-[34px]"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Inquiry</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

    </div>
  );
}
