import { useState } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import PainPoints from './components/PainPoints';
import Features from './components/Features';
import Scenes from './components/Scenes';
import Waitlist from './components/Waitlist';
import Footer from './components/Footer';
import TitleGenerator from './components/TitleGenerator';
import './App.css';

function App() {
  const [showGenerator, setShowGenerator] = useState(false);

  if (showGenerator) {
    return (
      <div>
        <div className="fixed top-4 left-4 z-50">
          <button
            onClick={() => setShowGenerator(false)}
            className="px-4 py-2 bg-white shadow-lg rounded-lg text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2"
          >
            ← 返回首页
          </button>
        </div>
        <TitleGenerator />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navigation onTryNow={() => setShowGenerator(true)} />
      <main style={{ paddingTop: '64px' }}>
        <Hero onTryNow={() => setShowGenerator(true)} />
        <PainPoints />
        <Features />
        <Scenes />
        <Waitlist />
      </main>
      <Footer />
    </div>
  );
}

export default App;
