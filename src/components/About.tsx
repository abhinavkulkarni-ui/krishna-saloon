import { motion } from 'motion/react';
import { Award, Clock, Users } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-amber-700 font-medium tracking-widest uppercase mb-3">Our Heritage</h2>
            <h3 className="text-4xl sm:text-5xl font-serif font-bold text-stone-900 mb-6 leading-tight">Meet Gajanan Bhusare</h3>
            <p className="text-stone-600 leading-relaxed mb-6 text-lg">
              Founded with a vision to bring premium grooming to our community, Krishna Salon is a testament to the dedication of its owner, <span className="font-semibold text-stone-800">Gajanan Bhusare</span>. Rooted deeply in rich Marathi traditions, we believe that a visit to the salon is not just about a haircut—it's an experience of respect, care, and rejuvenation.
            </p>
            <p className="text-stone-600 leading-relaxed mb-10 text-lg">
              Whether you are looking for a classic gentleman's cut, a trendy style for the youth, or a gentle first haircut for your child, Gajanan and his expert team ensure every client walks out feeling their absolute best. 
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              <div className="flex flex-col gap-3">
                <Award className="w-8 h-8 text-amber-600" />
                <span className="font-serif font-bold text-2xl text-stone-900">15+</span>
                <span className="text-xs text-stone-500 uppercase tracking-widest font-medium">Years Exp.</span>
              </div>
              <div className="flex flex-col gap-3">
                <Users className="w-8 h-8 text-amber-600" />
                <span className="font-serif font-bold text-2xl text-stone-900">All Ages</span>
                <span className="text-xs text-stone-500 uppercase tracking-widest font-medium">Family Salon</span>
              </div>
              <div className="flex flex-col gap-3">
                <Clock className="w-8 h-8 text-amber-600" />
                <span className="font-serif font-bold text-2xl text-stone-900">7 Days</span>
                <span className="text-xs text-stone-500 uppercase tracking-widest font-medium">Open a Week</span>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Decorative traditional border element behind image */}
            <div className="absolute inset-0 bg-stone-900 transform translate-x-4 translate-y-4 rounded-sm" />
            <img 
              src="https://images.unsplash.com/photo-1622286342621-4bd786c2447c?q=80&w=1974&auto=format&fit=crop" 
              alt="Professional Barber at work" 
              className="relative z-10 w-full object-cover h-[500px] sm:h-[600px] rounded-sm grayscale-[30%] hover:grayscale-0 transition-all duration-700 shadow-xl"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
