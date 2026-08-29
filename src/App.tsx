import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Haircuts from './components/Haircuts';
import Services from './components/Services';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-stone-50 font-sans selection:bg-amber-500/30 selection:text-stone-900">
      <Navbar />
      <Hero />
      <About />
      <Haircuts />
      <Services />
      <Footer />
    </div>
  );
}
