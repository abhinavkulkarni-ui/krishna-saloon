import { motion } from 'motion/react';
import { Scissors, User, Baby, Sparkles } from 'lucide-react';

const services = [
  {
    icon: <User className="w-6 h-6" />,
    title: "Men's Classic & Modern Cuts",
    description: "From traditional professional trims to the latest modern fades. Tailored exactly to your face shape and personal style.",
    price: "₹150+"
  },
  {
    icon: <Baby className="w-6 h-6" />,
    title: "Kids & Young Adults",
    description: "Gentle, patient, and stylish haircuts for children. We also do trendy, sharp styles for the youth.",
    price: "₹100+"
  },
  {
    icon: <Scissors className="w-6 h-6" />,
    title: "Traditional Royal Shave",
    description: "Experience the classic hot towel straight razor shave. Relaxing, refreshing, and incredibly smooth.",
    price: "₹100"
  },
  {
    icon: <Sparkles className="w-6 h-6" />,
    title: "Grooming & Massage",
    description: "Traditional head massage (Champi) using aromatic oils, facial treatments, and meticulous beard styling.",
    price: "₹200+"
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-stone-900 text-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-amber-500 font-medium tracking-widest uppercase mb-3"
          >
            Our Expertise
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-serif font-bold"
          >
            Salon Services
          </motion.h3>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="w-24 h-1 bg-amber-600 mx-auto mt-8"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-stone-950 p-8 rounded-sm border border-stone-800 hover:border-amber-600/50 transition-all duration-300 group hover:-translate-y-1 shadow-lg"
            >
              <div className="w-14 h-14 bg-stone-900 rounded-full flex items-center justify-center text-amber-500 mb-8 group-hover:scale-110 group-hover:bg-amber-500 group-hover:text-stone-950 transition-all duration-300">
                {service.icon}
              </div>
              <h4 className="text-xl font-serif font-bold mb-4">{service.title}</h4>
              <p className="text-stone-400 mb-8 text-sm leading-relaxed min-h-[80px]">{service.description}</p>
              <div className="text-amber-500 font-medium border-t border-stone-800 pt-5 text-sm uppercase tracking-wider">
                Starting at <span className="text-lg ml-1 font-bold">{service.price}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
