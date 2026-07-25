import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppCTA from '@/components/WhatsAppCTA';

export const metadata: Metadata = {
  title: 'Sukhman Production | Premium Photo Studio in Barwala, Hisar',
  description:
    'Sukhman Production is a premier photography & videography studio in Barwala, Hisar led by Founder Ajay. Specializing in Wedding Shoots, Pre-Weddings, Maternity, Baby, Birthday, Event, and Commercial photography.',
  keywords: [
    'Sukhman Production',
    'Photo Studio Barwala',
    'Best Wedding Photographer Hisar',
    'Pre Wedding Shoot Barwala',
    'Ajay Photographer',
    'Maternity Shoot Hisar',
    'Baby Shoot Barwala',
    'Commercial Photography Haryana',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen flex flex-col justify-between selection:bg-gold-500 selection:text-black">
        <Navbar />
        <main className="flex-grow pt-20">{children}</main>
        <Footer />
        <WhatsAppCTA />
      </body>
    </html>
  );
}
