// App - Day 12 Responsive UI Mastery
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import Features from './sections/Features';
import JobsGrid from './sections/JobsGrid';
import Footer from './sections/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <JobsGrid />
      <Footer />
    </div>
  );
}

export default App;
