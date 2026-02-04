import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Specialties from './components/Specialties';
import TestimonialsFAQ from './components/TestimonialsFAQ';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen selection:bg-brand-sage/30">
      <Navbar />
      <main>
        <Hero />
        <Specialties />
        <TestimonialsFAQ />
      </main>
      <Footer />
    </div>
  );
}

export default App;
