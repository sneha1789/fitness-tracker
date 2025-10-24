import './App.css';
import Footer from './components/hero-section/footer/Footer';
import HeroSection from './components/hero-section/HeroSection';
import Join from './components/hero-section/join/Join';
import Plans from './components/hero-section/plans/Plans';
import Programs from './components/hero-section/programs/Programs';
import Reasons from './components/hero-section/reasons/Reason';
import Testimonials from './components/hero-section/testimonials/Testimonials';

function App() {
  return (
    <div className="App">
          <HeroSection/>
          <Programs />
          <Reasons />
          <Plans />
          <Testimonials />
          <Join />
          <Footer />
    </div>
  );
}

export default App;
