import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, Send } from 'lucide-react';
import React, { useState } from 'react';

type InquiryType = 'careers' | 'wholesale' | 'locations' | 'newsletter';

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: InquiryType;
}

export default function InquiryModal({
  isOpen,
  onClose,
  type,
}: InquiryModalProps) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      onClose();
    }, 3000);
  };

  const getContent = () => {
    if (isSubmitted) {
      return (
        <div className="flex flex-col items-center justify-center text-center py-8 sm:py-12">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', damping: 12, stiffness: 200 }}
          >
            <CheckCircle2
              size={64}
              className="text-urban-accent mb-4 sm:mb-6"
            />
          </motion.div>
          <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight mb-2">
            Message Received
          </h3>
          <p className="text-urban-muted font-medium text-sm sm:text-base">
            {type === 'newsletter'
              ? "You're now part of the urban community. Watch your inbox."
              : 'Our team will get back to you within 24-48 hours.'}
          </p>
        </div>
      );
    }

    switch (type) {
      case 'careers':
        return (
          <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
            <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tighter mb-2">
              Join the Team
            </h3>
            <p className="text-urban-muted font-medium mb-6 sm:mb-8 text-sm sm:text-base">
              Tell us why you want to brew with us.
            </p>
            <div className="space-y-4">
              <input
                required
                type="text"
                placeholder="FULL NAME"
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 sm:py-4 px-5 sm:px-6 text-xs font-black uppercase tracking-widest focus:outline-none focus:border-urban-accent transition-colors"
              />
              <input
                required
                type="email"
                placeholder="EMAIL ADDRESS"
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 sm:py-4 px-5 sm:px-6 text-xs font-black uppercase tracking-widest focus:outline-none focus:border-urban-accent transition-colors"
              />
              <select className="w-full bg-urban-surface border border-white/10 rounded-xl py-3 sm:py-4 px-5 sm:px-6 text-xs font-black uppercase tracking-widest focus:outline-none focus:border-urban-accent transition-colors text-white">
                <option>BARISTA</option>
                <option>ROASTER</option>
                <option>MANAGEMENT</option>
                <option>OPERATIONS</option>
              </select>
              <textarea
                placeholder="TELL US ABOUT YOURSELF"
                rows={4}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 sm:py-4 px-5 sm:px-6 text-xs font-black uppercase tracking-widest focus:outline-none focus:border-urban-accent transition-colors resize-none"
              ></textarea>
            </div>
            <button className="w-full py-4 sm:py-5 bg-urban-accent text-white rounded-xl font-black text-sm uppercase tracking-wider shadow-lg flex items-center justify-center gap-3">
              SUBMIT APPLICATION <Send size={18} />
            </button>
          </form>
        );

      case 'wholesale':
        return (
          <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
            <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tighter mb-2">
              Wholesale Inquiry
            </h3>
            <p className="text-urban-muted font-medium mb-6 sm:mb-8 text-sm sm:text-base">
              Partner with URBAN.BREW for your business.
            </p>
            <div className="space-y-4">
              <input
                required
                type="text"
                placeholder="BUSINESS NAME"
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 sm:py-4 px-5 sm:px-6 text-xs font-black uppercase tracking-widest focus:outline-none focus:border-urban-accent transition-colors"
              />
              <input
                required
                type="email"
                placeholder="CONTACT EMAIL"
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 sm:py-4 px-5 sm:px-6 text-xs font-black uppercase tracking-widest focus:outline-none focus:border-urban-accent transition-colors"
              />
              <select className="w-full bg-urban-surface border border-white/10 rounded-xl py-3 sm:py-4 px-5 sm:px-6 text-xs font-black uppercase tracking-widest focus:outline-none focus:border-urban-accent transition-colors text-white">
                <option>CAFE / RESTAURANT</option>
                <option>OFFICE</option>
                <option>RETAIL</option>
                <option>OTHER</option>
              </select>
              <textarea
                placeholder="ESTIMATED MONTHLY VOLUME"
                rows={3}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 sm:py-4 px-5 sm:px-6 text-xs font-black uppercase tracking-widest focus:outline-none focus:border-urban-accent transition-colors resize-none"
              ></textarea>
            </div>
            <button className="w-full py-4 sm:py-5 bg-urban-accent text-white rounded-xl font-black text-sm uppercase tracking-wider shadow-lg flex items-center justify-center gap-3">
              SEND INQUIRY <Send size={18} />
            </button>
          </form>
        );

      case 'locations':
        return (
          <div className="space-y-6 sm:space-y-8">
            <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tighter mb-2">
              Our Locations
            </h3>
            <p className="text-urban-muted font-medium mb-6 sm:mb-8 text-sm sm:text-base">
              Find us in the heart of the city.
            </p>
            <div className="space-y-4 sm:space-y-6">
              {[
                { name: '4th Ave District', addr: '123 Industrial Ave, NY', hours: '6AM - 8PM' },
                { name: 'The Warehouse', addr: '456 Concrete Way, NY', hours: '7AM - 6PM' },
                { name: 'Metro Station', addr: '789 Transit Blvd, NY', hours: '5AM - 10PM' },
              ].map((loc, i) => (
                <div
                  key={i}
                  className="p-4 sm:p-6 bg-white/5 border border-white/10 rounded-2xl group hover:border-urban-accent transition-colors cursor-pointer"
                >
                  <h4 className="font-black uppercase tracking-tight text-base sm:text-lg mb-1">
                    {loc.name}
                  </h4>
                  <p className="text-xs text-urban-muted font-bold mb-3">
                    {loc.addr}
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-black uppercase tracking-widest text-urban-accent">
                      Open Now
                    </span>
                    <span className="text-[10px] font-black uppercase tracking-widest text-urban-muted">
                      {loc.hours}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'newsletter':
        return (
          <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
            <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tighter mb-2">
              Urban Community
            </h3>
            <p className="text-urban-muted font-medium mb-6 sm:mb-8 text-sm sm:text-base">
              Stay updated with the latest roasts.
            </p>
            <div className="space-y-4">
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="YOUR EMAIL"
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 sm:py-4 px-5 sm:px-6 text-xs font-black uppercase tracking-widest focus:outline-none focus:border-urban-accent transition-colors"
              />
            </div>
            <button className="w-full py-4 sm:py-5 bg-urban-accent text-white rounded-xl font-black text-sm uppercase tracking-wider shadow-lg">
              JOIN NOW
            </button>
          </form>
        );
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-[80]"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2
                       w-[90%] sm:w-full max-w-lg
                       bg-urban-surface
                       p-6 sm:p-8 md:p-10
                       rounded-2xl sm:rounded-[2.5rem]
                       border border-urban-border
                       z-[90] shadow-2xl
                       max-h-[90vh] overflow-y-auto"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 hover:bg-white/5 rounded-full transition-colors"
            >
              <X size={20} className="sm:w-6 sm:h-6" />
            </button>

            {getContent()}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}