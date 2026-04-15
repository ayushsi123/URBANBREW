import { motion } from 'motion/react';
import { ShoppingBag, Menu as MenuIcon, X } from 'lucide-react';
import { useState } from 'react';
import { useCart } from 'react-use-cart';
import { cn } from '../lib/utils';

interface NavbarProps {
  onOpenCart: () => void;
}

export default function Navbar({ onOpenCart }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { totalItems } = useCart();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 md:px-10 py-6 md:py-10">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2"
        >
          <span className="text-2xl font-black tracking-tighter uppercase">URBAN<span className="text-urban-accent">.</span>BREW</span>
        </motion.div>

        <div className="hidden md:flex items-center gap-8">
          {['Story', 'Menu', 'Locations', 'Process'].map((item, i) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="nav-link hover:text-urban-accent transition-colors"
            >
              {item}
            </motion.a>
          ))}
          <motion.button
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            onClick={() => {
              const el = document.getElementById('menu');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="nav-link text-urban-accent"
          >
            Order Now
          </motion.button>
        </div>

        <div className="flex items-center gap-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onOpenCart}
            className="relative p-2 hover:bg-white/5 rounded-full transition-colors"
          >
            <ShoppingBag size={20} />
            {totalItems > 0 && (
              <span className="absolute top-0 right-0 bg-urban-accent text-white text-[10px] font-black w-4 h-4 flex items-center justify-center rounded-full">
                {totalItems}
              </span>
            )}
          </motion.button>
          
          <button 
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={20} /> : <MenuIcon size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-20 left-6 right-6 bg-urban-surface border border-urban-border rounded-2xl p-8 shadow-2xl z-[60]"
        >
          <div className="flex flex-col gap-6">
            {['Story', 'Menu', 'Locations', 'Process'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setIsMenuOpen(false)}
                className="text-xl font-black uppercase tracking-tighter hover:text-urban-accent transition-colors"
              >
                {item}
              </a>
            ))}
            <button
              onClick={() => {
                setIsMenuOpen(false);
                const el = document.getElementById('menu');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-xl font-black uppercase tracking-tighter text-urban-accent text-left"
            >
              Order Now
            </button>
          </div>
        </motion.div>
      )}
    </nav>
  );
}
