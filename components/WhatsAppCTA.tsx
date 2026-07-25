'use client';
import React from 'react';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppCTA() {
  const whatsappUrl = `https://wa.me/919991922442?text=${encodeURIComponent(
    'Hello Ajay! I visited Sukhman Production website and would like to inquire about booking a shoot.'
  )}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-3 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 group border border-emerald-400/30"
      aria-label="Chat on WhatsApp"
    >
      <div className="relative">
        <MessageCircle className="w-6 h-6 fill-current" />
        <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-green-300 rounded-full animate-ping" />
      </div>
      <span className="text-xs font-bold uppercase tracking-wider hidden sm:inline">
        Chat on WhatsApp
      </span>
    </a>
  );
}
