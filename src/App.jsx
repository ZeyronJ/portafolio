import Header from './components/Header';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  return (
    <>
      <div className='sheet'>
        <Header />
        <main>
          <Hero />
          <Experience />
          <Projects />
        </main>
      </div>
      <Contact />
    </>
  );
}

export default App;
