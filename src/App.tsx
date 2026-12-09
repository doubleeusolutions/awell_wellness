import { useState } from 'react';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { Booking } from './components/sections/Booking';
import { Departments } from './components/sections/Departments';
import { FAQ } from './components/sections/FAQ';
import { Hero } from './components/sections/Hero';
import { OurProcess } from './components/sections/OurProcess';
import { Services } from './components/sections/Services';
import { Team } from './components/sections/Team';
import { Testimonials } from './components/sections/Testimonials';
import { WhyChooseUs } from './components/sections/WhyChooseUs';

/**
 * Root application composing the complete Awell layout in exact section order
 * with shared state connecting Services card selection to the Booking form.
 */
export function App() {
  const [selectedService, setSelectedService] = useState('');

  return (
    <div className="min-h-screen w-full bg-[#d9cbbc] text-[#473d33]">
      <Navbar />
      <main className="luxy-page">
        <Hero />
        <WhyChooseUs />
        <OurProcess />
        <Testimonials />
        <Departments onSelectService={setSelectedService} />
        <Services onSelectService={setSelectedService} />
        <Team />
        <Booking
          selectedService={selectedService}
          onServiceChange={setSelectedService}
        />
        <FAQ />
        <Footer />
      </main>
    </div>
  );
}

export default App;
