'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import { Phone, MapPin, Mail, Clock, Send, MessageCircle, CheckCircle } from 'lucide-react';

export default function ContactPage() {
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
    
    // Also generate direct WhatsApp redirect link
    const waText = `New Booking Request from Website:\nName: ${formData.name}\nPhone: ${formData.phone}\nService: ${formData.service}\nDate: ${formData.date}\nCity/Location: ${formData.city}\nDetails: ${formData.message}`;
    const waUrl = `https://wa.me/919991922442?text=${encodeURIComponent(waText)}`;
    
    setTimeout(() => {
      window.open(waUrl, '_blank');
    }, 1200);
  };

  return (
    <div className="space-y-[150px] pb-20 pt-[100px]">
      
      {/* Header */}
      <section className="relative max-w-7xl mx-auto w-full min-h-[40vh] sm:min-h-[50vh] flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8 rounded-3xl overflow-hidden gold-border shadow-2xl">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/commercial_event.png"
            alt="Contact Hero"
            fill
            className="object-cover opacity-25"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/50 to-transparent" />
        </div>
        <div className="relative z-10 space-y-4 max-w-3xl mx-auto p-6">
          <span className="text-xs text-gold-400 uppercase tracking-widest font-bold block mb-2">Get In Touch</span>
          <h1 className="text-4xl sm:text-6xl font-extrabold font-serif-title text-white mb-[16px]">
            Book Your <span className="gold-gradient-text">Shoot</span>
          </h1>
          <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
            Have an upcoming wedding, pre-wedding, or family celebration? Fill out the form or reach out directly to Founder Ajay. Our dedicated team is available 24/7 to discuss your vision, provide instant customized quotes, and ensure your dream shoot becomes a stunning reality without any hassle.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Contact Details Column */}
          <div className="lg:col-span-5 space-y-8">
            <div className="glass-card p-8 rounded-3xl gold-border space-y-6">
              <h3 className="text-2xl font-bold font-serif-title text-white mb-[16px]">Studio Information</h3>

              <ul className="space-y-6 text-sm">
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
                      +91 9991922442 (Founder Ajay)
                    </a>
                  </div>
                </li>
              </ul>

              <div className="mt-[34px] pt-4 border-t border-white/10 flex items-center gap-4">
                <a
                  href="https://wa.me/919991922442"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full btn-gold py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat directly on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7 glass-card p-8 sm:p-10 rounded-3xl gold-border">
            <h3 className="text-2xl font-bold font-serif-title text-white mb-[16px]">Send Shoot Inquiry</h3>
            <p className="text-xs text-gray-400 mb-6">Fill in details for instant quote and date availability.</p>

            {submitted ? (
              <div className="p-8 rounded-2xl bg-gold-500/10 border border-gold-500/30 text-center space-y-4">
                <CheckCircle className="w-12 h-12 text-gold-400 mx-auto" />
                <h4 className="text-xl font-bold text-white mb-[16px]">Thank You! Inquiry Sent</h4>
                <p className="text-xs text-gray-300">
                  We are redirecting you to WhatsApp to connect directly with Founder Ajay...
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-gray-300">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-gold-400 transition-colors"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-gray-300">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="Enter 10-digit mobile number"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-gold-400 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-gray-300">Select Service *</label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full bg-dark-900 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-gold-400 transition-colors"
                    >
                      <option value="Wedding Shoot">Wedding Shoot</option>
                      <option value="Pre Wedding Shoot">Pre Wedding Shoot</option>
                      <option value="Maternity Shoot">Maternity Shoot</option>
                      <option value="Birthday Shoot">Birthday Shoot</option>
                      <option value="Baby Shoot">Baby Shoot</option>
                      <option value="Event Shoot">Event Shoot</option>
                      <option value="Commercial Shoot">Commercial Shoot</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-gray-300">Event Date</label>
                    <input
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-gold-400 transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-300">Shoot Location / City</label>
                  <input
                    type="text"
                    placeholder="e.g. Barwala, Hisar, Hansi, Jind..."
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-gold-400 transition-colors"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-300">Additional Details / Special Requests</label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your shoot requirements, drone preferences, album choices..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-gold-400 transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full btn-gold py-4 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 mt-[34px]"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Inquiry & Connect On WhatsApp</span>
                </button>
              </form>
            )}
          </div>

        </div>
      </section>

    </div>
  );
}
