import { motion } from 'motion/react';
import { ArrowRight, Coffee } from 'lucide-react';
import { IMAGES, MENU_ITEMS } from '../constants';
import { useCart } from 'react-use-cart';

interface HeroProps {
  onOpenCart: () => void;
  onOpenLocations: () => void;
}

export default function Hero({ onOpenCart, onOpenLocations }: HeroProps) {
  const { addItem, items, cartTotal, totalItems } = useCart();
  
  // Get 3 random items for the quick order
  const quickItems = MENU_ITEMS.slice(0, 3);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden px-6 md:px-10">
      {/* Background Text */}
      <div className="absolute inset-0 z-0 flex items-center justify-center overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-text whitespace-nowrap"
        >
          URBAN
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-[1.2fr_0.8fr] gap-12 lg:gap-20 items-center relative z-10 w-full">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="product-stage"
        >
          <h1 className="display-text mb-6">
            WAKE<br /> 
            <span className="text-urban-accent">UP THE</span>
            CITY.
          </h1>
          
          <p className="text-base md:text-lg text-urban-muted max-w-md mb-10 leading-relaxed font-medium">
            Industrial-strength caffeine for the modern minimalist. Sustainably sourced, roasted in the heart of the concrete jungle.
          </p>

          <div className="flex gap-4">
            <motion.a
              href="#menu"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex-1 text-center px-6 py-4 bg-urban-accent text-white rounded-xl font-black text-sm uppercase tracking-wider shadow-[0_10px_20px_rgba(255,95,31,0.3)] transition-all"
            >
              Order Now
            </motion.a>
            <motion.a
              href="#process"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex-1 text-center px-6 py-4 border border-white/10 rounded-xl font-black text-sm uppercase tracking-wider transition-all hover:bg-white/5"
            >
              Our Process
            </motion.a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          <div className="order-card">
            <button 
              onClick={onOpenLocations}
              className="absolute -top-4 left-8 bg-urban-accent text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider hover:brightness-110 transition-all cursor-pointer z-20"
            >
              Now Open: 4th Ave District
            </button>
            
            <div className="flex justify-between items-center mb-8 pt-2">
              <h2 className="text-[14px] uppercase tracking-[2px] font-semibold text-urban-muted">Quick Order</h2>
              <div className="text-[11px] text-urban-muted font-bold">{totalItems} ITEMS IN CART</div>
            </div>

            <div className="space-y-4 mb-8">
              {quickItems.map((item, i) => (
                <div 
                  key={i} 
                  onClick={() => addItem(item as any)}
                  className="flex justify-between items-center p-4 bg-white/[0.03] rounded-xl hover:bg-urban-accent/10 transition-colors cursor-pointer group"
                >
                  <div>
                    <h3 className="font-bold text-sm group-hover:text-urban-accent transition-colors">{item.name}</h3>
                    <p className="text-[11px] text-urban-muted">{item.category} • Fresh Roast</p>
                  </div>
                  <div className="font-black text-urban-accent">${item.price.toFixed(2)}</div>
                </div>
              ))}
            </div>

            <div className="border-t border-urban-border pt-6 mt-auto">
              <div className="flex justify-between items-center mb-6">
                <span className="font-bold text-lg">Total</span>
                <span className="text-2xl font-black">${cartTotal.toFixed(2)}</span>
              </div>
              <button 
                onClick={() => {
                  if (totalItems > 0) {
                    onOpenCart();
                  } else {
                    const el = document.getElementById('menu');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="w-full py-5 bg-urban-accent text-white rounded-xl font-black text-sm uppercase tracking-wider shadow-[0_10px_20px_rgba(255,95,31,0.3)] hover:brightness-110 transition-all"
              >
                {totalItems > 0 ? 'Review Order' : 'Start Ordering'}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
