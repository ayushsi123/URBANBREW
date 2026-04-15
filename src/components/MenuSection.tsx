import { motion, useMotionValue, useTransform, useSpring } from 'motion/react';
import { Plus, Star } from 'lucide-react';
import { useCart } from 'react-use-cart';
import { MENU_ITEMS } from '../constants';
import { MenuItem } from '../types';
import React, { useState, useRef } from 'react';
import { cn } from '../lib/utils';

export default function MenuSection() {
  const { addItem } = useCart();
  const [activeCategory, setActiveCategory] = useState<'all' | 'coffee' | 'tea' | 'pastry' | 'food'>('all');

  const categories = [
    { id: 'all', label: 'All' },
    { id: 'coffee', label: 'Coffee' },
    { id: 'tea', label: 'Tea' },
    { id: 'pastry', label: 'Pastries' },
    { id: 'food', label: 'Food' },
  ];

  const filteredItems = activeCategory === 'all' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.215, 0.61, 0.355, 1]
      }
    }
  };

  return (
    <section id="menu" className="py-20 md:py-32 px-6 md:px-10 bg-urban-black overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12 md:mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4">THE MENU</h2>
            <p className="text-urban-muted max-w-md font-medium">
              Industrial-strength caffeine for the modern minimalist. Sustainably sourced.
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap gap-3"
          >
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as any)}
                className={cn(
                  "px-8 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all",
                  activeCategory === cat.id 
                    ? "bg-urban-accent text-white shadow-[0_10px_20px_rgba(255,95,31,0.3)]" 
                    : "bg-white/5 text-urban-muted hover:bg-white/10"
                )}
              >
                {cat.label}
              </button>
            ))}
          </motion.div>
        </div>

        <motion.div 
          key={activeCategory}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-10"
        >
          {filteredItems.map((item) => (
            <motion.div key={item.id} variants={itemVariants}>
              <MenuCard item={item} onAdd={() => addItem(item as any)} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function MenuCard({ item, onAdd }: { item: MenuItem; onAdd: () => void }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative bg-urban-surface border border-urban-border rounded-[24px] overflow-hidden transition-all duration-500 hover:border-urban-accent/50"
    >
      <div 
        style={{ transform: "translateZ(50px)" }}
        className="aspect-[4/5] overflow-hidden relative"
      >
        <img 
          src={item.image} 
          alt={item.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 hover:grayscale"
          referrerPolicy="no-referrer"
        />
        
        {/* Branded Watermark/Label */}
        <div className="absolute bottom-4 right-4 z-20">
          <div className="bg-urban-black/80 backdrop-blur-sm border border-white/10 px-3 py-1 rounded-md">
            <span className="text-[8px] font-black uppercase tracking-[2px] text-white/60">
              URBAN<span className="text-urban-accent">.</span>BREW
            </span>
          </div>
        </div>

        {item.isPopular && (
          <div className="absolute top-4 left-4 bg-urban-accent text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider shadow-lg">
            POPULAR
          </div>
        )}
        <div className="absolute inset-0 bg-urban-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.stopPropagation();
              onAdd();
            }}
            className="bg-urban-accent text-white p-5 rounded-full shadow-2xl"
          >
            <Plus size={24} />
          </motion.button>
        </div>
      </div>
      
      <div 
        style={{ transform: "translateZ(30px)" }}
        className="p-8"
      >
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-black text-lg uppercase tracking-tight leading-tight group-hover:text-urban-accent transition-colors">{item.name}</h3>
          <span className="font-black text-urban-accent">
            ${item.price.toFixed(2)}
          </span>
        </div>
        <p className="text-xs text-urban-muted font-medium line-clamp-2">
          {item.description}
        </p>
      </div>
    </motion.div>
  );
}
