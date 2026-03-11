import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StudioIntro from './components/StudioIntro';
import Statistics from './components/Statistics';
import Services from './components/Services';
import DiscountBanner from './components/DiscountBanner';
import Experience from './components/Experience';
import BrandLogos from './components/BrandLogos';
import Portfolio from './components/Portfolio';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-background min-h-screen">
      <Navbar />
      <Hero />
      <StudioIntro />
      <Statistics />
      <Services />
      <DiscountBanner />
      <Experience />
      <BrandLogos />
      <Portfolio />
      <Footer />
    </div>
  );
}

export default App;
