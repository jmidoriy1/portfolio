import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  return (
    <div className="app-wrapper">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />

      {/* Footer */}
      <footer>
        <p>© {new Date().getFullYear()} Joshua Yeung. All rights reserved.</p>
        <p style={{ marginTop: '8px', opacity: 0.5, fontSize: '0.8rem' }}>Built with React + Vite</p>
      </footer>
    </div>
  );
}

export default App;
