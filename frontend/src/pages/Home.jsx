import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import ValueStrip from '../components/ValueStrip';
import Services from '../components/Services';
import About from '../components/About';
import Process from '../components/Process';
import Portfolio from '../components/Portfolio';
import Cta from '../components/Cta';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import WhatsAppFloat from '../components/WhatsAppFloat';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ValueStrip />
        <Services />
        <About />
        <Process />
        <Portfolio />
        <Cta />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
