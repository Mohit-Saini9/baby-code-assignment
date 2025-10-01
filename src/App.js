import Feautres from './components/Feautres.js';
import Footer from './components/Footer.js';
import Hero from './components/Hero.js';
import Navbar from './components/Navbar.js';
import Testimonials from './components/Testimonials.js';
import './index.css';

function App() {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <Feautres/>
      <Testimonials/>
      <Footer/>
    </div>
  );
}

export default App;
