import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingBag, Trash2, Plus, Minus, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useCart } from 'react-use-cart';
import { useState, useEffect } from 'react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const {
    isEmpty,
    items,
    cartTotal,
    updateItemQuantity,
    removeItem,
    emptyCart,
  } = useCart();

  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      const timer = setTimeout(() => setIsSuccess(false), 500);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const handleCheckout = () => {
    setIsSuccess(true);
    setTimeout(() => {
      emptyCart();
    }, 500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-urban-surface z-[70] shadow-2xl flex flex-col border-l border-urban-border"
          >
            <div className="p-8 border-b border-urban-border flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ShoppingBag className="text-urban-accent" />
                <h2 className="text-xl font-black uppercase tracking-tight">Your Order</h2>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors">
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 relative">
              <AnimatePresence mode="wait">
                {isSuccess ? (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="h-full flex flex-col items-center justify-center text-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', damping: 12, stiffness: 200, delay: 0.2 }}
                    >
                      <CheckCircle2 size={80} className="text-urban-accent mb-6" />
                    </motion.div>
                    <h3 className="text-2xl font-black uppercase tracking-tight mb-2">Order Confirmed!</h3>
                    <p className="text-urban-muted font-medium mb-8">
                      Your brew will be ready for pickup in 10-15 minutes at our 4th Ave District location.
                    </p>
                    <button 
                      onClick={onClose}
                      className="px-10 py-4 bg-urban-accent text-white rounded-xl font-black uppercase tracking-widest text-xs shadow-lg"
                    >
                      Got it
                    </button>
                  </motion.div>
                ) : isEmpty ? (
                  <motion.div 
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="h-full flex flex-col items-center justify-center text-center opacity-40"
                  >
                    <ShoppingBag size={64} className="mb-4" />
                    <p className="text-lg font-black uppercase tracking-widest">Your bag is empty</p>
                    <button 
                      onClick={onClose}
                      className="mt-4 text-urban-accent font-black uppercase tracking-widest hover:underline"
                    >
                      Start adding items
                    </button>
                  </motion.div>
                ) : (
                  <motion.div 
                    key="items"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-8"
                  >
                    {items.map((item) => (
                      <div key={item.id} className="flex gap-4">
                        <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 border border-urban-border relative">
                          <img 
                            src={item.image} 
                            alt={item.name} 
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                          {/* Branded Watermark */}
                          <div className="absolute bottom-1 right-1">
                            <span className="text-[5px] font-black uppercase tracking-[1px] text-white/40">
                              URBAN.BREW
                            </span>
                          </div>
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between mb-1">
                            <h4 className="font-black uppercase tracking-tight text-sm">{item.name}</h4>
                            <button 
                              onClick={() => removeItem(item.id)}
                              className="text-urban-muted hover:text-urban-accent transition-colors"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                          <p className="text-xs text-urban-muted mb-3 font-bold">${item.price.toFixed(2)}</p>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3 bg-white/5 rounded-lg px-3 py-1">
                              <button 
                                onClick={() => updateItemQuantity(item.id, (item.quantity ?? 0) - 1)}
                                className="hover:text-urban-accent transition-colors"
                              >
                                <Minus size={14} />
                              </button>
                              <span className="text-xs font-black w-4 text-center">{item.quantity}</span>
                              <button 
                                onClick={() => updateItemQuantity(item.id, (item.quantity ?? 0) + 1)}
                                className="hover:text-urban-accent transition-colors"
                              >
                                <Plus size={14} />
                              </button>
                            </div>
                            <span className="font-black text-sm text-urban-accent">
                              ${((item.price ?? 0) * (item.quantity ?? 0)).toFixed(2)}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {!isEmpty && !isSuccess && (
              <div className="p-8 bg-urban-black border-t border-urban-border space-y-6">
                <div className="flex justify-between items-center text-lg font-black uppercase tracking-tight">
                  <span>Total</span>
                  <span className="text-3xl font-black text-urban-accent">${cartTotal.toFixed(2)}</span>
                </div>
                <p className="text-[10px] text-urban-muted text-center font-bold uppercase tracking-widest">
                  Taxes and fees calculated at checkout.
                </p>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-5 bg-urban-accent text-white rounded-xl font-black text-sm uppercase tracking-wider shadow-[0_10px_20px_rgba(255,95,31,0.3)]"
                  onClick={handleCheckout}
                >
                  Confirm Pickup
                </motion.button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
