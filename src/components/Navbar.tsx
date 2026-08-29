import { motion } from 'motion/react';
import { Scissors, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-stone-950/95 backdrop-blur-sm border-b border-amber-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex items-center gap-3 group cursor-pointer"
          >
            <div className="w-10 h-10 bg-amber-600 flex items-center justify-center rounded-sm transform group-hover:rotate-45 transition-transform duration-300 shadow-[0_0_15px_rgba(217,119,6,0.5)]">
              <Scissors className="h-6 w-6 text-stone-950 -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-2xl font-bold text-amber-50 tracking-wide leading-none">Krishna</span>
              <span className="text-[0.65rem] uppercase tracking-[0.2em] text-amber-500 font-bold mt-1">Salon & Grooming</span>
            </div>
          </motion.div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a href="#home" className="text-stone-300 hover:text-amber-500 px-3 py-2 rounded-md text-sm font-medium transition-colors">Home</a>
              <a href="#about" className="text-stone-300 hover:text-amber-500 px-3 py-2 rounded-md text-sm font-medium transition-colors">About</a>
              <a href="#styles" className="text-stone-300 hover:text-amber-500 px-3 py-2 rounded-md text-sm font-medium transition-colors">Styles</a>
              <a href="#services" className="text-stone-300 hover:text-amber-500 px-3 py-2 rounded-md text-sm font-medium transition-colors">Services</a>
              <a href="#contact" className="text-stone-300 hover:text-amber-500 px-3 py-2 rounded-md text-sm font-medium transition-colors">Contact</a>
            </div>
          </div>
          
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-stone-300 hover:text-amber-500">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-stone-900 border-b border-stone-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#home" onClick={() => setIsOpen(false)} className="block text-stone-300 hover:text-amber-500 px-3 py-2 rounded-md text-base font-medium">Home</a>
            <a href="#about" onClick={() => setIsOpen(false)} className="block text-stone-300 hover:text-amber-500 px-3 py-2 rounded-md text-base font-medium">About</a>
            <a href="#styles" onClick={() => setIsOpen(false)} className="block text-stone-300 hover:text-amber-500 px-3 py-2 rounded-md text-base font-medium">Styles</a>
            <a href="#services" onClick={() => setIsOpen(false)} className="block text-stone-300 hover:text-amber-500 px-3 py-2 rounded-md text-base font-medium">Services</a>
            <a href="#contact" onClick={() => setIsOpen(false)} className="block text-stone-300 hover:text-amber-500 px-3 py-2 rounded-md text-base font-medium">Contact</a>
          </div>
        </div>
      )}
    </nav>
  );
}
