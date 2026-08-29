import { motion } from 'motion/react';

const haircuts = [
  {
    name: "Classic Pompadour",
    description: "A timeless style with volume on top and cleanly tapered sides. Perfect for a sharp, confident look.",
    image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Modern Skin Fade",
    description: "Sharp, clean, and seamless transition from skin to the desired top length. Highly requested by the youth.",
    image: "https://images.unsplash.com/photo-1620331311520-246422fd82f9?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Textured Crop / Fringe",
    description: "A youthful, modern cut with heavy texture and a forward-swept fringe. Great for adding volume.",
    image: "https://images.unsplash.com/photo-1522845015757-50bce044e5da?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Traditional Gentleman's Trim",
    description: "A neat, scissor-cut traditional style for a professional, elegant, and low-maintenance look.",
    image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "The Buzz & Beard",
    description: "Ultra-low maintenance buzz cut paired with a meticulously sculpted beard. Clean and masculine.",
    image: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Kids Special Cut",
    description: "Gentle, tear-free styling tailored specifically for our youngest clients. Quick and stylish.",
    image: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=800&auto=format&fit=crop"
  }
];

export default function Haircuts() {
  return (
    <section id="styles" className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-amber-700 font-medium tracking-widest uppercase mb-3"
          >
            Our Signature Styles
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-serif font-bold text-stone-900"
          >
            Haircuts & Grooming
          </motion.h3>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="w-24 h-1 bg-amber-600 mx-auto mt-8"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {haircuts.map((cut, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              className="bg-white rounded-sm overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group flex flex-col"
            >
              <div className="relative h-72 overflow-hidden">
                <div className="absolute inset-0 bg-stone-900/10 group-hover:bg-transparent transition-all duration-500 z-10" />
                <img 
                  src={cut.image} 
                  alt={cut.name} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
              <div className="p-6 relative z-20 bg-white flex-1 flex flex-col border-t-2 border-transparent group-hover:border-amber-500 transition-colors duration-300">
                <h4 className="text-xl font-serif font-bold text-stone-900 mb-3 group-hover:text-amber-700 transition-colors">{cut.name}</h4>
                <p className="text-stone-600 text-sm leading-relaxed flex-1">{cut.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
