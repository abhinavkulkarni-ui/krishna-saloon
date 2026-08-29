import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';

export default function Hero() {
  return (
    <div id="home" className="relative min-h-screen flex items-center justify-center bg-stone-900 overflow-hidden">
      {/* Background Image Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=2074&auto=format&fit=crop" 
          alt="Barbershop background" 
          className="w-full h-full object-cover opacity-30 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-900/80 to-stone-900/40" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-amber-500 font-medium tracking-widest uppercase mb-4 text-sm sm:text-base">कृष्णा हेअर सलून</h2>
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-serif font-bold text-stone-50 mb-6 drop-shadow-xl leading-tight">
            Where Tradition <br className="hidden sm:block" /> Meets Style
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-stone-300 max-w-2xl mx-auto font-light mb-12">
            Premium grooming for men, youth, and children. Experience the legacy of authentic Marathi hospitality with contemporary precision.
          </p>
          
          <motion.div 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block"
          >
            <a href="#services" className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-500 text-stone-950 px-8 py-4 rounded-sm font-semibold transition-all shadow-[0_0_40px_-10px_rgba(217,119,6,0.4)]">
              Explore Services
              <ChevronRight className="w-5 h-5" />
            </a>
          </motion.div>
        </motion.div>
      </div>
      
      {/* Bottom fade out */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-stone-50 to-transparent z-10" />
    </div>
  );
}
