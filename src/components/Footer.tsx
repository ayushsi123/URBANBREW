import React from 'react';
import { motion } from 'motion/react';
import { Instagram, Twitter, Facebook, Mail, MapPin, Phone } from 'lucide-react';

interface FooterProps {
  onNewsletter: () => void;
}

export default function Footer({ onNewsletter }: FooterProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNewsletter();
  };

  return (
    <footer className="bg-urban-black text-white py-20 md:py-32 px-6 md:px-10 border-t border-urban-border">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
        <div className="space-y-8">
          <h2 className="text-3xl font-black tracking-tighter uppercase">URBAN<span className="text-urban-accent">.</span>BREW</h2>
          <p className="text-urban-muted leading-relaxed font-medium">
            Industrial-strength caffeine for the modern minimalist. Sustainably sourced, roasted in the heart of the concrete jungle.
          </p>
          <div className="flex gap-4">
            {[
              { Icon: Instagram, href: 'https://instagram.com' },
              { Icon: Twitter, href: 'https://twitter.com' },
              { Icon: Facebook, href: 'https://facebook.com' }
            ].map(({ Icon, href }, i) => (
              <motion.a
                key={i}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -5, color: '#FF5F1F' }}
                className="p-3 border border-white/10 rounded-xl transition-colors bg-white/5"
              >
                <Icon size={20} />
              </motion.a>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          <h4 className="font-black uppercase tracking-widest text-xs text-urban-muted">Quick Links</h4>
          <ul className="space-y-4 font-bold text-sm">
            {[
              { name: 'Menu', href: '#menu' },
              { name: 'Our Story', href: '#story' },
              { name: 'Locations', href: '#locations' },
              { name: 'Careers', href: '#join' },
              { name: 'Wholesale', href: '#join' }
            ].map((link) => (
              <li key={link.name}>
                <a href={link.href} className="hover:text-urban-accent transition-colors uppercase tracking-tight">{link.name}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-8">
          <h4 className="font-black uppercase tracking-widest text-xs text-urban-muted">Contact Us</h4>
          <ul className="space-y-6 text-sm font-bold">
            <li className="flex items-start gap-3">
              <MapPin size={20} className="text-urban-accent flex-shrink-0" />
              <a 
                href="https://maps.google.com/?q=123+Industrial+Ave+NY+10001" 
                target="_blank" 
                rel="noopener noreferrer"
                className="uppercase tracking-tight hover:text-urban-accent transition-colors"
              >
                123 Industrial Ave, <br />Roastery District, NY 10001
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={20} className="text-urban-accent flex-shrink-0" />
              <a href="tel:5551234567" className="uppercase tracking-tight hover:text-urban-accent transition-colors">(555) 123-4567</a>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={20} className="text-urban-accent flex-shrink-0" />
              <a href="mailto:hello@urbanbrew.coffee" className="uppercase tracking-tight hover:text-urban-accent transition-colors">hello@urbanbrew.coffee</a>
            </li>
          </ul>
        </div>

        <div id="newsletter" className="space-y-8">
          <h4 className="font-black uppercase tracking-widest text-xs text-urban-muted">Newsletter</h4>
          <p className="text-urban-muted text-sm font-medium">
            Join our urban community for exclusive roasts and events.
          </p>
          <form onSubmit={handleSubmit} className="relative">
            <input 
              required
              type="email" 
              placeholder="YOUR EMAIL" 
              className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-6 text-xs font-black uppercase tracking-widest focus:outline-none focus:border-urban-accent transition-colors"
            />
            <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 bg-urban-accent text-white text-[10px] font-black py-2.5 px-5 rounded-lg hover:brightness-110 transition-all uppercase tracking-widest">
              JOIN
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-32 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-black uppercase tracking-[2px] text-urban-muted">
        <p>© 2024 URBAN.BREW CO. ALL RIGHTS RESERVED.</p>
        <div className="flex gap-10">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
