/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { CartProvider } from 'react-use-cart';
import { motion } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';
import { IMAGES } from './constants';
import { ArrowRight } from 'lucide-react';
import InquiryModal from './components/InquiryModal';

export default function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [inquiryType, setInquiryType] = useState<'careers' | 'wholesale' | 'locations' | 'newsletter' | null>(null);

  return (
    <CartProvider>
      <div className="min-h-screen bg-urban-black selection:bg-urban-accent selection:text-white">
        <Navbar onOpenCart={() => setIsCartOpen(true)} />
        
        <main>
          <Hero 
            onOpenCart={() => setIsCartOpen(true)} 
            onOpenLocations={() => setInquiryType('locations')}
          />

          {/* Story Section */}
          <section id="story" className="py-20 md:py-32 px-6 md:px-10 bg-urban-black">
            <div className="max-w-7xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                <div className="order-2 lg:order-1">
                  <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-8 leading-tight">
                    OUR <span className="text-urban-accent">STORY.</span>
                  </h2>
                  <p className="text-base md:text-lg text-urban-muted leading-relaxed font-medium mb-8">
                    Born in the heart of the industrial district, URBAN.BREW was founded on a simple principle: coffee should be as bold as the city that drinks it. 
                  </p>
                  <p className="text-base md:text-lg text-urban-muted leading-relaxed font-medium">
                    We started in a small warehouse with a single roaster and a vision to redefine the urban coffee experience. Today, we continue to push the boundaries of flavor and design, one cup at a time.
                  </p>
                </div>
                <motion.div 
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="order-1 lg:order-2 relative"
                >
                  <div className="aspect-square rounded-[3rem] overflow-hidden border border-urban-border relative group">
                    <img 
                      src={IMAGES.HERO} 
                      alt="Roastery" 
                      className="w-full h-full object-cover hover:grayscale transition-all duration-700"
                      referrerPolicy="no-referrer"
                    />
                    {/* Branded Label */}
                    <div className="absolute bottom-8 right-8">
                      <div className="bg-urban-black/80 backdrop-blur-md border border-white/10 px-6 py-3 rounded-xl">
                        <span className="text-xs font-black uppercase tracking-[4px] text-white">
                          URBAN<span className="text-urban-accent">.</span>BREW
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>
          
          {/* Process Section */}
          <section id="process" className="py-20 md:py-32 px-6 md:px-10 overflow-hidden bg-urban-black">
            <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl border border-urban-border group">
                  <img 
                    src={IMAGES.MACCHIATO} 
                    alt="Caramel Macchiato" 
                    className="w-full h-[500px] object-cover group-hover:grayscale transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                  {/* Branded Label */}
                  <div className="absolute bottom-8 right-8">
                    <div className="bg-urban-black/80 backdrop-blur-md border border-white/10 px-6 py-3 rounded-xl">
                      <span className="text-xs font-black uppercase tracking-[4px] text-white">
                        URBAN<span className="text-urban-accent">.</span>BREW
                      </span>
                    </div>
                  </div>
                </div>
                <div className="absolute -top-12 -left-12 w-64 h-64 bg-urban-accent/10 rounded-full blur-3xl -z-10" />
              </motion.div>

              <div className="space-y-10">
                <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-tight">
                  ROASTED WITH <br />
                  <span className="text-urban-accent">INDUSTRIAL</span> PRECISION.
                </h2>
                <p className="text-base md:text-lg text-urban-muted leading-relaxed font-medium">
                  Our roasting process is a blend of science and soul. We use state-of-the-art 
                  technology to monitor every bean, ensuring a consistent, bold profile that 
                  captures the energy of the city.
                </p>
                <div className="grid grid-cols-2 gap-12">
                  <div>
                    <h4 className="font-black text-4xl mb-2">100%</h4>
                    <p className="text-[10px] text-urban-muted uppercase font-black tracking-[2px]">Ethical Sourcing</p>
                  </div>
                  <div>
                    <h4 className="font-black text-4xl mb-2">24H</h4>
                    <p className="text-[10px] text-urban-muted uppercase font-black tracking-[2px]">Freshness Guarantee</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <MenuSection />

          {/* Join Us Section */}
          <section id="join" className="py-20 md:py-32 px-6 md:px-10 bg-urban-black border-t border-urban-border">
            <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 md:gap-16">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="p-12 rounded-[2rem] bg-urban-surface border border-urban-border group hover:border-urban-accent transition-colors"
              >
                <h3 className="text-3xl md:text-4xl font-black uppercase tracking-tighter mb-6">Careers</h3>
                <p className="text-urban-muted mb-8 font-medium">
                  Join our team of passionate baristas and roasters. We're always looking for urban explorers who love coffee as much as we do.
                </p>
                <button 
                  onClick={() => setInquiryType('careers')}
                  className="text-urban-accent font-black uppercase tracking-widest text-xs flex items-center gap-2 group-hover:gap-4 transition-all"
                >
                  VIEW OPENINGS <ArrowRight size={16} />
                </button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="p-12 rounded-[2rem] bg-urban-surface border border-urban-border group hover:border-urban-accent transition-colors"
              >
                <h3 className="text-3xl md:text-4xl font-black uppercase tracking-tighter mb-6">Wholesale</h3>
                <p className="text-urban-muted mb-8 font-medium">
                  Bring the URBAN.BREW experience to your office, cafe, or restaurant. Premium beans, roasted fresh and delivered to your door.
                </p>
                <button 
                  onClick={() => setInquiryType('wholesale')}
                  className="text-urban-accent font-black uppercase tracking-widest text-xs flex items-center gap-2 group-hover:gap-4 transition-all"
                >
                  PARTNER WITH US <ArrowRight size={16} />
                </button>
              </motion.div>
            </div>
          </section>

          {/* Locations Section */}
          <section id="locations" className="relative py-24 md:py-40 px-6 md:px-10 bg-urban-surface text-white overflow-hidden border-y border-urban-border">
            <div className="absolute inset-0 opacity-10">
              <img 
                src={IMAGES.SPLASH} 
                alt="Coffee Splash" 
                className="w-full h-full object-cover grayscale"
                referrerPolicy="no-referrer"
              />
            </div>
            
            <div className="max-w-7xl mx-auto relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="max-w-2xl"
              >
                <h2 className="text-4xl md:text-7xl font-black uppercase tracking-tighter mb-6 md:mb-8 leading-tight">
                  THE URBAN <br />
                  <span className="text-urban-accent">EXPERIENCE.</span>
                </h2>
                <p className="text-base md:text-xl text-urban-muted mb-8 md:mb-12 leading-relaxed font-medium">
                  More than just a coffee shop. A space for creators, thinkers, and city dwellers 
                  to find their rhythm in the concrete jungle.
                </p>
                <button 
                  onClick={() => setInquiryType('locations')}
                  className="w-full md:w-auto px-10 py-5 bg-urban-accent text-white rounded-xl font-black text-sm uppercase tracking-widest hover:brightness-110 transition-all shadow-[0_10px_20px_rgba(255,95,31,0.3)]"
                >
                  Find a Location
                </button>
              </motion.div>
            </div>
          </section>
        </main>

        <Footer onNewsletter={() => setInquiryType('newsletter')} />
        
        <CartDrawer 
          isOpen={isCartOpen} 
          onClose={() => setIsCartOpen(false)} 
        />

        <InquiryModal 
          isOpen={!!inquiryType}
          type={inquiryType || 'newsletter'}
          onClose={() => setInquiryType(null)}
        />
      </div>
    </CartProvider>
  );
}
